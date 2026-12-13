
import api from "./api";

export interface Subject {
  id: number;
  institutionId: number;
  institutionName: string;
  name: string;
  code: string;
  description: string | null;
  active: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface SubjectRequest {
  institutionId: number;
  name: string;
  code: string;
  description: string;
}

const subjectService = {
  getAll: async (): Promise<Subject[]> => {
    const response = await api.get<Subject[]>("/subjects");
    return response.data;
  },

  getById: async (id: number): Promise<Subject> => {
    const response = await api.get<Subject>(`/subjects/${id}`);
    return response.data;
  },

  getByInstitution: async (
    institutionId: number
  ): Promise<Subject[]> => {
    const response = await api.get<Subject[]>(
      `/subjects/institution/${institutionId}`
    );
    return response.data;
  },

  create: async (data: SubjectRequest): Promise<Subject> => {
    const response = await api.post<Subject>("/subjects", data);
    return response.data;
  },

  update: async (
    id: number,
    data: SubjectRequest
  ): Promise<Subject> => {
    const response = await api.put<Subject>(`/subjects/${id}`, data);
    return response.data;
  },

  updateStatus: async (
    id: number,
    active: boolean
  ): Promise<Subject> => {
    const response = await api.patch<Subject>(
      `/subjects/${id}/status`,
      null,
      { params: { active } }
    );
    return response.data;
  },
};

export default subjectService;
