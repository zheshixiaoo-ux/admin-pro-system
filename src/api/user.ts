import { isMock } from "@/api";
import * as mock from "@/api/mockUsers";
import { http } from "@/api/http";

export const queryUsers = (params: any) => {
  if (isMock) return mock.queryUsers(params);
  return http.get("/users", { params });
};

export const createUser = (data: any) => {
  if (isMock) return mock.createUser(data);
  return http.post("/users", data);
};

export const updateUser = (id: string, data: any) => {
  if (isMock) return mock.updateUser(id, data);
  return http.put(`/users/${id}`, data);
};

export const deleteUser = (id: string) => {
  if (isMock) return mock.deleteUser(id);
  return http.delete(`/users/${id}`);
};