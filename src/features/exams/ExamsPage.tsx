
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";
import PublishIcon from "@mui/icons-material/Publish";
import CancelIcon from "@mui/icons-material/Cancel";
import QuizIcon from "@mui/icons-material/Quiz";
import ScheduleIcon from "@mui/icons-material/Schedule";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";

import { useAuth } from "../../context/AuthContext";

import examService from "../../services/examService";
import type {
  Exam,
  ExamRequest,
  ExamStatus,
} from "../../services/examService";

import { getInstitutions } from "../../services/institutionService";
import subjectService from "../../services/subjectService";
import questionService from "../../services/questionService";
import assignmentService from "../../services/assignmentService";
import type { StudentOption } from "../../services/assignmentService";

interface InstitutionOption {
  id: number;
  name: string;
  active: boolean;
}

interface SubjectOption {
  id: number;
  name: string;
  institutionId: number;
  active: boolean;
}

interface QuestionOption {
  id: number;
  questionText: string;
  questionType: string;
  difficulty: string;
  subjectId: number;
  active: boolean;
}

interface ExamFormState {
  institutionId: string;
  subjectId: string;
  title: string;
  description: string;
  durationMinutes: string;
  startTime: string;
  endTime: string;
  passMarks: string;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  negativeMarking: boolean;
  webcamRequired: boolean;
}

interface SelectedQuestion {
  questionId: number;
  marks: string;
}

const initialForm: ExamFormState = {
  institutionId: "",
  subjectId: "",
  title: "",
  description: "",
  durationMinutes: "60",
  startTime: "",
  endTime: "",
  passMarks: "",
  randomizeQuestions: false,
  randomizeOptions: false,
  negativeMarking: false,
  webcamRequired: false,
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null) {
    const apiError = error as {
      message?: string;
      response?: {
        status?: number;
        data?: {
          message?: string;
          error?: string;
          detail?: string;
        };
      };
    };

    const responseMessage =
      apiError.response?.data?.message ||
      apiError.response?.data?.detail ||
      apiError.response?.data?.error;

    if (responseMessage) {
      return responseMessage;
    }

    if (apiError.response?.status === 409) {
      return "This examination cannot be deleted because it has existing assignments, attempts, or results.";
    }

    if (apiError.response?.status === 403) {
      return "You do not have permission to access this resource (403 Forbidden).";
    }

    if (apiError.response?.status === 401) {
      return "Your session has expired. Please log in again.";
    }

    if (apiError.message) {
      return apiError.message;
    }
  }

  return "An unexpected error occurred.";
};

const formatDateTimeForInput = (
  value: string | null | undefined,
) => {
  if (!value) return "";
  return value.replace(" ", "T").slice(0, 16);
};

const formatDateTimeForApi = (value: string) => {
  if (!value) return "";
  return value.length === 16 ? `${value}:00` : value;
};

const formatDateTime = (
  value: string | null | undefined,
) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value.replace("T", " ");
  }

  return date.toLocaleString();
};

const getStatusColor = (
  status: ExamStatus,
): "default" | "primary" | "success" | "warning" | "error" => {
  switch (status) {
    case "PUBLISHED":
      return "success";
    case "SCHEDULED":
      return "primary";
    case "IN_PROGRESS":
      return "warning";
    case "COMPLETED":
      return "default";
    case "CANCELLED":
      return "error";
    default:
      return "default";
  }
};

const ExamsPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes("ADMIN") ?? false;

  const [exams, setExams] = useState<Exam[]>([]);
  const [institutions, setInstitutions] = useState<InstitutionOption[]>([]);
  const [subjects, setSubjects] = useState<SubjectOption[]>([]);
  const [questions, setQuestions] = useState<QuestionOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);

  const [form, setForm] = useState<ExamFormState>(initialForm);
  const [selectedQuestions, setSelectedQuestions] = useState<
    SelectedQuestion[]
  >([]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Delete examination dialog state.
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingExam, setDeletingExam] = useState<Exam | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Student assignment dialog state.
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [assigningExam, setAssigningExam] = useState<Exam | null>(null);
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [assigning, setAssigning] = useState(false);

  // Load each API independently.
  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      examService.getAll(),
      getInstitutions(),
      subjectService.getAll(),
      questionService.getAll(),
    ]);

    const errors: string[] = [];

    const [examsResult, institutionsResult, subjectsResult, questionsResult] =
      results;

    if (examsResult.status === "fulfilled") {
      setExams(examsResult.value);
    } else {
      errors.push(
        `Examinations API: ${getErrorMessage(examsResult.reason)}`,
      );
    }

    if (institutionsResult.status === "fulfilled") {
      setInstitutions(
        institutionsResult.value as InstitutionOption[],
      );
    } else {
      errors.push(
        `Institutions API: ${getErrorMessage(institutionsResult.reason)}`,
      );
    }

    if (subjectsResult.status === "fulfilled") {
      setSubjects(subjectsResult.value as SubjectOption[]);
    } else {
      errors.push(
        `Subjects API: ${getErrorMessage(subjectsResult.reason)}`,
      );
    }

    if (questionsResult.status === "fulfilled") {
      setQuestions(questionsResult.value as QuestionOption[]);
    } else {
      errors.push(
        `Question Bank API: ${getErrorMessage(questionsResult.reason)}`,
      );
    }

    if (errors.length > 0) {
      setError(errors.join(" | "));
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const activeInstitutions = useMemo(
    () => institutions.filter((item) => item.active !== false),
    [institutions],
  );

  const availableSubjects = useMemo(
    () =>
      subjects.filter(
        (item) =>
          item.active !== false &&
          Number(item.institutionId) === Number(form.institutionId),
      ),
    [subjects, form.institutionId],
  );

  const availableQuestions = useMemo(
    () =>
      questions.filter(
        (item) =>
          item.active !== false &&
          Number(item.subjectId) === Number(form.subjectId),
      ),
    [questions, form.subjectId],
  );

  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      const matchesSearch =
        exam.title.toLowerCase().includes(search.toLowerCase()) ||
        exam.subjectName.toLowerCase().includes(search.toLowerCase()) ||
        exam.institutionName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || exam.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [exams, search, statusFilter]);

  const paginatedExams = filteredExams.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const totalExams = exams.length;

  const publishedExams = exams.filter(
    (exam) => exam.status === "PUBLISHED",
  ).length;

  const draftExams = exams.filter(
    (exam) => exam.status === "DRAFT",
  ).length;

  const completedExams = exams.filter(
    (exam) => exam.status === "COMPLETED",
  ).length;

  const updateForm = <K extends keyof ExamFormState>(
    key: K,
    value: ExamFormState[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const resetDialog = () => {
    setEditingExam(null);
    setForm(initialForm);
    setSelectedQuestions([]);
    setError("");
  };

  const openCreateDialog = () => {
    resetDialog();
    setDialogOpen(true);
  };

  const openEditDialog = (exam: Exam) => {
    if (exam.status !== "DRAFT") {
      setError("Only draft examinations can be edited.");
      return;
    }

    setEditingExam(exam);

    setForm({
      institutionId: String(exam.institutionId),
      subjectId: String(exam.subjectId),
      title: exam.title,
      description: exam.description ?? "",
      durationMinutes: String(exam.durationMinutes),
      startTime: formatDateTimeForInput(exam.startTime),
      endTime: formatDateTimeForInput(exam.endTime),
      passMarks:
        exam.passMarks === null ? "" : String(exam.passMarks),
      randomizeQuestions: exam.randomizeQuestions,
      randomizeOptions: exam.randomizeOptions,
      negativeMarking: exam.negativeMarking,
      webcamRequired: exam.webcamRequired ?? false,
    });

    setSelectedQuestions(
      exam.questions.map((question) => ({
        questionId: question.questionId,
        marks: String(question.marks),
      })),
    );

    setError("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (saving) return;

    setDialogOpen(false);
    resetDialog();
  };

  const toggleQuestion = (questionId: number) => {
    setSelectedQuestions((previous) => {
      const exists = previous.some(
        (item) => item.questionId === questionId,
      );

      if (exists) {
        return previous.filter(
          (item) => item.questionId !== questionId,
        );
      }

      return [
        ...previous,
        {
          questionId,
          marks: "1",
        },
      ];
    });
  };

  const updateQuestionMarks = (
    questionId: number,
    marks: string,
  ) => {
    setSelectedQuestions((previous) =>
      previous.map((item) =>
        item.questionId === questionId
          ? { ...item, marks }
          : item,
      ),
    );
  };

  const totalMarks = selectedQuestions.reduce(
    (total, item) => total + (Number(item.marks) || 0),
    0,
  );

  const validateForm = (): string | null => {
    if (!form.institutionId) {
      return "Please select an institution.";
    }

    if (!form.subjectId) {
      return "Please select a subject.";
    }

    if (!form.title.trim()) {
      return "Please enter an examination title.";
    }

    if (!form.durationMinutes || Number(form.durationMinutes) < 1) {
      return "Duration must be at least one minute.";
    }

    if (!form.startTime || !form.endTime) {
      return "Please select the examination start and end times.";
    }

    if (new Date(form.endTime) <= new Date(form.startTime)) {
      return "Examination end time must be after the start time.";
    }

    if (selectedQuestions.length === 0) {
      return "Please select at least one question.";
    }

    if (
      selectedQuestions.some(
        (item) => !item.marks || Number(item.marks) <= 0,
      )
    ) {
      return "Every selected question must have marks greater than zero.";
    }

    if (
      form.passMarks.trim() !== "" &&
      Number(form.passMarks) < 0
    ) {
      return "Pass marks cannot be negative.";
    }

    if (
      form.passMarks.trim() !== "" &&
      Number(form.passMarks) > totalMarks
    ) {
      return "Pass marks cannot exceed the total question marks.";
    }

    return null;
  };

  const handleSave = async () => {
    const validationMessage = validateForm();

    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    const request: ExamRequest = {
      institutionId: Number(form.institutionId),
      subjectId: Number(form.subjectId),
      title: form.title.trim(),
      description: form.description.trim(),
      durationMinutes: Number(form.durationMinutes),
      totalMarks,
      startTime: formatDateTimeForApi(form.startTime),
      endTime: formatDateTimeForApi(form.endTime),
      passMarks:
        form.passMarks.trim() === ""
          ? null
          : Number(form.passMarks),
      randomizeQuestions: form.randomizeQuestions,
      randomizeOptions: form.randomizeOptions,
      negativeMarking: form.negativeMarking,
      webcamRequired: form.webcamRequired,
      questions: selectedQuestions.map((item) => ({
        questionId: item.questionId,
        marks: Number(item.marks),
      })),
    };

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingExam) {
        await examService.update(editingExam.id, request);
        setSuccess("Examination updated successfully.");
      } else {
        await examService.create(request);
        setSuccess("Examination created successfully.");
      }

      setDialogOpen(false);
      resetDialog();
      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async (exam: Exam) => {
    const confirmed = window.confirm(
      `Are you sure you want to publish "${exam.title}"?`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await examService.publish(exam.id);
      setSuccess("Examination published successfully.");
      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    }
  };

  const handleCancel = async (exam: Exam) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel "${exam.title}"?`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await examService.cancel(exam.id);
      setSuccess("Examination cancelled successfully.");
      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    }
  };

  // Open the Admin-only delete confirmation dialog.
  const openDeleteDialog = (exam: Exam) => {
    if (!isAdmin) {
      setError("Only administrators can delete examinations.");
      return;
    }

    setDeletingExam(exam);
    setDeleteDialogOpen(true);
    setError("");
    setSuccess("");
  };

  const closeDeleteDialog = () => {
    if (deleting) return;

    setDeleteDialogOpen(false);
    setDeletingExam(null);
  };

  // Delete the examination after explicit confirmation.
  const handleDeleteExam = async () => {
    if (!isAdmin || !deletingExam) return;

    setDeleting(true);
    setError("");
    setSuccess("");

    try {
      await examService.delete(deletingExam.id);

      const deletedTitle = deletingExam.title;

      setDeleteDialogOpen(false);
      setDeletingExam(null);

      setSuccess(`Examination "${deletedTitle}" deleted successfully.`);

      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const openAssignDialog = async (exam: Exam) => {
    setAssigningExam(exam);
    setSelectedStudentIds([]);
    setStudents([]);
    setAssignDialogOpen(true);
    setLoadingStudents(true);
    setError("");

    try {
      const data = await assignmentService.getStudents();
      setStudents(data);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setLoadingStudents(false);
    }
  };

  const closeAssignDialog = () => {
    if (assigning) return;

    setAssignDialogOpen(false);
    setAssigningExam(null);
    setSelectedStudentIds([]);
  };

  const toggleStudent = (studentId: number) => {
    setSelectedStudentIds((previous) =>
      previous.includes(studentId)
        ? previous.filter((id) => id !== studentId)
        : [...previous, studentId],
    );
  };

  const handleAssignStudents = async () => {
    if (!assigningExam || selectedStudentIds.length === 0) {
      return;
    }

    setAssigning(true);
    setError("");
    setSuccess("");

    try {
      const result = await assignmentService.assignStudents(
        assigningExam.id,
        selectedStudentIds,
      );

      setSuccess(
        result.message ||
          `Successfully assigned ${result.assignedCount} student(s).`,
      );

      setAssignDialogOpen(false);
      setAssigningExam(null);
      setSelectedStudentIds([]);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setAssigning(false);
    }
  };

  const statCards = [
    {
      title: "Total Examinations",
      value: totalExams,
      icon: <AssignmentIcon />,
      color: "#1976d2",
    },
    {
      title: "Published",
      value: publishedExams,
      icon: <CheckCircleIcon />,
      color: "#2e7d32",
    },
    {
      title: "Drafts",
      value: draftExams,
      icon: <QuizIcon />,
      color: "#ed6c02",
    },
    {
      title: "Completed",
      value: completedExams,
      icon: <ScheduleIcon />,
      color: "#7b1fa2",
    },
  ];

  if (loading && exams.length === 0) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Examinations
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Create, manage and publish examinations.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Refresh">
            <IconButton
              onClick={() => void loadData()}
              disabled={loading}
              color="primary"
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreateDialog}
          >
            Create Examination
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccess("")}
        >
          {success}
        </Alert>
      )}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {statCards.map((stat) => (
          <Grid key={stat.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                      bgcolor: `${stat.color}15`,
                    }}
                  >
                    {stat.icon}
                  </Box>

                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      {stat.title}
                    </Typography>

                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search examinations..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: <SearchIcon sx={{ mr: 1 }} />,
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Status</InputLabel>

            <Select
              value={statusFilter}
              label="Status"
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(0);
              }}
            >
              <MenuItem value="ALL">All statuses</MenuItem>
              <MenuItem value="DRAFT">Draft</MenuItem>
              <MenuItem value="SCHEDULED">Scheduled</MenuItem>
              <MenuItem value="PUBLISHED">Published</MenuItem>
              <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
              <MenuItem value="COMPLETED">Completed</MenuItem>
              <MenuItem value="CANCELLED">Cancelled</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Divider />

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Examination</TableCell>
                <TableCell>Institution</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell align="center">Questions</TableCell>
                <TableCell align="center">Duration</TableCell>
                <TableCell align="center">Total Marks</TableCell>
                <TableCell>Start Time</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedExams.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    <Typography color="text.secondary" sx={{ py: 4 }}>
                      No examinations found.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedExams.map((exam) => (
                  <TableRow key={exam.id} hover>
                    <TableCell>
                      <Typography sx={{ fontWeight: 600 }}>
                        {exam.title}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        ID: {exam.id}
                      </Typography>
                    </TableCell>

                    <TableCell>{exam.institutionName}</TableCell>
                    <TableCell>{exam.subjectName}</TableCell>

                    <TableCell align="center">
                      {exam.questions?.length ?? 0}
                    </TableCell>

                    <TableCell align="center">
                      {exam.durationMinutes} min
                    </TableCell>

                    <TableCell align="center">
                      {exam.totalMarks}
                    </TableCell>

                    <TableCell>
                      {formatDateTime(exam.startTime)}
                    </TableCell>

                    <TableCell>
                      <Stack spacing={0.5} sx={{ alignItems: "flex-start" }}>
                        <Chip
                          label={exam.status.replace("_", " ")}
                          color={getStatusColor(exam.status)}
                          size="small"
                        />

                        {exam.webcamRequired && (
                          <Chip
                            icon={<CheckCircleIcon />}
                            label="Webcam required"
                            color="info"
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Stack>
                    </TableCell>

                    <TableCell align="center">
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ justifyContent: "center" }}
                      >
                        {exam.status === "PUBLISHED" && (
                          <Tooltip title="Assign Students">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => void openAssignDialog(exam)}
                            >
                              <AssignmentIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {exam.status === "DRAFT" && (
                          <>
                            <Tooltip title="Edit">
                              <IconButton
                                size="small"
                                color="primary"
                                onClick={() => openEditDialog(exam)}
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Publish">
                              <IconButton
                                size="small"
                                color="success"
                                onClick={() => void handlePublish(exam)}
                              >
                                <PublishIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}

                        {[
                          "DRAFT",
                          "SCHEDULED",
                          "PUBLISHED",
                        ].includes(exam.status) && (
                          <Tooltip title="Cancel">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => void handleCancel(exam)}
                            >
                              <CancelIcon />
                            </IconButton>
                          </Tooltip>
                        )}

                        {isAdmin && (
                          <Tooltip title="Delete Examination">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => openDeleteDialog(exam)}
                              aria-label={`Delete ${exam.title}`}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredExams.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Paper>

      {/* Admin delete confirmation dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Delete Examination</DialogTitle>

        <DialogContent dividers>
          {deletingExam && (
            <Stack spacing={2}>
              <Alert severity="warning">
                You are about to permanently delete this examination.
                This action cannot be undone.
              </Alert>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Examination
                </Typography>
                <Typography sx={{ fontWeight: 700 }}>
                  {deletingExam.title}
                </Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Examination ID
                </Typography>
                <Typography>{deletingExam.id}</Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Institution
                </Typography>
                <Typography>{deletingExam.institutionName}</Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Current status
                </Typography>
                <Chip
                  size="small"
                  label={deletingExam.status.replace("_", " ")}
                  color={getStatusColor(deletingExam.status)}
                />
              </Box>

              <Typography variant="body2" color="text.secondary">
                Examinations with existing assignments, attempts, or results
                should be protected by the backend and cannot be deleted.
                Their history must be preserved.
              </Typography>
            </Stack>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeDeleteDialog} disabled={deleting}>
            Keep Examination
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => void handleDeleteExam()}
            disabled={deleting || !deletingExam || !isAdmin}
            startIcon={
              deleting ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <DeleteIcon />
              )
            }
          >
            {deleting ? "Deleting..." : "Confirm Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Assign students dialog */}
      <Dialog
        open={assignDialogOpen}
        onClose={closeAssignDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Assign Students
          {assigningExam && (
            <Typography variant="body2" color="text.secondary">
              {assigningExam.title} (ID: {assigningExam.id})
            </Typography>
          )}
        </DialogTitle>

        <DialogContent dividers>
          {loadingStudents ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
              <CircularProgress />
            </Box>
          ) : students.length === 0 ? (
            <Alert severity="warning">
              No active students found, or the student list could not be loaded.
              Check the error message above and the browser Network response.
            </Alert>
          ) : (
            <>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Select the students who should receive this examination.
              </Typography>

              {students.map((student) => (
                <Box
                  key={student.id}
                  sx={{
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1,
                    mb: 1,
                    p: 1,
                  }}
                >
                  <FormControlLabel
                    sx={{ width: "100%", m: 0 }}
                    control={
                      <Checkbox
                        checked={selectedStudentIds.includes(student.id)}
                        onChange={() => toggleStudent(student.id)}
                      />
                    }
                    label={
                      <Box>
                        <Typography sx={{ fontWeight: 600 }}>
                          {student.firstName} {student.lastName}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          @{student.username} · {student.email}
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              ))}
            </>
          )}

          <Typography variant="body2" sx={{ mt: 2 }}>
            Selected students: {selectedStudentIds.length}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeAssignDialog} disabled={assigning}>
            Close
          </Button>

          <Button
            variant="contained"
            onClick={() => void handleAssignStudents()}
            disabled={
              assigning ||
              loadingStudents ||
              selectedStudentIds.length === 0
            }
            startIcon={
              assigning ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <AssignmentIcon />
              )
            }
          >
            {assigning ? "Assigning..." : "Assign"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create / Edit examination dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {editingExam ? "Edit Examination" : "Create Examination"}
            </Typography>

            <IconButton onClick={closeDialog} disabled={saving}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent dividers>
          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              onClose={() => setError("")}
            >
              {error}
            </Alert>
          )}

          <Stack spacing={3} sx={{ mt: 1 }}>
            <Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Basic Information
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel>Institution</InputLabel>

                    <Select
                      value={form.institutionId}
                      label="Institution"
                      disabled={Boolean(editingExam)}
                      onChange={(event) => {
                        updateForm("institutionId", event.target.value);
                        updateForm("subjectId", "");
                        setSelectedQuestions([]);
                      }}
                    >
                      {activeInstitutions.map((institution) => (
                        <MenuItem
                          key={institution.id}
                          value={String(institution.id)}
                        >
                          {institution.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel>Subject</InputLabel>

                    <Select
                      value={form.subjectId}
                      label="Subject"
                      disabled={!form.institutionId || Boolean(editingExam)}
                      onChange={(event) => {
                        updateForm("subjectId", event.target.value);
                        setSelectedQuestions([]);
                      }}
                    >
                      {availableSubjects.map((subject) => (
                        <MenuItem
                          key={subject.id}
                          value={String(subject.id)}
                        >
                          {subject.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    label="Examination Title"
                    value={form.title}
                    onChange={(event) =>
                      updateForm("title", event.target.value)
                    }
                    required
                  />
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Description"
                    value={form.description}
                    onChange={(event) =>
                      updateForm("description", event.target.value)
                    }
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            <Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Examination Schedule
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Duration (minutes)"
                    value={form.durationMinutes}
                    onChange={(event) =>
                      updateForm("durationMinutes", event.target.value)
                    }
                    slotProps={{
                      htmlInput: { min: 1 },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    type="datetime-local"
                    label="Start Time"
                    value={form.startTime}
                    onChange={(event) =>
                      updateForm("startTime", event.target.value)
                    }
                    slotProps={{
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    type="datetime-local"
                    label="End Time"
                    value={form.endTime}
                    onChange={(event) =>
                      updateForm("endTime", event.target.value)
                    }
                    slotProps={{
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Pass Marks"
                    value={form.passMarks}
                    onChange={(event) =>
                      updateForm("passMarks", event.target.value)
                    }
                    slotProps={{
                      htmlInput: { min: 0, step: 0.01 },
                    }}
                    helperText="Optional"
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            <Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, mb: 1 }}
              >
                Examination Settings
              </Typography>

              <Stack spacing={1}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={form.randomizeQuestions}
                      onChange={(event) =>
                        updateForm(
                          "randomizeQuestions",
                          event.target.checked,
                        )
                      }
                    />
                  }
                  label="Randomize questions"
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={form.randomizeOptions}
                      onChange={(event) =>
                        updateForm(
                          "randomizeOptions",
                          event.target.checked,
                        )
                      }
                    />
                  }
                  label="Randomize answer options"
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={form.negativeMarking}
                      onChange={(event) =>
                        updateForm(
                          "negativeMarking",
                          event.target.checked,
                        )
                      }
                    />
                  }
                  label="Enable negative marking"
                />

                <Divider sx={{ my: 1 }} />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={form.webcamRequired}
                      onChange={(event) =>
                        updateForm(
                          "webcamRequired",
                          event.target.checked,
                        )
                      }
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 600 }}>
                      Require webcam monitoring
                    </Typography>
                  }
                />

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 4 }}
                >
                  Students must grant camera permission before starting this
                  examination. Camera access is used for local proctoring
                  checks; this setting does not itself enable video recording
                  or streaming.
                </Typography>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { sm: "center" },
                  mb: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 700 }}
                  >
                    Select Questions
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Choose questions from the selected subject and assign marks.
                  </Typography>
                </Box>

                <Chip
                  color="primary"
                  label={`${selectedQuestions.length} selected`}
                />
              </Stack>

              {!form.subjectId ? (
                <Alert severity="info">
                  Select an institution and subject first.
                </Alert>
              ) : availableQuestions.length === 0 ? (
                <Alert severity="warning">
                  No active questions are available for this subject.
                </Alert>
              ) : (
                <Paper variant="outlined">
                  {availableQuestions.map((question) => {
                    const selected = selectedQuestions.find(
                      (item) => item.questionId === question.id,
                    );

                    return (
                      <Box key={question.id}>
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          spacing={2}
                          sx={{
                            p: 2,
                            alignItems: { sm: "center" },
                          }}
                        >
                          <Checkbox
                            checked={Boolean(selected)}
                            onChange={() => toggleQuestion(question.id)}
                          />

                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontWeight: 600 }}>
                              {question.questionText}
                            </Typography>

                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ mt: 0.5 }}
                            >
                              <Chip
                                size="small"
                                label={question.questionType}
                              />

                              <Chip
                                size="small"
                                variant="outlined"
                                label={question.difficulty}
                              />
                            </Stack>
                          </Box>

                          {selected && (
                            <TextField
                              type="number"
                              size="small"
                              label="Marks"
                              value={selected.marks}
                              onChange={(event) =>
                                updateQuestionMarks(
                                  question.id,
                                  event.target.value,
                                )
                              }
                              sx={{ width: 120 }}
                              slotProps={{
                                htmlInput: {
                                  min: 0.01,
                                  step: 0.01,
                                },
                              }}
                            />
                          )}
                        </Stack>

                        <Divider />
                      </Box>
                    );
                  })}
                </Paper>
              )}

              <Paper
                variant="outlined"
                sx={{
                  mt: 2,
                  p: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ fontWeight: 600 }}>
                  Total Examination Marks
                </Typography>

                <Typography
                  variant="h5"
                  color="primary"
                  sx={{ fontWeight: 700 }}
                >
                  {totalMarks.toFixed(2)}
                </Typography>
              </Paper>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeDialog} disabled={saving}>
            Close
          </Button>

          <Button
            variant="contained"
            onClick={() => void handleSave()}
            disabled={saving}
            startIcon={
              saving ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <CheckCircleIcon />
              )
            }
          >
            {saving
              ? "Saving..."
              : editingExam
                ? "Update Examination"
                : "Create Examination"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ExamsPage;
