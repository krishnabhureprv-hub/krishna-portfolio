/* Pure deterministic analytics aggregation for the AI ERP demo.
   Ensures summary cards and chart points stay strictly consistent under any filter. */

const MONTH_ORDER = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function aggregateErpSeries(series, { months = 6, category = 'all', metric = 'revenue' } = {}) {
  const sliceCount = Math.max(1, Math.min(MONTH_ORDER.length, months));
  const activeMonths = MONTH_ORDER.slice(MONTH_ORDER.length - sliceCount);
  const prevMonths = MONTH_ORDER.slice(
    Math.max(0, MONTH_ORDER.length - sliceCount * 2),
    Math.max(0, MONTH_ORDER.length - sliceCount)
  );

  const filterRow = (row) => category === 'all' || row.category === category;

  const summarizeMonths = (monthList) =>
    monthList.map((month) => {
      const rows = series.filter((row) => row.month === month && filterRow(row));
      const revenuePaise = rows.reduce((sum, row) => sum + row.revenuePaise, 0);
      const orders = rows.reduce((sum, row) => sum + row.orders, 0);
      const inventory = rows.reduce((sum, row) => sum + row.inventory, 0);
      const value =
        metric === 'orders' ? orders : metric === 'inventory' ? inventory : revenuePaise;
      return { month, revenuePaise, orders, inventory, value };
    });

  const points = summarizeMonths(activeMonths);
  const prevPoints = prevMonths.length === sliceCount ? summarizeMonths(prevMonths) : [];

  const totalRevenuePaise = points.reduce((sum, p) => sum + p.revenuePaise, 0);
  const totalOrders = points.reduce((sum, p) => sum + p.orders, 0);
  const endingInventory = points.length ? points[points.length - 1].inventory : 0;

  const activeHeadline =
    metric === 'orders'
      ? totalOrders
      : metric === 'inventory'
        ? endingInventory
        : totalRevenuePaise;

  const prevHeadline = prevPoints.length
    ? metric === 'orders'
      ? prevPoints.reduce((sum, p) => sum + p.orders, 0)
      : metric === 'inventory'
        ? prevPoints[prevPoints.length - 1].inventory
        : prevPoints.reduce((sum, p) => sum + p.revenuePaise, 0)
    : null;

  const deltaPercent =
    prevHeadline && prevHeadline > 0
      ? Math.round(((activeHeadline - prevHeadline) / prevHeadline) * 100)
      : null;

  const avgOrderValuePaise = totalOrders > 0 ? Math.round(totalRevenuePaise / totalOrders) : 0;

  const peakPoint = points.reduce(
    (best, point) => (!best || point.value > best.value ? point : best),
    null
  );

  return {
    points,
    totalRevenuePaise,
    totalOrders,
    endingInventory,
    avgOrderValuePaise,
    activeHeadline,
    deltaPercent,
    peakPoint,
  };
}
