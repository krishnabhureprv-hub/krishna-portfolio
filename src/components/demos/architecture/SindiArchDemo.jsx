import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SINDI_EDGES, SINDI_NODES } from '../../../data/demoData';

const NODE_MAP = Object.fromEntries(SINDI_NODES.map((n) => [n.id, n]));

export default function SindiArchDemo() {
  const [selectedId, setSelectedId] = useState('native');
  const activeNode = NODE_MAP[selectedId] ?? SINDI_NODES[0];

  const isEdgeHighlighted = (from, to) =>
    from === selectedId || to === selectedId;

  const isNodeRelated = (nodeId) =>
    nodeId === selectedId || activeNode.connections.includes(nodeId);

  return (
    <div
      className="preview-frame overflow-hidden"
      aria-label="Conceptual system architecture explorer"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-6">
        <div>
          <p className="text-[14px] font-medium text-ink">System architecture overview</p>
          <p className="text-[12px] text-ink-muted">
            Conceptual &amp; NDA-safe · Select any component
          </p>
        </div>
        <span className="font-mono text-[12px] tabular-nums text-ink-secondary">
          13.8s → 2.2s capture
        </span>
      </div>

      {/* SVG Diagram */}
      <div className="bg-surface/40 px-3 py-4 sm:px-6 sm:py-5">
        <svg
          viewBox="0 0 650 320"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive conceptual architecture diagram for sinDiColpo"
        >
          {/* Connection lines */}
          {SINDI_EDGES.map(([fromId, toId]) => {
            const from = NODE_MAP[fromId];
            const to = NODE_MAP[toId];
            if (!from || !to) return null;
            const x1 = from.x + from.w / 2;
            const y1 = from.y + from.h / 2;
            const x2 = to.x + to.w / 2;
            const y2 = to.y + to.h / 2;
            const active = isEdgeHighlighted(fromId, toId);

            return (
              <line
                key={`${fromId}-${toId}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={active ? '2' : '1.25'}
                strokeOpacity={active ? '0.95' : '0.55'}
              />
            );
          })}

          {/* Interactive nodes */}
          {SINDI_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isConnected = isNodeRelated(node.id);
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`${node.label}: ${node.shortLabel}`}
                className="cursor-pointer focus:outline-none"
                style={{ opacity: isConnected ? 1 : 0.48 }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="10"
                  fill={isSelected ? 'var(--accent-subtle)' : 'var(--bg-elevated)'}
                  stroke={isSelected ? 'var(--accent)' : isConnected ? 'var(--border-strong)' : 'var(--border-subtle)'}
                  strokeWidth={isSelected ? '1.75' : '1.25'}
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 - 6}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--accent)' : 'var(--text-muted)'}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fontWeight="500"
                >
                  {node.shortLabel}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 12}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="12.5"
                  fontFamily="var(--font-sans)"
                  fontWeight="550"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Quick mobile-friendly selector buttons */}
        <div className="mt-3 flex flex-wrap gap-1.5 sm:hidden" role="group" aria-label="Architecture components">
          {SINDI_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`min-h-[34px] rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors ${
                selectedId === node.id
                  ? 'border-accent bg-accent-subtle text-accent'
                  : 'border-line bg-elevated text-ink-secondary'
              }`}
            >
              {node.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Component Detail */}
      <div className="border-t border-line px-5 py-4 sm:px-6 sm:py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <div>
              <p className="text-[12px] font-medium text-ink-muted">Selected component</p>
              <p className="mt-1 text-[15px] font-medium text-ink">{activeNode.label}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                {activeNode.purpose}
              </p>
            </div>
            <div>
              <p className="text-[12px] font-medium text-ink-muted">High-level flow</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                {activeNode.flow}
              </p>
            </div>
            <div>
              <p className="text-[12px] font-medium text-ink-muted">Engineering challenge</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                {activeNode.challenge}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
