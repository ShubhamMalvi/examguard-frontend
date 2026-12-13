
import api from "./api";

export type ResultStatus = "PENDING" | "EVALUATED" | "PUBLISHED";

export interface ExamResult {
  id: number;
  attemptId: number;
  assignmentId: number;
  examTitle: string;
  studentName: string;
  studentUsername: string;
  totalMarks: number;
  marksObtained: number;
  percentage: number;
  grade: string | null;
  resultStatus: ResultStatus;
  evaluatedAt: string | null;
  publishedAt: string | null;
}

export interface ManualAnswer {
  studentAnswerId: number;
  attemptQuestionId: number;
  questionOrder: number;
  questionText: string;
  questionType: string;
  maximumMarks: number;
  answerData: string;
  markedForReview: boolean;
  marksAwarded: number | null;
  feedback: string | null;
  reviewerName: string | null;
  reviewed: boolean;
}

export interface ManualEvaluationRequest {
  studentAnswerId: number;
  marksAwarded: number;
  feedback?: string;
}

export const getManageableResults = async (): Promise<ExamResult[]> => {
  const response = await api.get<ExamResult[]>("/results/manage");
  return response.data;
};

export const getMyResults = async (): Promise<ExamResult[]> => {
  const response = await api.get<ExamResult[]>("/results/my");
  return response.data;
};

export const getResult = async (resultId: number): Promise<ExamResult> => {
  const response = await api.get<ExamResult>(`/results/${resultId}`);
  return response.data;
};

export const evaluateAttempt = async (
  attemptId: number
): Promise<ExamResult> => {
  const response = await api.post<ExamResult>(
    `/results/attempts/${attemptId}/evaluate`
  );
  return response.data;
};

export const getManualAnswers = async (
  attemptId: number
): Promise<ManualAnswer[]> => {
  const response = await api.get<ManualAnswer[]>(
    `/results/attempts/${attemptId}/manual-answers`
  );
  return response.data;
};

export const reviewManualAnswer = async (
  attemptId: number,
  request: ManualEvaluationRequest
): Promise<ExamResult> => {
  const response = await api.put<ExamResult>(
    `/results/attempts/${attemptId}/answers/review`,
    request
  );
  return response.data;
};

export const publishResult = async (
  resultId: number
): Promise<ExamResult> => {
  const response = await api.post<ExamResult>(
    `/results/${resultId}/publish`
  );
  return response.data;
};

// ADMIN ONLY: Delete one examination result.
export const deleteResult = async (
  resultId: number
): Promise<void> => {
  await api.delete<void>(`/results/${resultId}`);
};
