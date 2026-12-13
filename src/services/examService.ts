
import api from "./api";

export type ExamStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "PUBLISHED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface ExamQuestion {
  id: number;
  questionId: number;
  questionText: string;
  questionType: string;
  difficulty: string;
  questionOrder: number;
  marks: number;
}

export interface Exam {
  id: number;
  institutionId: number;
  institutionName: string;
  subjectId: number;
  subjectName: string;
  createdById: number;
  createdByName: string;
  title: string;
  description: string | null;
  durationMinutes: number;
  totalMarks: number;
  startTime: string;
  endTime: string;
  passMarks: number | null;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  negativeMarking: boolean;
  webcamRequired: boolean;
  status: ExamStatus;
  questions: ExamQuestion[];
  createdAt: string | null;
  updatedAt: string | null;
}

export interface ExamQuestionRequest {
  questionId: number;
  marks: number;
}

export interface ExamRequest {
  institutionId: number;
  subjectId: number;
  title: string;
  description: string;
  durationMinutes: number;
  totalMarks: number;
  startTime: string;
  endTime: string;
  passMarks: number | null;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  negativeMarking: boolean;
  webcamRequired: boolean;
  questions: ExamQuestionRequest[];
}

const examService = {
  getAll: async (): Promise<Exam[]> => {
    const response = await api.get<Exam[]>("/exams");
    return response.data;
  },

  getById: async (id: number): Promise<Exam> => {
    const response = await api.get<Exam>(`/exams/${id}`);
    return response.data;
  },

  create: async (data: ExamRequest): Promise<Exam> => {
    const response = await api.post<Exam>("/exams", data);
    return response.data;
  },

  update: async (id: number, data: ExamRequest): Promise<Exam> => {
    const response = await api.put<Exam>(`/exams/${id}`, data);
    return response.data;
  },

  publish: async (id: number): Promise<Exam> => {
    const response = await api.patch<Exam>(`/exams/${id}/publish`);
    return response.data;
  },

  cancel: async (id: number): Promise<Exam> => {
    const response = await api.patch<Exam>(`/exams/${id}/cancel`);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/exams/${id}`);
  },
};

export default examService;
