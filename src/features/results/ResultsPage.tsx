
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Paper,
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

import {
  Assessment,
  CheckCircle,
  Close,
  Delete,
  EditNote,
  FactCheck,
  Publish,
  Refresh,
  Search,
  Visibility,
} from "@mui/icons-material";

import { useAuth } from "../../context/AuthContext";

import {
  getManageableResults,
  getMyResults,
  getResult,
  evaluateAttempt,
  getManualAnswers,
  reviewManualAnswer,
  publishResult,
  deleteResult,
  type ExamResult,
  type ManualAnswer,
  type ManualEvaluationRequest,
  type ResultStatus,
} from "../../services/resultService";

type UserRole = "ADMIN" | "TEACHER" | "STUDENT" | "PROCTOR";

const formatDate = (value: string | null | undefined): string => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString();
};

const formatMarks = (
  value: number | string | null | undefined,
): string => {
  if (value === null || value === undefined) return "0";

  const numberValue = Number(value);

  return Number.isNaN(numberValue) ? "0" : numberValue.toFixed(2);
};

const getStatusColor = (
  status: ResultStatus,
): "warning" | "success" | "default" => {
  switch (status) {
    case "PENDING":
      return "warning";

    case "EVALUATED":
    case "PUBLISHED":
      return "success";

    default:
      return "default";
  }
};

