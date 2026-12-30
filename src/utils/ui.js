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

  // Treat explicit end dates as inclusive (e.g., Jan 1 – Jun 30 = 6 full months)
  if (endDate) {
    end.setDate(end.getDate() + 1);
  }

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

export function formatINRFromPaise(paise, { showDecimals = true } = {}) {
  const safePaise = Math.round(Number(paise) || 0);
  const rupees = safePaise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(rupees);
}

export function formatCompactINRFromPaise(paise) {
  const rupees = Math.round((Number(paise) || 0) / 100);
  if (rupees >= 100000) {
    const lakhs = rupees / 100000;
    return `₹${lakhs >= 10 ? lakhs.toFixed(1) : lakhs.toFixed(2)}L`;
  }
  if (rupees >= 1000) {
    return `₹${(rupees / 1000).toFixed(1)}k`;
  }
  return `₹${rupees}`;
}
