import type { MenuKey, PermCode } from "@/constants/acl";

export type RoleKey = "admin" | "viewer";

export type RoleItem = {
  id: RoleKey;
  name: string;
  menus: MenuKey[];
  permissions: PermCode[];
  updatedAt: string;
};

const nowISO = () => new Date().toISOString();

let DB: RoleItem[] = [
  {
    id: "admin",
    name: "管理员",
    menus: ["dashboard", "statistics", "users", "roles", "logs", "files", "settings"],
    permissions: ["user:add", "user:edit", "user:delete", "role:edit"],
    updatedAt: nowISO(),
  },
  {
    id: "viewer",
    name: "访客",
    menus: ["dashboard"],
    permissions: [],
    updatedAt: nowISO(),
  },
];

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function queryRoles() {
  await sleep();
  return [...DB];
}

export async function updateRole(
  id: RoleKey,
  payload: Partial<Pick<RoleItem, "name" | "menus" | "permissions">>
) {
  await sleep();
  DB = DB.map((r) => (r.id === id ? { ...r, ...payload, updatedAt: nowISO() } : r));
  return DB.find((r) => r.id === id)!;
}