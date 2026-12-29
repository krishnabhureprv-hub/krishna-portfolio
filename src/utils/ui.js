/**
 * Updates CSS custom properties directly on the DOM node so spotlight hover
 * gradients track the pointer with zero React state updates or re-renders.
 */
export function handleSpotlightMove(event) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
}

export function formatPeriod(startDate, endDate) {
  const options = { month: 'short', year: 'numeric' };
  const start = new Date(`${startDate}T00:00:00`).toLocaleDateString('en-US', options);
  const end = endDate
    ? new Date(`${endDate}T00:00:00`).toLocaleDateString('en-US', options)
    : 'Present';
  return `${start} – ${end}`;
}

export function calculateDuration(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = endDate ? new Date(`${endDate}T00:00:00`) : new Date();

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (end.getDate() < start.getDate()) {
    totalMonths -= 1;
  }
  totalMonths = Math.max(totalMonths, 1);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) return `${months} mo${months === 1 ? '' : 's'}`;
  if (months === 0) return `${years} yr${years === 1 ? '' : 's'}`;
  return `${years} yr${years === 1 ? '' : 's'} ${months} mo${months === 1 ? '' : 's'}`;
}

export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
