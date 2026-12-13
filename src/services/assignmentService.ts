
import api from "./api";

export interface StudentOption {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}

export interface StudentAssignment {
  id: number;
  assignedAt: string;
  assignmentStatus: string;
  examId: number;
  examTitle: string;
  examDescription: string | null;
  durationMinutes: number;
  totalMarks: number;
  passMarks: number;
  startTime: string | null;
  endTime: string | null;
  examStatus: string;
  webcamRequired: boolean;
}

export interface AssignmentBatchResponse {
  message: string;
  assignedCount: number;
  alreadyAssignedCount: number;
  assignedStudentIds: number[];
  alreadyAssignedStudentIds: number[];
}

const assignmentService = {
  async getMyAssignments(): Promise<StudentAssignment[]> {
    const response = await api.get<StudentAssignment[]>("/assignments/my");
    return response.data;
  },

  async getStudents(): Promise<StudentOption[]> {
    const response = await api.get<StudentOption[]>("/assignments/students");
    return response.data;
  },

  async assignStudents(
    examId: number,
    studentIds: number[],
  ): Promise<AssignmentBatchResponse> {
    const response = await api.post<AssignmentBatchResponse>(
      `/assignments/exams/${examId}`,
      { studentIds },
    );

    return response.data;
  },
};

export default assignmentService;
