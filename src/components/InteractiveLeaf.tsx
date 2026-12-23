import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Move, RotateCcw, ArrowUpRight } from 'lucide-react';
import {
  ASSETS,
  DEFAULT_LEAF_VEINS,
  LEAF_VIEWBOX,
  LeafVeinConfig,
  VeinPoint,
  scrollToSection,
} from '../data/siteData';

/** Convert ordered control points into a smooth SVG Catmull-Rom cubic Bezier path. */
function pointsToSmoothPath(pts: VeinPoint[]): string {
  if (pts.length < 2) return '';
  if (pts.length === 2) {
    return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;
  }
  const tension = 1;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? i : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

    const cp1x = p1.x + ((p2.x - p0.x) / 6) * tension;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * tension;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * tension;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * tension;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function cloneDefaultVeins(): LeafVeinConfig[] {
  return DEFAULT_LEAF_VEINS.map((v) => ({
    ...v,
    labelOffset: { ...v.labelOffset },
    points: v.points.map((p) => ({ ...p })),
  }));
}

interface DragState {
  veinIndex: number;
  pointIndex: number;
}

interface InteractiveLeafProps {
  onSelectDivision?: (id: LeafVeinConfig['id']) => void;
}

export function InteractiveLeaf({ onSelectDivision }: InteractiveLeafProps) {
  const [veins, setVeins] = useState<LeafVeinConfig[]>(() => cloneDefaultVeins());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [selectedEditId, setSelectedEditId] = useState<LeafVeinConfig['id']>('electronics');
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('edit') === '1') {
      setEditMode(true);
    }
  }, []);

  const activeId = hoveredId ?? focusedId;

  const clientToViewBox = (clientX: number, clientY: number): VeinPoint => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * LEAF_VIEWBOX.width;
    const y = ((clientY - rect.top) / rect.height) * LEAF_VIEWBOX.height;
    return {
      x: Math.round(Math.max(0, Math.min(LEAF_VIEWBOX.width, x))),
      y: Math.round(Math.max(0, Math.min(LEAF_VIEWBOX.height, y))),
    };
  };

  const handlePointPointerDown = (
    e: React.PointerEvent<SVGCircleElement>,
    veinIndex: number,
    pointIndex: number
  ) => {
    if (!editMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelectedEditId(veins[veinIndex].id);
    setDragState({ veinIndex, pointIndex });
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!editMode || !dragState) return;
    const nextPt = clientToViewBox(e.clientX, e.clientY);
    setVeins((prev) =>
      prev.map((vein, vi) => {
        if (vi !== dragState.veinIndex) return vein;
        const points = vein.points.map((pt, pi) =>
          pi === dragState.pointIndex ? nextPt : pt
        );
        return { ...vein, points };
      })
    );
  };

  const handleSvgPointerUp = () => {
    setDragState(null);
  };

  const handleVeinActivate = (vein: LeafVeinConfig) => {
    if (editMode) {
      setSelectedEditId(vein.id);
      return;
    }
    onSelectDivision?.(vein.id);
    scrollToSection(vein.sectionId);
  };

  const serializedCoords = useMemo(() => {
    const output = veins.map((v) => ({
      id: v.id,
      label: v.label,
      points: v.points,
    }));
    return JSON.stringify(output, null, 2);
  }, [veins]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(serializedCoords);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = serializedCoords;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleReset = () => {
    setVeins(cloneDefaultVeins());
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Aspect-locked stage ensures SVG vein overlay stays pixel-aligned at every viewport size */}
      <div
        className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px] xl:max-w-[440px]"
        style={{ aspectRatio: `${LEAF_VIEWBOX.width} / ${LEAF_VIEWBOX.height}` }}
      >
        {/* Subtle ambient radial illumination strictly behind leaf blade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[12%] rounded-full bg-[#D5FF3F]/[0.07] blur-3xl"
        />

        {imgFailed ? (
          <div className="flex h-full w-full items-center justify-center border border-[#F3F0E8]/15 bg-[#181818] p-8 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F3F0E8]/60">
              Gleaf botanical leaf asset unavailable
            </span>
          </div>
        ) : (
          <img
            src={ASSETS.heroLeaf}
            alt="Photorealistic green leaf with five interactive veins leading to Electronics, Fintech, PMS, EV, and Corporate IT"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="pointer-events-none h-full w-full select-none object-contain"
          />
        )}

        <svg
          ref={svgRef}
          viewBox={`0 0 ${LEAF_VIEWBOX.width} ${LEAF_VIEWBOX.height}`}
          className={`absolute inset-0 h-full w-full overflow-visible ${
            editMode ? 'cursor-crosshair touch-none' : ''
          }`}
          role="group"
          aria-label="Interactive leaf navigation veins"
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
          onPointerCancel={handleSvgPointerUp}
        >
          {veins.map((vein, veinIndex) => {
            const pathD = pointsToSmoothPath(vein.points);
            const tip = vein.points[vein.points.length - 1];
            const isActive = editMode ? selectedEditId === vein.id : activeId === vein.id;
            const isDimmed = !editMode && activeId !== null && activeId !== vein.id;

            const isRight = vein.side === 'right';
            // Extend clean editorial callout leader tick slightly beyond the serrated margin
            const leaderEndX = isRight ? tip.x + 56 : tip.x - 56;
            const labelX = isRight ? leaderEndX + 10 : leaderEndX - 10;
            const anchor = isRight ? 'start' : 'end';

            return (
              <g
                key={vein.id}
                className={`transition-opacity duration-200 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                {/* Invisible generous hit path for easy mouse & touch targeting */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={34}
                  strokeLinecap="round"
                  className={editMode ? 'cursor-pointer' : 'cursor-pointer'}
                  data-cursor="magnetic"
                  data-cursor-label={editMode ? undefined : 'View'}
                  onPointerEnter={() => setHoveredId(vein.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={() => handleVeinActivate(vein)}
                />

                {/* Rest trace along the real leaf vein */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? '#D5FF3F' : 'rgba(213, 255, 63, 0.5)'}
                  strokeWidth={isActive ? 5.5 : 2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`pointer-events-none transition-all duration-200 ${
                    isActive ? 'vein-glow' : 'vein-rest-glow'
                  }`}
                />

                {/* Bright inner core when hovered or focused */}
                {isActive && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#F3F0E8"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    className="pointer-events-none"
                  />
                )}

                {/* Origin dot at midrib */}
                <circle
                  cx={vein.points[0].x}
                  cy={vein.points[0].y}
                  r={isActive ? 6 : 3.5}
                  fill={isActive ? '#D5FF3F' : 'rgba(243, 240, 232, 0.7)'}
                  className="pointer-events-none transition-all duration-200"
                />

                {/* Vein tip beacon */}
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={isActive ? 13 : 9}
                  fill="rgba(213, 255, 63, 0.22)"
                  className="pointer-events-none transition-all duration-200"
                />
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={isActive ? 6.5 : 5}
                  fill={isActive ? '#D5FF3F' : '#F3F0E8'}
                  stroke="#101010"
                  strokeWidth={2}
                  className="pointer-events-none transition-all duration-200"
                />

                {/* Desktop & tablet editorial leader line + clickable tip label */}
                <g
                  className="hidden cursor-pointer sm:inline"
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to ${vein.label} section`}
                  data-cursor="magnetic"
                  data-cursor-label={editMode ? undefined : 'Go'}
                  onPointerEnter={() => setHoveredId(vein.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onFocus={() => setFocusedId(vein.id)}
                  onBlur={() => setFocusedId(null)}
                  onClick={() => handleVeinActivate(vein)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleVeinActivate(vein);
                    }
                  }}
                >
                  <line
                    x1={tip.x + (isRight ? 7 : -7)}
                    y1={tip.y}
                    x2={leaderEndX}
                    y2={tip.y}
                    stroke={isActive ? '#D5FF3F' : 'rgba(243, 240, 232, 0.55)'}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    className="transition-all duration-200"
                  />
                  <rect
                    x={isRight ? leaderEndX : labelX - 195}
                    y={tip.y - 26}
                    width={205}
                    height={52}
                    fill="transparent"
                  />
                  <text
                    x={labelX}
                    y={tip.y - 4}
                    textAnchor={anchor}
                    fill={isActive ? '#D5FF3F' : '#F3F0E8'}
                    fontFamily="'DM Mono', monospace"
                    fontSize="16"
                    fontWeight="500"
                    letterSpacing="0.14em"
                    className="transition-colors duration-200"
                  >
                    {vein.indexLabel}
                  </text>
                  <text
                    x={labelX}
                    y={tip.y + 18}
                    textAnchor={anchor}
                    fill={isActive ? '#D5FF3F' : '#F3F0E8'}
                    fontFamily="'Space Grotesk', sans-serif"
                    fontSize="24"
                    fontWeight={isActive ? '700' : '500'}
                    letterSpacing="0.01em"
                    className="transition-colors duration-200"
                  >
                    {vein.shortLabel}
                  </text>
                </g>

                {/* Draggable control handles in ?edit=1 mode */}
                {editMode &&
                  vein.points.map((pt, pointIndex) => {
                    const isSelectedVein = selectedEditId === vein.id;
                    return (
                      <g key={`${vein.id}-pt-${pointIndex}`}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelectedVein ? 14 : 9}
                          fill={isSelectedVein ? '#D5FF3F' : '#F3F0E8'}
                          fillOpacity={isSelectedVein ? 0.95 : 0.6}
                          stroke="#101010"
                          strokeWidth={3}
                          className="cursor-grab active:cursor-grabbing"
                          onPointerDown={(e) => handlePointPointerDown(e, veinIndex, pointIndex)}
                        />
                        {isSelectedVein && (
                          <text
                            x={pt.x}
                            y={pt.y - 18}
                            textAnchor="middle"
                            fill="#D5FF3F"
                            fontFamily="'DM Mono', monospace"
                            fontSize="13"
                            className="pointer-events-none select-none"
                          >
                            {pointIndex + 1}
                          </text>
                        )}
                      </g>
                    );
                  })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle hint beneath leaf on desktop */}
      {!editMode && (
        <p className="mt-2 hidden font-mono text-xs tracking-wide text-[#F3F0E8]/60 sm:block">
          Hover a vein to illuminate · Click to navigate
        </p>
      )}

      {/* Five accessible quick buttons on mobile screens */}
      <div
        className="mt-5 grid w-full grid-cols-2 gap-2.5 sm:hidden"
        aria-label="Jump to Gleaf divisions"
      >
        {veins.map((vein, i) => (
          <button
            key={vein.id}
            type="button"
            onClick={() => handleVeinActivate(vein)}
            className={`group flex min-h-[44px] items-center justify-between border border-[#F3F0E8]/20 bg-[#181818] px-3.5 py-2.5 text-left text-sm font-medium text-[#F3F0E8] transition-colors hover:border-[#D5FF3F] hover:text-[#D5FF3F] active:bg-[#D5FF3F] active:text-[#101010] ${
              i === veins.length - 1 ? 'col-span-2' : ''
            }`}
          >
            <span className="truncate whitespace-nowrap">
              <span className="mr-2 font-mono text-[11px] text-[#D5FF3F] group-active:text-[#101010]">
                {vein.indexLabel}
              </span>
              {vein.label}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
          </button>
        ))}
      </div>

      {/* Floating Vein Coordinate Editor Dock (shown only with ?edit=1) */}
      {editMode && (
        <div
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl border border-[#D5FF3F]/60 bg-[#101010]/95 p-4 text-[#F3F0E8] shadow-2xl backdrop-blur-md"
          role="region"
          aria-label="Edit veins coordinate panel"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F0E8]/15 pb-3">
            <div className="flex items-center gap-2">
              <Move className="h-4 w-4 text-[#D5FF3F]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#D5FF3F]">
                Edit Veins Mode
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#F3F0E8]/25 px-3 py-1.5 font-mono text-xs text-[#F3F0E8] transition-colors hover:border-[#F3F0E8]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[36px] items-center gap-1.5 bg-[#D5FF3F] px-3 py-1.5 font-mono text-xs font-medium text-[#101010] transition-opacity hover:opacity-90"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Coordinates
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {veins.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedEditId(v.id)}
                className={`min-h-[34px] border px-2.5 py-1 font-mono text-xs transition-colors ${
                  selectedEditId === v.id
                    ? 'border-[#D5FF3F] bg-[#D5FF3F] text-[#101010]'
                    : 'border-[#F3F0E8]/20 text-[#F3F0E8]/80 hover:border-[#F3F0E8]/50'
                }`}
              >
                {v.shortLabel}
              </button>
            ))}
          </div>

          <p className="mt-2.5 font-mono text-[11px] text-[#F3F0E8]/65">
            Drag any numbered point on the leaf (native 896×1200 viewBox), then click Copy Coordinates.
          </p>
        </div>
      )}
    </div>
  );
}
