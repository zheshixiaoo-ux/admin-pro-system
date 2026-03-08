export type SettingItem = {
  siteName: string;
  siteDescription: string;
  adminEmail: string;
  contactPhone: string;
  logoUrl: string;
  enableRegister: boolean;
  enableNotice: boolean;
};

let DB: SettingItem = {
  siteName: "管理员专业版",
  siteDescription: "一个基于 React + TypeScript 的后台管理系统",
  adminEmail: "admin@example.com",
  contactPhone: "13800138000",
  logoUrl: "https://via.placeholder.com/120x120.png?text=LOGO",
  enableRegister: true,
  enableNotice: true,
};

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function getSettings() {
  await sleep();
  return { ...DB };
}

export async function saveSettings(payload: SettingItem) {
  await sleep();
  DB = { ...payload };
  return { ...DB };
}