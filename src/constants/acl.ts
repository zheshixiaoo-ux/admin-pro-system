export type MenuKey =
  | "dashboard"
  | "users"
  | "roles"
  | "logs"
  | "files"
  | "settings"
  | "statistics";

export type PermCode =
  | "user:add"
  | "user:edit"
  | "user:delete"
  | "role:edit";

export const ALL_MENUS: { key: MenuKey; label: string; path: string }[] = [
  { key: "dashboard", label: "仪表盘", path: "/dashboard" },
  { key: "statistics", label: "数据统计", path: "/statistics" },
  { key: "users", label: "用户管理", path: "/users" },
  { key: "roles", label: "角色管理", path: "/roles" },
  { key: "logs", label: "系统日志", path: "/logs" },
  { key: "files", label: "文件管理", path: "/files" },
  { key: "settings", label: "系统设置", path: "/settings" },
];

export const ALL_PERMS: { code: PermCode; label: string }[] = [
  { code: "user:add", label: "用户：新增" },
  { code: "user:edit", label: "用户：编辑" },
  { code: "user:delete", label: "用户：删除" },
  { code: "role:edit", label: "角色：编辑/分配权限" },
];