export type LogItem = {
  id: string;
  operator: string;
  module: "用户管理" | "角色管理" | "系统设置" | "文件管理";
  action: "新增" | "编辑" | "删除" | "登录";
  description: string;
  createdAt: string;
};

type QueryParams = {
  page: number;
  pageSize: number;
  operator?: string;
  module?: string;
  action?: string;
};

const now = Date.now();

let DB: LogItem[] = [
  {
    id: "1",
    operator: "admin",
    module: "用户管理",
    action: "删除",
    description: "删除用户 tom",
    createdAt: new Date(now - 1000 * 60 * 10).toISOString(),
  },
  {
    id: "2",
    operator: "admin",
    module: "角色管理",
    action: "编辑",
    description: "修改管理员角色权限",
    createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "3",
    operator: "guest",
    module: "用户管理",
    action: "登录",
    description: "访客登录系统",
    createdAt: new Date(now - 1000 * 60 * 60).toISOString(),
  },
  {
    id: "4",
    operator: "admin",
    module: "文件管理",
    action: "新增",
    description: "上传 banner.png",
    createdAt: new Date(now - 1000 * 60 * 80).toISOString(),
  },
  {
    id: "5",
    operator: "admin",
    module: "系统设置",
    action: "编辑",
    description: "修改网站名称",
    createdAt: new Date(now - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "6",
    operator: "admin",
    module: "用户管理",
    action: "新增",
    description: "新增用户 lucy",
    createdAt: new Date(now - 1000 * 60 * 180).toISOString(),
  },
  {
    id: "7",
    operator: "admin",
    module: "用户管理",
    action: "编辑",
    description: "修改用户 guest 状态",
    createdAt: new Date(now - 1000 * 60 * 220).toISOString(),
  },
  {
    id: "8",
    operator: "admin",
    module: "角色管理",
    action: "编辑",
    description: "修改访客角色菜单权限",
    createdAt: new Date(now - 1000 * 60 * 260).toISOString(),
  },
  {
    id: "9",
    operator: "guest",
    module: "用户管理",
    action: "登录",
    description: "访客重新登录系统",
    createdAt: new Date(now - 1000 * 60 * 300).toISOString(),
  },
  {
    id: "10",
    operator: "admin",
    module: "文件管理",
    action: "删除",
    description: "删除 old-logo.png",
    createdAt: new Date(now - 1000 * 60 * 340).toISOString(),
  },
];

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function queryLogs(params: QueryParams) {
  await sleep();

  const {
    page,
    pageSize,
    operator = "",
    module = "",
    action = "",
  } = params;

  let list = [...DB];

  if (operator.trim()) {
    list = list.filter((item) =>
      item.operator.toLowerCase().includes(operator.toLowerCase())
    );
  }

  if (module) {
    list = list.filter((item) => item.module === module);
  }

  if (action) {
    list = list.filter((item) => item.action === action);
  }

  const total = list.length;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    list: list.slice(start, end),
    total,
  };
}