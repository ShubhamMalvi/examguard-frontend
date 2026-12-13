
import api from "./api";

export interface Institution {
  id: number;
  name: string;
  code: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InstitutionRequest {
  name: string;
  code: string;
  email: string;
  phone: string;
  address: string;
}

export const getInstitutions = async (): Promise<Institution[]> => {
  const response = await api.get<Institution[]>("/institutions");
  return response.data;
};

export const getInstitutionById = async (
  id: number
): Promise<Institution> => {
  const response = await api.get<Institution>(`/institutions/${id}`);
  return response.data;
};

export const createInstitution = async (
  data: InstitutionRequest
): Promise<Institution> => {
  const response = await api.post<Institution>("/institutions", data);
  return response.data;
};

export const updateInstitution = async (
  id: number,
  data: InstitutionRequest
): Promise<Institution> => {
  const response = await api.put<Institution>(
    `/institutions/${id}`,
    data
  );
  return response.data;
};

export const updateInstitutionStatus = async (
  id: number,
  active: boolean
): Promise<Institution> => {
  const response = await api.patch<Institution>(
    `/institutions/${id}/status`,
    null,
    {
      params: { active },
    }
  );

  return response.data;
};
