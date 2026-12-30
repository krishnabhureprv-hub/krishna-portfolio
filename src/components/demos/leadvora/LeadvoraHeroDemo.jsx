import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Undo2 } from 'lucide-react';
import { HERO_INITIAL_LEADS, LEADVORA_STAGES } from '../../../data/demoData';
import { getStageCounts, moveLeadToStage } from '../../../utils/leadvoraState';
import { formatCompactINRFromPaise } from '../../../utils/ui';

const STAGE_LABELS = Object.fromEntries(LEADVORA_STAGES.map((s) => [s.id, s.label]));

export default function LeadvoraHeroDemo() {
  const [leads, setLeads] = useState(HERO_INITIAL_LEADS);
  const [history, setHistory] = useState([]);
  const [activity, setActivity] = useState('Try moving a lead between stages.');
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [mobileStage, setMobileStage] = useState('new');

  const counts = useMemo(() => getStageCounts(leads, LEADVORA_STAGES), [leads]);

  const handleMove = (leadId, targetStage) => {
    const result = moveLeadToStage(leads, leadId, targetStage, STAGE_LABELS);
    if (!result.moved) return;
    setHistory((prev) => [...prev, { leads, activity }]);
    setLeads(result.leads);
    setActivity(result.message);
  };

  const handleUndo = () => {
    setHistory((prev) => {
      if (!prev.length) return prev;
      const last = prev[prev.length - 1];
      setLeads(last.leads);
      setActivity(last.activity);
      return prev.slice(0, -1);
    });
  };

  const handleReset = () => {
    setLeads(HERO_INITIAL_LEADS);
    setHistory([]);
    setActivity('Board reset. Try moving a lead between stages.');
  };

  const getAdjacentStage = (stageId, direction) => {
    const index = LEADVORA_STAGES.findIndex((s) => s.id === stageId);
    const next = LEADVORA_STAGES[index + direction];
    return next ? next.id : null;
  };

  const renderLeadCard = (lead) => {
    const prevStage = getAdjacentStage(lead.stage, -1);
    const nextStage = getAdjacentStage(lead.stage, 1);
    const isDragging = draggingId === lead.id;

    return (
      <motion.div
        layout
        key={lead.id}
        draggable
        onDragStart={(e) => {
          setDraggingId(lead.id);
          e.dataTransfer.setData('text/plain', lead.id);
          e.dataTransfer.effectAllowed = 'move';
        }}
        onDragEnd={() => {
          setDraggingId(null);
          setDragOverStage(null);
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        className={`group rounded-[10px] border bg-elevated p-3 transition-colors ${
          isDragging
            ? 'border-accent opacity-60'
            : 'border-line hover:border-line-strong'
        } cursor-grab active:cursor-grabbing`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium text-ink">{lead.name}</p>
            <p className="truncate text-[12px] text-ink-muted">{lead.city}</p>
          </div>
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-secondary">
            {formatCompactINRFromPaise(lead.valuePaise)}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-line/70 pt-2">
          <span className="text-[11px] text-ink-muted">{lead.channel}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => prevStage && handleMove(lead.id, prevStage)}
              disabled={!prevStage}
              aria-label={`Move ${lead.name} to ${prevStage ? STAGE_LABELS[prevStage] : 'previous stage'}`}
              title={prevStage ? `Move to ${STAGE_LABELS[prevStage]}` : undefined}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line bg-bg text-ink-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 sm:h-6 sm:w-6"
            >
              <ArrowLeft className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => nextStage && handleMove(lead.id, nextStage)}
              disabled={!nextStage}
              aria-label={`Move ${lead.name} to ${nextStage ? STAGE_LABELS[nextStage] : 'next stage'}`}
              title={nextStage ? `Move to ${STAGE_LABELS[nextStage]}` : undefined}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line bg-bg text-ink-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 sm:h-6 sm:w-6"
            >
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div
      className="preview-frame overflow-hidden"
      aria-label="Interactive lead board demo"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-ink">Lead pipeline</p>
          <p className="text-[12px] text-ink-muted">Interactive demo · Synthetic data</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo last move"
            className="inline-flex h-8 items-center gap-1 rounded-[6px] border border-line px-2.5 text-[12px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Undo</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={history.length === 0}
            aria-label="Reset demo leads"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-line text-ink-secondary transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile: Tap-friendly single-stage view */}
      <div className="p-4 sm:hidden">
        <div className="mb-3 grid grid-cols-3 gap-1.5 rounded-[8px] bg-surface p-1" role="tablist" aria-label="Pipeline stages">
          {LEADVORA_STAGES.map((stage) => {
            const active = mobileStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileStage(stage.id)}
                className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-[6px] px-2 text-[12px] font-medium transition-colors ${
                  active ? 'control-shadow bg-elevated text-ink' : 'text-ink-muted'
                }`}
              >
                <span>{stage.label}</span>
                <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                  {counts[stage.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {leads.filter((lead) => lead.stage === mobileStage).length === 0 ? (
            <p className="rounded-[10px] border border-dashed border-line py-8 text-center text-[13px] text-ink-muted">
              No leads in {STAGE_LABELS[mobileStage]}.
            </p>
          ) : (
            leads.filter((lead) => lead.stage === mobileStage).map(renderLeadCard)
          )}
        </div>
      </div>

      {/* Desktop / Tablet: 3-column draggable board */}
      <div className="hidden grid-cols-3 gap-2.5 bg-surface/50 p-3.5 sm:grid">
        {LEADVORA_STAGES.map((stage) => {
          const stageLeads = leads.filter((lead) => lead.stage === stage.id);
          const isOver = dragOverStage === stage.id;

          return (
            <div
              key={stage.id}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                setDragOverStage(stage.id);
              }}
              onDragLeave={() => {
                if (dragOverStage === stage.id) setDragOverStage(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const droppedId = e.dataTransfer.getData('text/plain') || draggingId;
                setDraggingId(null);
                setDragOverStage(null);
                if (droppedId) handleMove(droppedId, stage.id);
              }}
              className={`flex min-h-[248px] flex-col rounded-[10px] border p-2 transition-colors ${
                isOver
                  ? 'border-accent bg-accent-subtle/60'
                  : 'border-transparent bg-surface/70'
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between px-1.5">
                <span className="text-[12px] font-medium text-ink-secondary">{stage.label}</span>
                <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                  {counts[stage.id]}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {stageLeads.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-[8px] border border-dashed border-line px-2 py-6 text-center text-[11px] text-ink-muted">
                    Drop lead here
                  </div>
                ) : (
                  stageLeads.map(renderLeadCard)
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live activity bar */}
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[12px] text-ink-secondary sm:px-5">
        <p className="truncate" aria-live="polite">
          {activity}
        </p>
        <span className="hidden shrink-0 text-[11px] text-ink-muted sm:inline">
          Drag or use arrows
        </span>
      </div>
    </div>
  );
}
