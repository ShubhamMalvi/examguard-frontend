
import api from "./api";

export type RoleName = "ADMIN" | "TEACHER" | "STUDENT" | "PROCTOR";

export interface User {
  id: number;
  firstName: string;
  lastName: string | null;
  username: string;
  email: string;
  phone: string | null;
  active: boolean;
  emailVerified: boolean;
  roles: RoleName[];
  lastLoginAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  roles: RoleName[];
}

export interface UpdateUserRequest {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  roles: RoleName[];
  password?: string;
}

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>("/users");
  return response.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
};

export const createUser = async (
  data: CreateUserRequest
): Promise<User> => {
  const response = await api.post<User>("/users", data);
  return response.data;
};

export const updateUser = async (
  id: number,
  data: UpdateUserRequest
): Promise<User> => {
  const response = await api.put<User>(`/users/${id}`, data);
  return response.data;
};

export const updateUserStatus = async (
  id: number,
  active: boolean
): Promise<User> => {
  const response = await api.patch<User>(
    `/users/${id}/status`,
    null,
    {
      params: { active },
    }
  );

  return response.data;
};
