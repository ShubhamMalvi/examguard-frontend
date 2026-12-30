
import api from "./api";

// --------------------------------------------------
// PROCTOR ASSIGNMENT
// --------------------------------------------------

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

// --------------------------------------------------
// PROCTORING SESSION
// --------------------------------------------------

export interface ProctorSessionResponse {
  id: number;
  attemptId: number;
  proctorId: number | null;
  status: string;
  webcamConsent: boolean;
  screenShareConsent: boolean;
  recordingStatus: string;
  startedAt: string | null;
  endedAt: string | null;
  screenShareStartedAt: string | null;
  recordingEndedAt: string | null;
}

// --------------------------------------------------
// PROCTORING EVENTS
// --------------------------------------------------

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

// --------------------------------------------------
// PROCTORING MEDIA
// --------------------------------------------------

export type ProctoringMediaType = "VIDEO_CHUNK" | "SCREENSHOT";

export interface UploadProctoringMediaRequest {
  mediaType: ProctoringMediaType;
  sequenceNumber: number;
  capturedAt: string;
}

export interface ProctoringMediaResponse {
  id: number;
  sessionId: number;
  mediaType: string;
  contentType: string;
  fileSizeBytes: number;
  sequenceNumber: number;
  capturedAt: string | null;
  uploadedAt: string;
}

// --------------------------------------------------
// PROCTORING SERVICE
// --------------------------------------------------

const proctoringService = {

  // ADMIN: Assign proctors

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

  // PROCTOR: View assigned examinations

  async getMyAssignedExams(): Promise<ProctorAssignment[]> {

    const response = await api.get<ProctorAssignment[]>(
      "/proctoring/assignments/my"
    );

    return response.data;
  },

  // STUDENT: Start proctoring session

  async startSession(
    attemptId: number,
    webcamConsent: boolean,
    screenShareConsent: boolean
  ): Promise<ProctorSessionResponse> {

    const response = await api.post<ProctorSessionResponse>(
      `/proctoring/attempts/${attemptId}/sessions/start`,
      {
        webcamConsent,
        screenShareConsent,
      }
    );

    return response.data;
  },

  // STUDENT: Start screen recording

  async startRecording(
    sessionId: number
  ): Promise<ProctorSessionResponse> {

    const response = await api.post<ProctorSessionResponse>(
      `/proctoring/sessions/${sessionId}/recording/start`
    );

    return response.data;
  },

  // STUDENT: Stop screen recording

  async stopRecording(
    sessionId: number
  ): Promise<ProctorSessionResponse> {

    const response = await api.post<ProctorSessionResponse>(
      `/proctoring/sessions/${sessionId}/recording/stop`
    );

    return response.data;
  },

  // STUDENT: Upload video chunks and screenshots

  async uploadMedia(
    sessionId: number,
    metadata: UploadProctoringMediaRequest,
    file: Blob
  ): Promise<ProctoringMediaResponse> {

    const formData = new FormData();

    formData.append(
      "metadata",
      new Blob(
        [JSON.stringify(metadata)],
        { type: "application/json" }
      )
    );

    formData.append(
      "file",
      file,
      metadata.mediaType === "SCREENSHOT"
        ? `screenshot-${metadata.sequenceNumber}.jpg`
        : `recording-${metadata.sequenceNumber}.webm`
    );

    const response = await api.post<ProctoringMediaResponse>(
      `/proctoring/sessions/${sessionId}/media`,
      formData
    );

    return response.data;
  },

  // STUDENT: Report monitoring event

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
