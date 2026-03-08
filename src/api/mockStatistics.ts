export type OverviewData = {
  totalVisits: number;
  totalUsers: number;
  totalOrders: number;
  conversionRate: number;
};

export type TrendItem = {
  date: string;
  visits: number;
  users: number;
  orders: number;
};

export type SourceItem = {
  name: string;
  value: number;
};

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function getOverviewData(): Promise<OverviewData> {
  await sleep();
  return {
    totalVisits: 128760,
    totalUsers: 8420,
    totalOrders: 1268,
    conversionRate: 15.06,
  };
}

export async function getTrendData(): Promise<TrendItem[]> {
  await sleep();
  return [
    { date: "周一", visits: 1200, users: 230, orders: 45 },
    { date: "周二", visits: 1600, users: 280, orders: 56 },
    { date: "周三", visits: 1800, users: 320, orders: 61 },
    { date: "周四", visits: 1500, users: 290, orders: 52 },
    { date: "周五", visits: 2100, users: 360, orders: 73 },
    { date: "周六", visits: 2400, users: 410, orders: 88 },
    { date: "周日", visits: 2000, users: 350, orders: 67 },
  ];
}

export async function getSourceData(): Promise<SourceItem[]> {
  await sleep();
  return [
    { name: "直接访问", value: 42 },
    { name: "搜索引擎", value: 28 },
    { name: "广告投放", value: 18 },
    { name: "社交媒体", value: 12 },
  ];
}