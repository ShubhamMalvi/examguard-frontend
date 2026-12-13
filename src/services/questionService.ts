
import api from "./api";

export type QuestionType =
  | "MCQ"
  | "MULTI_SELECT"
  | "TRUE_FALSE"
  | "SHORT_ANSWER"
  | "DESCRIPTIVE";

export type Difficulty = "EASY" | "MEDIUM" | "HARD";

export interface QuestionOption {
  id: number;
  optionText: string;
  optionOrder: number;
  correct: boolean;
}

export interface Question {
  id: number;
  subjectId: number;
  subjectName: string;
  createdById: number;
  questionText: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  positiveMarks: number;
  negativeMarks: number;
  explanation: string | null;
  correctAnswer: string | null;
  active: boolean;
  options: QuestionOption[];
  createdAt: string | null;
  updatedAt: string | null;
}

export interface QuestionOptionRequest {
  optionText: string;
  correct: boolean;
}

export interface QuestionRequest {
  subjectId: number;
  questionText: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  positiveMarks: number;
  negativeMarks: number;
  explanation: string;
  correctAnswer: string;
  options: QuestionOptionRequest[];
}

const questionService = {
  getAll: async (): Promise<Question[]> => {
    const response = await api.get<Question[]>("/questions");
    return response.data;
  },

  getById: async (id: number): Promise<Question> => {
    const response = await api.get<Question>(`/questions/${id}`);
    return response.data;
  },

  getBySubject: async (subjectId: number): Promise<Question[]> => {
    const response = await api.get<Question[]>(
      `/questions/subject/${subjectId}`
    );
    return response.data;
  },

  create: async (data: QuestionRequest): Promise<Question> => {
    const response = await api.post<Question>("/questions", data);
    return response.data;
  },

  update: async (
    id: number,
    data: QuestionRequest
  ): Promise<Question> => {
    const response = await api.put<Question>(`/questions/${id}`, data);
    return response.data;
  },

  updateStatus: async (
    id: number,
    active: boolean
  ): Promise<Question> => {
    const response = await api.patch<Question>(
      `/questions/${id}/status`,
      null,
      { params: { active } }
    );
    return response.data;
  },
};

export default questionService;
