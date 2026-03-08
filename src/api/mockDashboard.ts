type Range = "7d" | "30d" | "90d";

export type DashboardMetrics = {
  pv: number;
  uv: number;
  orders: number;
  conversion: number;
};

export type TrendPoint = {
  date: string; // YYYY-MM-DD
  pv: number;
  uv: number;
  orders: number;
};

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

function formatDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function getDashboard(range: Range) {
  await sleep();

  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const today = new Date();
  const points: TrendPoint[] = [];

  let basePv = rand(8000, 15000);
  let baseUv = rand(2000, 6000);
  let baseOrders = rand(80, 200);

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    basePv = Math.max(1000, basePv + rand(-800, 800));
    baseUv = Math.max(400, baseUv + rand(-300, 300));
    baseOrders = Math.max(10, baseOrders + rand(-15, 15));

    points.push({
      date: formatDate(d),
      pv: basePv,
      uv: baseUv,
      orders: baseOrders
    });
  }

  const pv = points.reduce((s, p) => s + p.pv, 0);
  const uv = points.reduce((s, p) => s + p.uv, 0);
  const orders = points.reduce((s, p) => s + p.orders, 0);

  const metrics: DashboardMetrics = {
    pv,
    uv,
    orders,
    conversion: uv === 0 ? 0 : Math.min(1, orders / uv)
  };

  return { metrics, points };
}