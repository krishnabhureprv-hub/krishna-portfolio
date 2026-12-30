/* Pure state helpers for the Leadvora interactive boards (Hero + Selected Work). */

export function moveLeadToStage(leads, leadId, targetStage, stageLabels = {}) {
  const target = leads.find((lead) => lead.id === leadId);
  if (!target || target.stage === targetStage) {
    return { leads, moved: false, previousStage: target?.stage ?? null, message: null };
  }

  const fromLabel = stageLabels[target.stage] ?? target.stage;
  const toLabel = stageLabels[targetStage] ?? targetStage;

  return {
    leads: leads.map((lead) =>
      lead.id === leadId ? { ...lead, stage: targetStage } : lead
    ),
    moved: true,
    previousStage: target.stage,
    message: `Moved ${target.name} from ${fromLabel} to ${toLabel}.`,
  };
}

export function getStageCounts(leads, stages) {
  const counts = {};
  for (const stage of stages) {
    counts[stage.id] = 0;
  }
  for (const lead of leads) {
    if (counts[lead.stage] !== undefined) {
      counts[lead.stage] += 1;
    }
  }
  return counts;
}

export function getPipelineTotalPaise(leads, stageId = null) {
  return leads.reduce((sum, lead) => {
    if (stageId && lead.stage !== stageId) return sum;
    return sum + (Number(lead.valuePaise) || 0);
  }, 0);
}

export function updateLeadNote(leads, leadId, note) {
  return leads.map((lead) =>
    lead.id === leadId ? { ...lead, note } : lead
  );
}
