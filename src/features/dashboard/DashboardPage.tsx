
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import AssignmentIcon from "@mui/icons-material/Assignment";
import QuizIcon from "@mui/icons-material/Quiz";
import BookIcon from "@mui/icons-material/Book";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import RefreshIcon from "@mui/icons-material/Refresh";
import ScheduleIcon from "@mui/icons-material/Schedule";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import questionService from "../../services/questionService";
import examService from "../../services/examService";
import assignmentService from "../../services/assignmentService";

import { getManageableResults } from "../../services/resultService";

import type { Exam } from "../../services/examService";
import type { ResultStatus } from "../../services/resultService";
import type { StudentAssignment } from "../../services/assignmentService";

interface DashboardResult {
  id: number;
  resultStatus: ResultStatus;
}

interface Statistic {
  title: string;
  value: number;
  description: string;
  icon: ReactNode;
  color: string;
}

interface ExamAvailability {
  label: string;
  color: "success" | "warning" | "default" | "info" | "error";
}

function formatDateTime(value: string | null | undefined): string {
  if (!value) {
    return "Not scheduled";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Schedule unavailable";
  }

  return date.toLocaleString();
}

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const isTeacher = user?.roles?.includes("TEACHER") ?? false;
  const isAdmin = user?.roles?.includes("ADMIN") ?? false;
  const isStudent = user?.roles?.includes("STUDENT") ?? false;

  const [exams, setExams] = useState<Exam[]>([]);
  const [assignments, setAssignments] = useState<StudentAssignment[]>([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [pendingEvaluations, setPendingEvaluations] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : "User";

  // ==========================================
  // TEACHER DASHBOARD DATA
  // ==========================================

  const loadTeacherDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [
        questionsResponse,
        examsResponse,
        resultsResponse,
      ] = await Promise.allSettled([
        questionService.getAll(),
        examService.getAll(),
        getManageableResults(),
      ]);

      const errors: string[] = [];

      if (questionsResponse.status === "fulfilled") {
        setQuestionCount(questionsResponse.value.length);
      } else {
        errors.push("Questions");
      }

      if (examsResponse.status === "fulfilled") {
        setExams(examsResponse.value);
      } else {
        errors.push("Examinations");
      }

      if (resultsResponse.status === "fulfilled") {
        const results = resultsResponse.value as DashboardResult[];

        setPendingEvaluations(
          results.filter(
            (result) => result.resultStatus === "PENDING",
          ).length,
        );
      } else {
        errors.push("Evaluations");
      }

      if (errors.length > 0) {
        setError(
          `Unable to load some dashboard information: ${errors.join(", ")}. Please check your access and try refreshing.`,
        );
      }
    } catch (err) {
      console.error("Teacher dashboard loading failed:", err);
      setError("Unable to load dashboard information.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================
  // STUDENT DASHBOARD DATA
  // ==========================================

  const loadStudentDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await assignmentService.getMyAssignments();

      setAssignments(data);
    } catch (err) {
      console.error("Student dashboard loading failed:", err);

      setError(
        "Unable to load your assigned examinations. Please refresh or check your access.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isTeacher) {
      void loadTeacherDashboard();
    } else if (isStudent) {
      void loadStudentDashboard();
    }
  }, [
    isTeacher,
    isStudent,
    loadTeacherDashboard,
    loadStudentDashboard,
  ]);

  // ==========================================
  // EXAM AVAILABILITY
  // ==========================================

  const getExamAvailability = (
    assignment: StudentAssignment,
  ): ExamAvailability => {
    if (assignment.assignmentStatus === "COMPLETED") {
      return {
        label: "Completed",
        color: "success",
      };
    }

    if (assignment.assignmentStatus === "STARTED") {
      return {
        label: "In Progress",
        color: "warning",
      };
    }

    if (assignment.examStatus !== "PUBLISHED") {
      return {
        label: assignment.examStatus || "Not published",
        color: "default",
      };
    }

    if (!assignment.startTime || !assignment.endTime) {
      return {
        label: "Schedule unavailable",
        color: "warning",
      };
    }

    const start = new Date(assignment.startTime);
    const end = new Date(assignment.endTime);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return {
        label: "Schedule unavailable",
        color: "warning",
      };
    }

    const now = new Date();

    if (now < start) {
      return {
        label: "Upcoming",
        color: "info",
      };
    }

    if (now >= end) {
      return {
        label: "Window Closed",
        color: "error",
      };
    }

    return {
      label: "Available",
      color: "success",
    };
  };

  // ==========================================
  // STUDENT EXAM BUTTON
  // ==========================================

  const canStartExam = (assignment: StudentAssignment) => {
    const availability = getExamAvailability(assignment);

    if (assignment.assignmentStatus === "COMPLETED") {
      return false;
    }

    if (assignment.assignmentStatus === "STARTED") {
      return true;
    }

    return (
      assignment.examStatus === "PUBLISHED" &&
      availability.label === "Available"
    );
  };

  const openExam = (assignment: StudentAssignment) => {
    if (!assignment.id || !Number.isInteger(assignment.id)) {
      console.error("Invalid assignment ID:", assignment);
      setError("Invalid examination assignment ID. Please refresh.");
      return;
    }

    if (!canStartExam(assignment)) {
      return;
    }

    navigate(`/exam/${assignment.id}`);
  };

  // ==========================================
  // STUDENT STATISTICS
  // ==========================================

  const studentStatistics: Statistic[] = [
    {
      title: "Assigned Exams",
      value: assignments.length,
      description: "Examinations assigned to you",
      icon: <AssignmentIcon />,
      color: "#2563eb",
    },
    {
      title: "Upcoming Exams",
      value: assignments.filter(
        (item) => getExamAvailability(item).label === "Upcoming",
      ).length,
      description: "Examinations scheduled for later",
      icon: <ScheduleIcon />,
      color: "#7c3aed",
    },
    {
      title: "Available Exams",
      value: assignments.filter(
        (item) => getExamAvailability(item).label === "Available",
      ).length,
      description: "Examinations currently available",
      icon: <AssignmentIcon />,
      color: "#059669",
    },
    {
      title: "Completed Exams",
      value: assignments.filter(
        (item) => item.assignmentStatus === "COMPLETED",
      ).length,
      description: "Examinations you have completed",
      icon: <CheckCircleIcon />,
      color: "#0891b2",
    },
  ];

  // ==========================================
  // TEACHER STATISTICS
  // ==========================================

  const teacherStatistics: Statistic[] = [
    {
      title: "My Questions",
      value: questionCount,
      description: "Questions available in your question bank",
      icon: <BookIcon />,
      color: "#2563eb",
    },
    {
      title: "My Examinations",
      value: exams.length,
      description: "Examinations created by you",
      icon: <AssignmentIcon />,
      color: "#7c3aed",
    },
    {
      title: "Published Exams",
      value: exams.filter(
        (exam) => exam.status === "PUBLISHED",
      ).length,
      description: "Examinations published",
      icon: <CheckCircleIcon />,
      color: "#0891b2",
    },
    {
      title: "Pending Evaluations",
      value: pendingEvaluations,
      description: "Results awaiting evaluation",
      icon: <PendingActionsIcon />,
      color: "#d97706",
    },
  ];

  // ==========================================
  // ADMIN STATISTICS
  // ==========================================

  const adminStatistics: Statistic[] = [
    {
      title: "Total Students",
      value: 0,
      description: "Registered students",
      icon: <PeopleIcon />,
      color: "#2563eb",
    },
    {
      title: "Total Teachers",
      value: 0,
      description: "Registered teachers",
      icon: <SchoolIcon />,
      color: "#0891b2",
    },
    {
      title: "Examinations",
      value: 0,
      description: "Created examinations",
      icon: <AssignmentIcon />,
      color: "#7c3aed",
    },
    {
      title: "Questions",
      value: 0,
      description: "Question bank entries",
      icon: <QuizIcon />,
      color: "#059669",
    },
  ];

  // ==========================================
  // COMMON STATISTICS COMPONENT
  // ==========================================

  const renderStatistics = (statistics: Statistic[]) => (
    <Grid container spacing={3}>
      {statistics.map((item) => (
        <Grid
          key={item.title}
          size={{ xs: 12, sm: 6, lg: 3 }}
        >
          <Card
            elevation={0}
            sx={{
              border: "1px solid #e5e7eb",
              borderRadius: 3,
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    {item.title}
                  </Typography>

                  <Typography
                    variant="h4"
                    sx={{
                      mt: 1,
                      fontWeight: 800,
                      color: "#172554",
                    }}
                  >
                    {item.value}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </Box>
              </Stack>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  mt: 2,
                }}
              >
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  // ==========================================
  // TEACHER DASHBOARD
  // ==========================================

  if (isTeacher) {
    return (
      <Box>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            mb: 4,
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: "#172554" }}
            >
              Teacher Dashboard
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Welcome back, {fullName}. Here's your teaching overview.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            startIcon={
              loading ? <CircularProgress size={16} /> : <RefreshIcon />
            }
            disabled={loading}
            onClick={() => void loadTeacherDashboard()}
          >
            Refresh
          </Button>
        </Stack>

        {error && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading && exams.length === 0 && questionCount === 0 ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {renderStatistics(teacherStatistics)}

            <Card
              elevation={0}
              sx={{
                mt: 4,
                border: "1px solid #e5e7eb",
                borderRadius: 3,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Recent Examinations
                </Typography>

                {exams.length === 0 ? (
                  <Typography color="text.secondary">
                    No examinations have been created yet.
                  </Typography>
                ) : (
                  <Stack spacing={2}>
                    {exams.slice(0, 5).map((exam) => (
                      <Box key={exam.id}>
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          sx={{
                            justifyContent: "space-between",
                            alignItems: {
                              xs: "flex-start",
                              sm: "center",
                            },
                            gap: 1,
                          }}
                        >
                          <Box>
                            <Typography sx={{ fontWeight: 600 }}>
                              {exam.title}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {exam.subjectName} • {exam.durationMinutes} minutes • {exam.totalMarks} marks
                            </Typography>
                          </Box>

                          <Chip
                            label={exam.status}
                            size="small"
                            color={
                              exam.status === "PUBLISHED"
                                ? "success"
                                : exam.status === "CANCELLED"
                                  ? "error"
                                  : "default"
                            }
                          />
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                )}

                <Button
                  sx={{ mt: 3 }}
                  variant="outlined"
                  onClick={() => navigate("/exams")}
                >
                  Manage Examinations
                </Button>
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{
                mt: 3,
                border: "1px solid #e5e7eb",
                borderRadius: 3,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Quick Actions
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{ flexWrap: "wrap" }}
                >
                  <Button
                    variant="contained"
                    onClick={() => navigate("/questions")}
                  >
                    Manage Questions
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => navigate("/exams")}
                  >
                    Create Examination
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => navigate("/results")}
                  >
                    Evaluate Results
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </>
        )}

        <Card
          elevation={0}
          sx={{
            mt: 3,
            border: "1px solid #e5e7eb",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Account Information
            </Typography>

            <Typography sx={{ mt: 2 }}>Name: {fullName}</Typography>
            <Typography sx={{ mt: 1 }}>Username: {user?.username}</Typography>
            <Typography sx={{ mt: 1 }}>Email: {user?.email}</Typography>
            <Typography sx={{ mt: 1 }}>
              Role: {user?.roles?.join(", ")}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  // ==========================================
  // STUDENT DASHBOARD
  // ==========================================

  if (isStudent) {
    return (
      <Box>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            mb: 4,
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: "#172554" }}
            >
              Student Dashboard
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Welcome back, {fullName}. Here's your examination overview.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            startIcon={
              loading ? <CircularProgress size={16} /> : <RefreshIcon />
            }
            disabled={loading}
            onClick={() => void loadStudentDashboard()}
          >
            Refresh
          </Button>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading && assignments.length === 0 ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {renderStatistics(studentStatistics)}

            <Card
              elevation={0}
              sx={{
                mt: 4,
                border: "1px solid #e5e7eb",
                borderRadius: 3,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  My Assigned Examinations
                </Typography>

                {assignments.length === 0 ? (
                  <Alert severity="info">
                    You do not have any assigned examinations yet.
                  </Alert>
                ) : (
                  <Stack spacing={2}>
                    {assignments.map((assignment) => {
                      const availability = getExamAvailability(assignment);
                      const examCanStart = canStartExam(assignment);

                      return (
                        <Card
                          key={assignment.id}
                          variant="outlined"
                          sx={{ borderRadius: 2 }}
                        >
                          <CardContent>
                            <Stack
                              direction={{ xs: "column", sm: "row" }}
                              sx={{
                                justifyContent: "space-between",
                                alignItems: {
                                  xs: "flex-start",
                                  sm: "center",
                                },
                                gap: 2,
                              }}
                            >
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="subtitle1"
                                  sx={{ fontWeight: 700 }}
                                >
                                  {assignment.examTitle}
                                </Typography>

                                {assignment.examDescription && (
                                  <Typography
                                    color="text.secondary"
                                    variant="body2"
                                    sx={{ mt: 0.5 }}
                                  >
                                    {assignment.examDescription}
                                  </Typography>
                                )}

                                <Stack
                                  direction="row"
                                  spacing={2}
                                  useFlexGap
                                  sx={{ mt: 1.5, flexWrap: "wrap" }}
                                >
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Duration: {assignment.durationMinutes} min
                                  </Typography>

                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Total marks: {assignment.totalMarks}
                                  </Typography>
                                </Stack>

                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                  sx={{ mt: 1.5 }}
                                >
                                  Starts: {formatDateTime(assignment.startTime)}
                                </Typography>

                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  Ends: {formatDateTime(assignment.endTime)}
                                </Typography>
                              </Box>

                              <Stack
                                spacing={1}
                                sx={{
                                  alignItems: {
                                    xs: "flex-start",
                                    sm: "flex-end",
                                  },
                                }}
                              >
                                <Chip
                                  label={availability.label}
                                  color={availability.color}
                                  size="small"
                                />

                                <Chip
                                  label={assignment.assignmentStatus}
                                  variant="outlined"
                                  size="small"
                                />

                                <Button
                                  size="small"
                                  variant="contained"
                                  disabled={!examCanStart}
                                  startIcon={<AssignmentIcon />}
                                  onClick={() => openExam(assignment)}
                                >
                                  {assignment.assignmentStatus === "STARTED"
                                    ? "Resume Exam"
                                    : "Start Exam"}
                                </Button>
                              </Stack>
                            </Stack>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </Stack>
                )}
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{
                mt: 3,
                border: "1px solid #e5e7eb",
                borderRadius: 3,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Account Information
                </Typography>

                <Typography sx={{ mt: 2 }}>Name: {fullName}</Typography>
                <Typography sx={{ mt: 1 }}>Username: {user?.username}</Typography>
                <Typography sx={{ mt: 1 }}>Email: {user?.email}</Typography>
                <Typography sx={{ mt: 1 }}>
                  Role: {user?.roles?.join(", ")}
                </Typography>
              </CardContent>
            </Card>
          </>
        )}
      </Box>
    );
  }

  // ==========================================
  // ADMIN DASHBOARD
  // ==========================================

  if (isAdmin) {
    return (
      <Box>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: "#172554" }}
        >
          Dashboard
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
          Welcome back, {fullName}. Here's your ExamGuard overview.
        </Typography>

        {renderStatistics(adminStatistics)}

        <Card
          elevation={0}
          sx={{
            mt: 4,
            border: "1px solid #e5e7eb",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Recent Activity
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 2 }}>
              No examination activity is available yet.
            </Typography>
          </CardContent>
        </Card>

        <Card
          elevation={0}
          sx={{
            mt: 3,
            border: "1px solid #e5e7eb",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Account Information
            </Typography>

            <Typography sx={{ mt: 2 }}>Name: {fullName}</Typography>
            <Typography sx={{ mt: 1 }}>Username: {user?.username}</Typography>
            <Typography sx={{ mt: 1 }}>Email: {user?.email}</Typography>
            <Typography sx={{ mt: 1 }}>
              Role: {user?.roles?.join(", ")}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Alert severity="warning">
      Your account does not have permission to view this dashboard.
    </Alert>
  );
}
