
import api from "./api";

export interface ProctorAssignment {
  id: number;
  examId: number;
  examTitle: string;
  proctorId: number;
  proctorName: string;
  proctorUsername: string;
  assignedAt: string | null;
}

export interface AssignProctorsRequest {
  proctorIds: number[];
}

export interface ProctorSessionResponse {
  id: number;
  attemptId: number;
  proctorId: number | null;
  status: string;
  webcamConsent: boolean;
  startedAt: string | null;
  endedAt: string | null;
}

export type ProctoringEventType =
  | "TAB_SWITCH"
  | "FULLSCREEN_EXIT"
  | "CAMERA_INTERRUPTED"
  | "CAMERA_PERMISSION_DENIED"
  | "CONNECTION_LOST"
  | "CONNECTION_RESTORED";

export interface ProctoringEventResponse {
  id: number;
  sessionId: number;
  eventType: string;
  eventDescription: string | null;
  severity: string;
  occurredAt: string;
  reviewed: boolean;
  reviewNotes: string | null;
}

const proctoringService = {
  async assignProctors(
    examId: number,
    proctorIds: number[]
  ): Promise<ProctorAssignment[]> {
    const response = await api.post<ProctorAssignment[]>(
      `/proctoring/exams/${examId}/assign`,
      { proctorIds }
    );

    return response.data;
  },

  async getMyAssignedExams(): Promise<ProctorAssignment[]> {
    const response = await api.get<ProctorAssignment[]>(
      "/proctoring/assignments/my"
    );

    return response.data;
  },

  async startSession(
    attemptId: number,
    webcamConsent: boolean
  ): Promise<ProctorSessionResponse> {
    const response = await api.post<ProctorSessionResponse>(
      `/proctoring/attempts/${attemptId}/sessions/start`,
      { webcamConsent }
    );

    return response.data;
  },

  async reportEvent(
    sessionId: number,
    eventType: ProctoringEventType,
    eventDescription: string
  ): Promise<ProctoringEventResponse> {
    const response = await api.post<ProctoringEventResponse>(
      `/proctoring/sessions/${sessionId}/events`,
      {
        eventType,
        eventDescription,
      }
    );

    return response.data;
  },
};

export default proctoringService;
