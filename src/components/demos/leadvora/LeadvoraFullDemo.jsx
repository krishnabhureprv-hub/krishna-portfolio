import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { FULL_CRM_INITIAL_LEADS, LEADVORA_STAGES } from '../../../data/demoData';
import {
  getPipelineTotalPaise,
  getStageCounts,
  moveLeadToStage,
  updateLeadNote,
} from '../../../utils/leadvoraState';
import { formatCompactINRFromPaise, formatINRFromPaise } from '../../../utils/ui';

const STAGE_LABELS = Object.fromEntries(LEADVORA_STAGES.map((s) => [s.id, s.label]));

export default function LeadvoraFullDemo() {
  const [leads, setLeads] = useState(FULL_CRM_INITIAL_LEADS);
  const [selectedId, setSelectedId] = useState(FULL_CRM_INITIAL_LEADS[0].id);
  const [filterStage, setFilterStage] = useState('all');
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [log, setLog] = useState([
    'Loaded 6 fictional hospital and clinic leads.',
  ]);

  const counts = useMemo(() => getStageCounts(leads, LEADVORA_STAGES), [leads]);
  const totalPipelinePaise = useMemo(() => getPipelineTotalPaise(leads), [leads]);
  const qualifiedPaise = useMemo(() => getPipelineTotalPaise(leads, 'qualified'), [leads]);
  const selectedLead = leads.find((lead) => lead.id === selectedId) ?? leads[0];

  const visibleLeads = useMemo(() => {
    if (filterStage === 'all') return leads;
    return leads.filter((lead) => lead.stage === filterStage);
  }, [leads, filterStage]);

  const handleMove = (leadId, targetStage) => {
    const result = moveLeadToStage(leads, leadId, targetStage, STAGE_LABELS);
    if (!result.moved) return;
    setLeads(result.leads);
    setSelectedId(leadId);
    setLog((prev) => [result.message, ...prev].slice(0, 4));
  };

  const handleNoteChange = (leadId, nextNote) => {
    setLeads((prev) => updateLeadNote(prev, leadId, nextNote));
  };

  const handleReset = () => {
    setLeads(FULL_CRM_INITIAL_LEADS);
    setSelectedId(FULL_CRM_INITIAL_LEADS[0].id);
    setFilterStage('all');
    setLog(['Demo reset to initial 6 fictional leads.']);
  };

  return (
    <div className="preview-frame overflow-hidden" aria-label="Interactive CRM workflow demo">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
        <div>
          <p className="text-[14px] font-medium text-ink">Leadvora CRM workspace</p>
          <p className="text-[12px] text-ink-muted">Interactive demo · Synthetic data</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-baseline gap-2 text-[12px]">
            <span className="text-ink-muted">Pipeline</span>
            <span className="font-mono font-medium tabular-nums text-ink">
              {formatCompactINRFromPaise(totalPipelinePaise)}
            </span>
          </div>
          <div className="flex items-baseline gap-2 text-[12px]">
            <span className="text-ink-muted">Qualified</span>
            <span className="font-mono font-medium tabular-nums text-accent">
              {formatCompactINRFromPaise(qualifiedPaise)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-line px-2.5 text-[12px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface/50 px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter leads by stage">
          <button
            type="button"
            onClick={() => setFilterStage('all')}
            className={`min-h-[32px] rounded-[6px] px-2.5 text-[12px] font-medium transition-colors ${
              filterStage === 'all'
                ? 'control-shadow bg-elevated text-ink'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            All ({leads.length})
          </button>
          {LEADVORA_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setFilterStage(stage.id)}
              className={`min-h-[32px] rounded-[6px] px-2.5 text-[12px] font-medium transition-colors ${
                filterStage === stage.id
                  ? 'control-shadow bg-elevated text-ink'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {stage.label} ({counts[stage.id]})
            </button>
          ))}
        </div>
        <span className="hidden text-[12px] text-ink-muted md:inline">
          Select a lead to edit stage or follow-up note
        </span>
      </div>

      {/* Main split: Lead list / board + Detail inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="divide-y divide-line border-b border-line lg:col-span-7 lg:border-r lg:border-b-0">
          {/* Quick drop strip */}
          <div className="hidden grid-cols-3 gap-2 bg-surface/40 p-3 sm:grid">
            {LEADVORA_STAGES.map((stage) => {
              const isOver = dragOverStage === stage.id;
              return (
                <div
                  key={stage.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverStage(stage.id);
                  }}
                  onDragLeave={() => setDragOverStage(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = e.dataTransfer.getData('text/plain') || draggingId;
                    setDraggingId(null);
                    setDragOverStage(null);
                    if (id) handleMove(id, stage.id);
                  }}
                  className={`rounded-[8px] border border-dashed px-2.5 py-2 text-center text-[12px] transition-colors ${
                    isOver
                      ? 'border-accent bg-accent-subtle text-accent'
                      : 'border-line text-ink-muted'
                  }`}
                >
                  Drop to mark <span className="font-medium text-ink">{stage.label}</span>
                </div>
              );
            })}
          </div>

          <div className="max-h-[340px] divide-y divide-line overflow-y-auto">
            {visibleLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <motion.button
                  layout
                  key={lead.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    setDraggingId(lead.id);
                    e.dataTransfer.setData('text/plain', lead.id);
                  }}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverStage(null);
                  }}
                  onClick={() => setSelectedId(lead.id)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors sm:px-6 ${
                    isSelected ? 'bg-accent-subtle/60' : 'hover:bg-surface/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          lead.stage === 'qualified'
                            ? 'bg-accent'
                            : lead.stage === 'contacted'
                              ? 'bg-ink-secondary'
                              : 'bg-line-strong'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[14px] font-medium text-ink">
                        {lead.name}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate pl-3.5 text-[12px] text-ink-muted">
                      {lead.contact} · {lead.city}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-mono text-[13px] font-medium tabular-nums text-ink">
                      {formatCompactINRFromPaise(lead.valuePaise)}
                    </p>
                    <p className="text-[11px] text-ink-muted">{STAGE_LABELS[lead.stage]}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Lead detail inspector */}
        {selectedLead && (
          <div className="flex flex-col justify-between bg-surface/35 p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <p className="text-[12px] text-ink-muted">{selectedLead.channel} · {selectedLead.city}</p>
                <h4 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-ink">
                  {selectedLead.name}
                </h4>
                <p className="text-[13px] text-ink-secondary">
                  {selectedLead.contact} ·{' '}
                  <span className="font-mono tabular-nums">
                    {formatINRFromPaise(selectedLead.valuePaise, { showDecimals: false })}
                  </span>
                </p>
              </div>

              <div>
                <p className="mb-2 text-[12px] font-medium text-ink-secondary">Stage</p>
                <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Change lead stage">
                  {LEADVORA_STAGES.map((stage) => {
                    const active = selectedLead.stage === stage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleMove(selectedLead.id, stage.id)}
                        className={`min-h-[38px] rounded-[8px] border text-[12px] font-medium transition-colors ${
                          active
                            ? 'border-accent bg-accent text-accent-ink'
                            : 'border-line bg-elevated text-ink-secondary hover:border-line-strong hover:text-ink'
                        }`}
                      >
                        {stage.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`crm-note-${selectedLead.id}`}
                  className="mb-1.5 block text-[12px] font-medium text-ink-secondary"
                >
                  Follow-up note
                </label>
                <textarea
                  id={`crm-note-${selectedLead.id}`}
                  rows={2}
                  value={selectedLead.note}
                  onChange={(e) => handleNoteChange(selectedLead.id, e.target.value)}
                  className="w-full resize-none rounded-[8px] border border-line bg-elevated px-3 py-2 text-[13px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 border-t border-line pt-3.5">
              <p className="mb-1.5 text-[11px] font-medium text-ink-muted">Recent activity</p>
              <ul className="space-y-1 text-[12px] text-ink-secondary" aria-live="polite">
                {log.slice(0, 2).map((entry, idx) => (
                  <li key={`${entry}-${idx}`} className="truncate">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
