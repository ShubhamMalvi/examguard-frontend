import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import RefreshIcon from "@mui/icons-material/Refresh";

import examService, { type Exam } from "../../services/examService";
import {
  getUsers,
  type User,
} from "../../services/userService";
import proctoringService, {
  type ProctorAssignment,
} from "../../services/proctoringService";

function AdminProctoringPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [assignments, setAssignments] = useState<ProctorAssignment[]>([]);

  const [selectedExam, setSelectedExam] = useState<number | "">("");
  const [selectedProctors, setSelectedProctors] = useState<number[]>([]);

  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const availableProctors = useMemo(
    () =>
      users.filter(
        (user) => user.active && user.roles.includes("PROCTOR")
      ),
    [users]
  );

  const publishedExams = useMemo(
    () =>
      exams.filter(
        (exam) =>
          exam.status === "PUBLISHED" ||
          exam.status === "IN_PROGRESS"
      ),
    [exams]
  );

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [examData, userData] = await Promise.all([
        examService.getAll(),
        getUsers(),
      ]);

      setExams(examData);
      setUsers(userData);
    } catch {
      setError("Unable to load examinations or users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleAssign = async () => {
    if (selectedExam === "") {
      setError("Please select an examination.");
      return;
    }

    if (selectedProctors.length === 0) {
      setError("Please select at least one proctor.");
      return;
    }

    setAssigning(true);
    setError("");
    setSuccess("");

    try {
      const result = await proctoringService.assignProctors(
        selectedExam,
        selectedProctors
      );

      setAssignments(result);
      setSelectedProctors([]);

      setSuccess("Proctors assigned successfully.");
    } catch (err: unknown) {
      const message =
        typeof err === "object" &&
        err !== null &&
        "response" in err
          ? (
              err as {
                response?: {
                  data?: {
                    message?: string;
                    detail?: string;
                  };
                };
              }
            ).response?.data?.message ||
            (
              err as {
                response?: {
                  data?: {
                    detail?: string;
                  };
                };
              }
            ).response?.data?.detail
          : undefined;

      setError(message || "Unable to assign proctors.");
    } finally {
      setAssigning(false);
    }
  };

  const handleExamChange = (examId: number | "") => {
    setSelectedExam(examId);
    setAssignments([]);
    setSelectedProctors([]);
    setSuccess("");
    setError("");
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Page Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mb: 3,
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700 }}
          >
            Proctor Management
          </Typography>

          <Typography color="text.secondary">
            Assign examination supervisors and manage their assignments.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={() => void loadData()}
        >
          Refresh
        </Button>
      </Stack>

      {/* Alerts */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      {/* Summary Cards */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Available Examinations
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {publishedExams.length}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Active Proctors
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {availableProctors.length}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Loaded Assignments
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {assignments.length}
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Assign Proctors */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack
            direction="row"
            spacing={1}
            sx={{ mb: 2, alignItems: "center" }}
          >
            <AssignmentIndIcon color="primary" />

            <Typography
              variant="h6"
              sx={{ fontWeight: 700 }}
            >
              Assign Proctors
            </Typography>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          <Stack spacing={3}>
            {/* Examination Selection */}
            <FormControl fullWidth>
              <InputLabel id="exam-select-label">
                Select Examination
              </InputLabel>

              <Select<number | "">
                labelId="exam-select-label"
                value={selectedExam}
                label="Select Examination"
                onChange={(event) =>
                  handleExamChange(
                    event.target.value === ""
                      ? ""
                      : Number(event.target.value)
                  )
                }
              >
                {publishedExams.map((exam) => (
                  <MenuItem key={exam.id} value={exam.id}>
                    {exam.title} ({exam.status})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Proctor Selection */}
            <FormControl fullWidth>
              <InputLabel id="proctor-select-label">
                Select Proctors
              </InputLabel>

              <Select<number[]>
                labelId="proctor-select-label"
                multiple
                value={selectedProctors}
                onChange={(event) => {
                  const value = event.target.value;

                  setSelectedProctors(
                    typeof value === "string"
                      ? value.split(",").map(Number)
                      : value
                  );
                }}
                input={<OutlinedInput label="Select Proctors" />}
                renderValue={(selected) =>
                  selected
                    .map((id) => {
                      const proctor = availableProctors.find(
                        (user) => user.id === id
                      );

                      return proctor?.username ?? String(id);
                    })
                    .join(", ")
                }
              >
                {availableProctors.map((proctor) => (
                  <MenuItem key={proctor.id} value={proctor.id}>
                    <Checkbox
                      checked={selectedProctors.includes(proctor.id)}
                    />

                    <ListItemText
                      primary={`${proctor.firstName} ${proctor.lastName ?? ""}`}
                      secondary={`${proctor.username} • ${proctor.email}`}
                    />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Validation Messages */}
            {availableProctors.length === 0 && (
              <Alert severity="warning">
                No active proctor accounts found. Create a user with the
                PROCTOR role before assigning an examination.
              </Alert>
            )}

            {publishedExams.length === 0 && (
              <Alert severity="warning">
                No published or in-progress examinations are available.
                Publish an examination first.
              </Alert>
            )}

            {/* Assign Button */}
            <Button
              variant="contained"
              size="large"
              disabled={
                assigning ||
                selectedExam === "" ||
                selectedProctors.length === 0
              }
              onClick={() => void handleAssign()}
            >
              {assigning ? "Assigning..." : "Assign Selected Proctors"}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Assigned Proctors Table */}
      <Card>
        <CardContent>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Assigned Proctors
          </Typography>

          {assignments.length === 0 ? (
            <Alert severity="info">
              Select an examination and assign proctors to see the
              assignment list here.
            </Alert>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Proctor</TableCell>
                    <TableCell>Username</TableCell>
                    <TableCell>Examination</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell>
                        {assignment.proctorName}
                      </TableCell>

                      <TableCell>
                        {assignment.proctorUsername}
                      </TableCell>

                      <TableCell>
                        {assignment.examTitle}
                      </TableCell>

                      <TableCell>
                        <Chip
                          label="Assigned"
                          color="success"
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

export default AdminProctoringPage;