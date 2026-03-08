export type UserItem = {
  id: string;
  username: string;
  nickname: string;
  role: "admin" | "viewer";
  status: "active" | "disabled";
  createdAt: string;
};

type Query = {
  page: number;
  pageSize: number;
  keyword?: string;
  role?: "admin" | "viewer" | "";
  status?: "active" | "disabled" | "";
};

const nowISO = () => new Date().toISOString();

let DB: UserItem[] = [
  { id: "1", username: "admin", nickname: "管理员", role: "admin", status: "active", createdAt: nowISO() },
  { id: "2", username: "guest", nickname: "访客", role: "viewer", status: "active", createdAt: nowISO() },
  { id: "3", username: "tom", nickname: "Tom", role: "viewer", status: "disabled", createdAt: nowISO() }
];

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

function contains(a: string, b: string) {
  return a.toLowerCase().includes(b.toLowerCase());
}

export async function queryUsers(q: Query) {
  await sleep();
  const { page, pageSize, keyword = "", role = "", status = "" } = q;

  let list = [...DB];

  if (keyword.trim()) {
    list = list.filter((u) => contains(u.username, keyword) || contains(u.nickname, keyword));
  }
  if (role) list = list.filter((u) => u.role === role);
  if (status) list = list.filter((u) => u.status === status);

  const total = list.length;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return { list: list.slice(start, end), total };
}

export async function createUser(payload: Omit<UserItem, "id" | "createdAt">) {
  await sleep();
  const id = String(Date.now());
  const newItem: UserItem = { ...payload, id, createdAt: nowISO() };
  DB = [newItem, ...DB];
  return newItem;
}

export async function updateUser(id: string, payload: Partial<Omit<UserItem, "id" | "createdAt">>) {
  await sleep();
  DB = DB.map((u) => (u.id === id ? { ...u, ...payload } : u));
  return DB.find((u) => u.id === id)!;
}

export async function deleteUser(id: string) {
  await sleep();
  DB = DB.filter((u) => u.id !== id);
  return true;
}