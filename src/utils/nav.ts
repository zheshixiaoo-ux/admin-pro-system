export const routeTitleMap: Record<string, string> = {
  "/dashboard": "仪表盘",
  "/statistics": "数据统计",
  "/users": "用户管理",
  "/roles": "角色管理",
  "/logs": "系统日志",
  "/files": "文件管理",
  "/settings": "系统设置",
};

export function getBreadcrumb(pathname: string) {
  const title = routeTitleMap[pathname] || "未知页面";
  return ["首页", title];
}

export const getBreadcrumB = getBreadcrumb;