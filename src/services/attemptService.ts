
import api from "./api";

export type AttemptStatus =
  | "IN_PROGRESS"
  | "SUBMITTED"
  | "AUTO_SUBMITTED";

export type QuestionType =
  | "MCQ"
  | "MULTI_SELECT"
  | "TRUE_FALSE"
  | "SHORT_ANSWER"
  | "DESCRIPTIVE";

export interface AttemptOption {
  id: number;
  optionText: string;
  optionOrder: number;
}

export interface AttemptQuestion {
  id: number;
  questionOrder: number;
  questionText: string;
  questionType: QuestionType;
  options: AttemptOption[];
  marks: number;
  negativeMarks: number;
  answerData: string | null;
  markedForReview: boolean;
}

export interface StartAttemptResponse {
  attemptId: number;
  assignmentId: number;
  examTitle: string;
  attemptNumber: number;
  status: AttemptStatus;
  startedAt: string;
  expiresAt: string;
  remainingSeconds: number;
  questions: AttemptQuestion[];
}

export interface SubmitAttemptResponse {
  attemptId: number;
  status: AttemptStatus;
  submittedAt: string;
  message: string;
}

export interface SaveAnswerRequest {
  attemptQuestionId: number;
  answerData: string | null;
  markedForReview: boolean;
}

const attemptService = {
  async startAttempt(
    assignmentId: number,
  ): Promise<StartAttemptResponse> {
    const response = await api.post<StartAttemptResponse>(
      `/attempts/assignments/${assignmentId}/start`,
    );

    return response.data;
  },

  async getAttempt(
    attemptId: number,
  ): Promise<StartAttemptResponse> {
    const response = await api.get<StartAttemptResponse>(
      `/attempts/${attemptId}`,
    );

    return response.data;
  },

  async saveAnswer(
    attemptId: number,
    request: SaveAnswerRequest,
  ): Promise<void> {
    await api.put(
      `/attempts/${attemptId}/answer`,
      request,
    );
  },

  async submitAttempt(
    attemptId: number,
  ): Promise<SubmitAttemptResponse> {
    const response = await api.post<SubmitAttemptResponse>(
      `/attempts/${attemptId}/submit`,
    );

    return response.data;
  },
};

export default attemptService;