const ResultsPage = () => {
  const { user } = useAuth();

  const roles = (user?.roles ?? []) as UserRole[];

  const isStudent = roles.includes("STUDENT");
  const isAdmin = roles.includes("ADMIN");
  const isTeacher = roles.includes("TEACHER");
  const canManage = isAdmin || isTeacher;

  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedResult, setSelectedResult] =
    useState<ExamResult | null>(null);

  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);

  const [manualAnswers, setManualAnswers] = useState<ManualAnswer[]>([]);
  const [manualDialogOpen, setManualDialogOpen] = useState(false);
  const [manualLoading, setManualLoading] = useState(false);

  const [savingAnswerId, setSavingAnswerId] = useState<number | null>(null);

  const [reviewMarks, setReviewMarks] = useState<Record<number, string>>({});
  const [reviewFeedback, setReviewFeedback] = useState<
    Record<number, string>
  >({});

  const [actionLoading, setActionLoading] = useState<number | null>(null);

  // Delete result state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [resultToDelete, setResultToDelete] =
    useState<ExamResult | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadResults = useCallback(
    async (showRefresh = false) => {
      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = isStudent
          ? await getMyResults()
          : await getManageableResults();

        setResults(response);
      } catch (err: unknown) {
        console.error("Failed to load results:", err);
        setError("Unable to load results. Please try again.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [isStudent],
  );

  useEffect(() => {
    void loadResults();
  }, [loadResults]);

  const filteredResults = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    return results.filter((result) => {
      const matchesSearch =
        !search ||
        result.examTitle.toLowerCase().includes(search) ||
        result.studentName.toLowerCase().includes(search) ||
        result.studentUsername.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "ALL" || result.resultStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [results, searchText, statusFilter]);

  const paginatedResults = useMemo(() => {
    const start = page * rowsPerPage;

    return filteredResults.slice(start, start + rowsPerPage);
  }, [filteredResults, page, rowsPerPage]);

  const statistics = useMemo(() => {
    const total = results.length;

    const pending = results.filter(
      (result) => result.resultStatus === "PENDING",
    ).length;

    const evaluated = results.filter(
      (result) => result.resultStatus === "EVALUATED",
    ).length;

    const published = results.filter(
      (result) => result.resultStatus === "PUBLISHED",
    ).length;

    const average =
      total > 0
        ? results.reduce(
            (sum, result) => sum + Number(result.percentage || 0),
            0,
          ) / total
        : 0;

    return {
      total,
      pending,
      evaluated,
      published,
      average,
    };
  }, [results]);

  const handleOpenDetails = async (result: ExamResult) => {
    try {
      setDetailDialogOpen(true);
      setDetailLoading(true);
      setError("");

      const response = await getResult(result.id);

      setSelectedResult(response);
    } catch (err: unknown) {
      console.error("Failed to load result details:", err);
      setError("Unable to load result details.");
      setDetailDialogOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setDetailDialogOpen(false);
    setSelectedResult(null);
  };

  const handleEvaluate = async (result: ExamResult) => {
    try {
      setActionLoading(result.id);
      setError("");
      setSuccess("");

      await evaluateAttempt(result.attemptId);

      setSuccess(
        `Evaluation completed for "${result.examTitle}".`,
      );

      await loadResults(true);
    } catch (err: unknown) {
      console.error("Evaluation failed:", err);
      setError("Unable to evaluate this examination.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleOpenManualReview = async (result: ExamResult) => {
    try {
      setSelectedResult(result);
      setManualDialogOpen(true);
      setManualLoading(true);
      setError("");

      const response = await getManualAnswers(result.attemptId);

      setManualAnswers(response);

      const marks: Record<number, string> = {};
      const feedback: Record<number, string> = {};

      response.forEach((answer) => {
        marks[answer.studentAnswerId] =
          answer.marksAwarded !== null &&
          answer.marksAwarded !== undefined
            ? String(answer.marksAwarded)
            : "";

        feedback[answer.studentAnswerId] = answer.feedback ?? "";
      });

      setReviewMarks(marks);
      setReviewFeedback(feedback);
    } catch (err: unknown) {
      console.error("Failed to load manual answers:", err);
      setError("Unable to load answers for manual evaluation.");
      setManualDialogOpen(false);
    } finally {
      setManualLoading(false);
    }
  };

  const handleCloseManualReview = () => {
    setManualDialogOpen(false);
    setManualAnswers([]);
    setSelectedResult(null);
    setReviewMarks({});
    setReviewFeedback({});
  };

  const handleSaveReview = async (answer: ManualAnswer) => {
    if (!selectedResult) return;

    const marksValue = Number(reviewMarks[answer.studentAnswerId]);

    if (
      reviewMarks[answer.studentAnswerId] === "" ||
      Number.isNaN(marksValue) ||
      marksValue < 0 ||
      marksValue > Number(answer.maximumMarks)
    ) {
      setError(
        `Enter marks between 0 and ${answer.maximumMarks}.`,
      );
      return;
    }

    const payload: ManualEvaluationRequest = {
      studentAnswerId: answer.studentAnswerId,
      marksAwarded: marksValue,
      feedback: reviewFeedback[answer.studentAnswerId] ?? "",
    };

    try {
      setSavingAnswerId(answer.studentAnswerId);
      setError("");
      setSuccess("");

      await reviewManualAnswer(selectedResult.attemptId, payload);

      const updatedAnswers = await getManualAnswers(
        selectedResult.attemptId,
      );

      setManualAnswers(updatedAnswers);

      setSuccess("Answer evaluation saved successfully.");

      await loadResults(true);
    } catch (err: unknown) {
      console.error("Failed to save answer review:", err);
      setError("Unable to save the answer evaluation.");
    } finally {
      setSavingAnswerId(null);
    }
  };

  const handlePublish = async (result: ExamResult) => {
    try {
      setActionLoading(result.id);
      setError("");
      setSuccess("");

      await publishResult(result.id);

      setSuccess(
        `Result for "${result.examTitle}" published successfully.`,
      );

      await loadResults(true);

      if (selectedResult?.id === result.id) {
        setSelectedResult({
          ...selectedResult,
          resultStatus: "PUBLISHED",
          publishedAt: new Date().toISOString(),
        });
      }
    } catch (err: unknown) {
      console.error("Failed to publish result:", err);
      setError("Unable to publish this result.");
    } finally {
      setActionLoading(null);
    }
  };

  // Open delete confirmation dialog
  const handleOpenDeleteDialog = (result: ExamResult) => {
    if (!isAdmin) return;

    setResultToDelete(result);
    setDeleteDialogOpen(true);
    setError("");
    setSuccess("");
  };

  // Close delete confirmation dialog
  const handleCloseDeleteDialog = () => {
    if (deleting) return;

    setDeleteDialogOpen(false);
    setResultToDelete(null);
  };

  // Confirm and delete result
  const handleConfirmDelete = async () => {
    if (!resultToDelete || !isAdmin) return;

    try {
      setDeleting(true);
      setError("");
      setSuccess("");

      await deleteResult(resultToDelete.id);

      setResults((previous) =>
        previous.filter((result) => result.id !== resultToDelete.id),
      );

      if (selectedResult?.id === resultToDelete.id) {
        setSelectedResult(null);
        setDetailDialogOpen(false);
        setManualDialogOpen(false);
        setManualAnswers([]);
      }

      setSuccess(
        `Result #${resultToDelete.id} for "${resultToDelete.examTitle}" was deleted.`,
      );

      setDeleteDialogOpen(false);
      setResultToDelete(null);
    } catch (err: unknown) {
      console.error("Failed to delete result:", err);
      setError("Unable to delete this result. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const renderActions = (result: ExamResult) => {
    if (!canManage) return null;

    const busy = actionLoading === result.id;

    return (
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Tooltip title="View result">
          <IconButton
            size="small"
            color="primary"
            onClick={() => void handleOpenDetails(result)}
          >
            <Visibility fontSize="small" />
          </IconButton>
        </Tooltip>

        {result.resultStatus === "PENDING" && (
          <Tooltip title="Evaluate objective answers">
            <span>
              <IconButton
                size="small"
                color="info"
                disabled={busy}
                onClick={() => void handleEvaluate(result)}
              >
                {busy ? (
                  <CircularProgress size={18} />
                ) : (
                  <FactCheck fontSize="small" />
                )}
              </IconButton>
            </span>
          </Tooltip>
        )}

        {result.resultStatus !== "PUBLISHED" && (
          <Tooltip title="Review descriptive answers">
            <IconButton
              size="small"
              color="secondary"
              onClick={() => void handleOpenManualReview(result)}
            >
              <EditNote fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        {result.resultStatus === "EVALUATED" && (
          <Tooltip title="Publish result">
            <span>
              <IconButton
                size="small"
                color="success"
                disabled={busy}
                onClick={() => void handlePublish(result)}
              >
                {busy ? (
                  <CircularProgress size={18} />
                ) : (
                  <Publish fontSize="small" />
                )}
              </IconButton>
            </span>
          </Tooltip>
        )}

        {isAdmin && (
          <Tooltip title="Delete result">
            <span>
              <IconButton
                size="small"
                color="error"
                disabled={busy || deleting}
                onClick={() => handleOpenDeleteDialog(result)}
              >
                <Delete fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        )}
      </Stack>
    );
  };

  if (!canManage && !isStudent) {
    return (
      <Alert severity="warning">
        You do not have permission to access examination results.
      </Alert>
    );
  }

  return (
    <Box>
      {/* Page Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 3,
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Examination Results
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {isStudent
              ? "View your published examination results."
              : "Evaluate, review and publish examination results."}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={
            refreshing ? (
              <CircularProgress size={16} />
            ) : (
              <Refresh />
            )
          }
          disabled={refreshing || loading}
          onClick={() => void loadResults(true)}
        >
          Refresh
        </Button>
      </Stack>

      {/* Alerts */}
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

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Total Results
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {statistics.total}
                  </Typography>
                </Box>
                <Assessment color="primary" sx={{ fontSize: 36 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {canManage && (
          <>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography color="text.secondary" variant="body2">
                        Pending
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {statistics.pending}
                      </Typography>
                    </Box>
                    <FactCheck color="warning" sx={{ fontSize: 36 }} />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography color="text.secondary" variant="body2">
                        Evaluated
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {statistics.evaluated}
                      </Typography>
                    </Box>
                    <CheckCircle color="success" sx={{ fontSize: 36 }} />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </>
        )}

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    {isStudent ? "Published Results" : "Published"}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {statistics.published}
                  </Typography>
                </Box>
                <Publish color="success" sx={{ fontSize: 36 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Student Average */}
      {isStudent && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Average Percentage
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {statistics.average.toFixed(2)}%
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Search and Filter */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search exam or student..."
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <Search sx={{ mr: 1, color: "action.active" }} />
                ),
              },
            }}
          />

          {canManage && (
            <TextField
              select
              size="small"
              label="Result Status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="ALL">All Statuses</MenuItem>
              <MenuItem value="PENDING">Pending</MenuItem>
              <MenuItem value="EVALUATED">Evaluated</MenuItem>
              <MenuItem value="PUBLISHED">Published</MenuItem>
            </TextField>
          )}
        </Stack>
      </Paper>

      {/* Results Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Examination</TableCell>

              {canManage && <TableCell>Student</TableCell>}

              <TableCell align="right">Marks</TableCell>
              <TableCell align="right">Percentage</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Evaluated At</TableCell>

              {canManage && (
                <TableCell align="center">Actions</TableCell>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={canManage ? 7 : 6}
                  align="center"
                  sx={{ py: 6 }}
                >
                  <CircularProgress />
                  <Typography sx={{ mt: 1 }} color="text.secondary">
                    Loading results...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : paginatedResults.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={canManage ? 7 : 6}
                  align="center"
                  sx={{ py: 5 }}
                >
                  <Typography color="text.secondary">
                    No examination results found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedResults.map((result) => (
                <TableRow hover key={result.id}>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>
                      {result.examTitle}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Result ID: {result.id}
                    </Typography>
                  </TableCell>

                  {canManage && (
                    <TableCell>
                      <Typography>{result.studentName}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {result.studentUsername}
                      </Typography>
                    </TableCell>
                  )}

                  <TableCell align="right">
                    {formatMarks(result.marksObtained)} /{" "}
                    {formatMarks(result.totalMarks)}
                  </TableCell>

                  <TableCell align="right">
                    <Typography sx={{ fontWeight: 700 }}>
                      {formatMarks(result.percentage)}%
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={result.resultStatus}
                      color={getStatusColor(result.resultStatus)}
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    {formatDate(result.evaluatedAt)}
                  </TableCell>

                  {canManage && (
                    <TableCell align="center">
                      {renderActions(result)}
                    </TableCell>
                  )}

                  {!canManage && (
                    <TableCell>
                      <Tooltip title="View result">
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => void handleOpenDetails(result)}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={filteredResults.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </TableContainer>

      {/* Result Details Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={handleCloseDetails}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            Result Details
            <IconButton onClick={handleCloseDetails}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent dividers>
          {detailLoading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                py: 5,
              }}
            >
              <CircularProgress />
            </Box>
          ) : selectedResult ? (
            <Stack spacing={2}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Examination
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>
                  {selectedResult.examTitle}
                </Typography>
              </Box>

              {!isStudent && (
                <>
                  <Divider />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Student
                    </Typography>
                    <Typography sx={{ fontWeight: 600 }}>
                      {selectedResult.studentName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {selectedResult.studentUsername}
                    </Typography>
                  </Box>
                </>
              )}

              <Divider />

              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Marks Obtained
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {formatMarks(selectedResult.marksObtained)}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Total Marks
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {formatMarks(selectedResult.totalMarks)}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Percentage
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {formatMarks(selectedResult.percentage)}%
                  </Typography>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Status
                  </Typography>
                  <Chip
                    label={selectedResult.resultStatus}
                    color={getStatusColor(selectedResult.resultStatus)}
                    size="small"
                    sx={{ mt: 0.5 }}
                  />
                </Grid>
              </Grid>

              <Divider />

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Evaluated At
                </Typography>
                <Typography>
                  {formatDate(selectedResult.evaluatedAt)}
                </Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Published At
                </Typography>
                <Typography>
                  {formatDate(selectedResult.publishedAt)}
                </Typography>
              </Box>
            </Stack>
          ) : (
            <Typography color="text.secondary">
              No result details available.
            </Typography>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDetails}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Manual Answer Review Dialog */}
      <Dialog
        open={manualDialogOpen}
        onClose={handleCloseManualReview}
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
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Manual Answer Evaluation
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {selectedResult?.examTitle ?? ""}
              </Typography>
            </Box>

            <IconButton onClick={handleCloseManualReview}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent dividers>
          {manualLoading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                py: 5,
              }}
            >
              <CircularProgress />
            </Box>
          ) : manualAnswers.length === 0 ? (
            <Alert severity="info">
              No answered descriptive or short-answer questions require
              manual evaluation.
            </Alert>
          ) : (
            <Stack spacing={3}>
              {manualAnswers.map((answer, index) => (
                <Paper
                  key={answer.studentAnswerId}
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 700 }}>
                      Question {answer.questionOrder || index + 1}
                    </Typography>

                    <Chip
                      size="small"
                      label={answer.questionType}
                      variant="outlined"
                    />
                  </Stack>

                  <Typography sx={{ mb: 2 }}>
                    {answer.questionText}
                  </Typography>

                  <Divider sx={{ mb: 2 }} />

                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Student Answer
                  </Typography>

                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 2,
                      backgroundColor: "action.hover",
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                    }}
                  >
                    <Typography variant="body2">
                      {typeof answer.answerData === "string"
                        ? (() => {
                            try {
                              const parsed: unknown = JSON.parse(
                                answer.answerData,
                              );

                              return typeof parsed === "string"
                                ? parsed
                                : JSON.stringify(parsed, null, 2);
                            } catch {
                              return answer.answerData;
                            }
                          })()
                        : JSON.stringify(answer.answerData, null, 2)}
                    </Typography>
                  </Paper>

                  {answer.markedForReview && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      Student marked this question for review.
                    </Alert>
                  )}

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        label="Marks Awarded"
                        value={reviewMarks[answer.studentAnswerId] ?? ""}
                        onChange={(event) =>
                          setReviewMarks((previous) => ({
                            ...previous,
                            [answer.studentAnswerId]: event.target.value,
                          }))
                        }
                        slotProps={{
                          htmlInput: {
                            min: 0,
                            max: Number(answer.maximumMarks),
                            step: 0.5,
                          },
                        }}
                        helperText={`Maximum: ${answer.maximumMarks}`}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 8 }}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Feedback"
                        multiline
                        minRows={2}
                        value={
                          reviewFeedback[answer.studentAnswerId] ?? ""
                        }
                        onChange={(event) =>
                          setReviewFeedback((previous) => ({
                            ...previous,
                            [answer.studentAnswerId]: event.target.value,
                          }))
                        }
                      />
                    </Grid>
                  </Grid>

                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 2,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {answer.reviewed
                        ? `Previously reviewed${answer.reviewerName ? ` by ${answer.reviewerName}` : ""}`
                        : "Not reviewed yet"}
                    </Typography>

                    <Button
                      variant="contained"
                      size="small"
                      disabled={
                        savingAnswerId === answer.studentAnswerId
                      }
                      onClick={() => void handleSaveReview(answer)}
                    >
                      {savingAnswerId === answer.studentAnswerId ? (
                        <CircularProgress size={18} color="inherit" />
                      ) : (
                        "Save Evaluation"
                      )}
                    </Button>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseManualReview}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Result Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Delete Examination Result?</DialogTitle>

        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            This action cannot be undone.
          </Alert>

          <Typography>
            Are you sure you want to delete this result?
          </Typography>

          {resultToDelete && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Result ID:</strong> {resultToDelete.id}
              </Typography>

              <Typography variant="body2">
                <strong>Examination:</strong> {resultToDelete.examTitle}
              </Typography>

              <Typography variant="body2">
                <strong>Student:</strong> {resultToDelete.studentName}
              </Typography>
            </Box>
          )}

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 2 }}
          >
            Only the result record will be deleted. The exam attempt,
            student answers and proctoring records will remain unchanged.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseDeleteDialog}
            disabled={deleting}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => void handleConfirmDelete()}
            disabled={deleting || !resultToDelete}
            startIcon={
              deleting ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <Delete />
              )
            }
          >
            {deleting ? "Deleting..." : "Delete Result"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ResultsPage;
