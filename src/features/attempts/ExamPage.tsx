
import { useCallback, useEffect, useRef, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import FlagIcon from "@mui/icons-material/Flag";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import attemptService from "../../services/attemptService";
import assignmentService from "../../services/assignmentService";

import proctoringService, {
  type ProctoringEventType,
} from "../../services/proctoringService";

import type {
  AttemptQuestion,
  SaveAnswerRequest,
  StartAttemptResponse,
  SubmitAttemptResponse,
} from "../../services/attemptService";

type AnswerMap = Record<number, string>;
type ReviewMap = Record<number, boolean>;



function formatTime(seconds: number): string {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
}

function parseAnswer(answerData: string | null): unknown {
  if (!answerData) {
    return null;
  }

  try {
    return JSON.parse(answerData);
  } catch {
    return answerData;
  }
}

function isAnswered(answerData: string | undefined): boolean {
  if (answerData === undefined || answerData === "") {
    return false;
  }

  try {
    const parsed = JSON.parse(answerData);

    if (parsed === null || parsed === "") {
      return false;
    }

    if (Array.isArray(parsed) && parsed.length === 0) {
      return false;
    }

    return true;
  } catch {
    return answerData.trim().length > 0;
  }
}

export default function ExamPage() {
  const { assignmentId } = useParams<{ assignmentId: string }>();
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState<StartAttemptResponse | null>(null);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [reviewFlags, setReviewFlags] = useState<ReviewMap>({});

  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");

  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);

  const [submitResult, setSubmitResult] =
    useState<SubmitAttemptResponse | null>(null);

  // ==========================================
  // PROCTORING STATE AND REFS
  // ==========================================

  const proctorSessionIdRef = useRef<number | null>(null);

  const wasTabHiddenRef = useRef(false);
  const tabSwitchCountRef = useRef(0);
  const fullscreenExitReportedRef = useRef(false);

  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [proctorWarning, setProctorWarning] = useState("");

  const pendingAnswers = useRef<Record<number, SaveAnswerRequest>>({});
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const submittingRef = useRef(false);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  // ==========================================
  // REPORT PROCTORING EVENT
  // ==========================================

  const reportProctoringEvent = useCallback(
    async (
      eventType: ProctoringEventType,
      description: string,
    ) => {
      const sessionId = proctorSessionIdRef.current;

      if (!sessionId) {
        return;
      }

      try {
        await proctoringService.reportEvent(
          sessionId,
          eventType,
          description,
        );
      } catch (eventError) {
        console.error(
          "Failed to report proctoring event:",
          eventError,
        );
      }
    },
    [],
  );


  // ==========================================
  // LOAD / START EXAM
  // WEBCAM BEFORE ATTEMPT TIMER
  // ==========================================

  useEffect(() => {
    let active = true;
    let acquiredStream: MediaStream | null = null;

    const loadAttempt = async () => {
      const parsedAssignmentId = Number(assignmentId);

      if (
        !assignmentId ||
        !Number.isInteger(parsedAssignmentId) ||
        parsedAssignmentId <= 0
      ) {
        setError("Invalid examination assignment.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        // STEP 1: Retrieve the student's assignment.
        const assignments = await assignmentService.getMyAssignments();

        if (!active) {
          return;
        }

        const assignment = assignments.find(
          (item) => item.id === parsedAssignmentId,
        );

        if (!assignment) {
          throw new Error(
            "This examination assignment was not found in your account.",
          );
        }

        if (assignment.examStatus !== "PUBLISHED") {
          throw new Error(
            "This examination is not currently published.",
          );
        }

        // STEP 2: Determine whether webcam access is required.
        const isWebcamRequired =
          assignment.webcamRequired === true;

        console.log("ExamGuard webcam diagnostic:", {
          assignmentId: assignment.id,
          webcamRequired: assignment.webcamRequired,
          cameraSupported: !!navigator.mediaDevices?.getUserMedia,
          secureContext: window.isSecureContext,
        });

        // STEP 3: Obtain consent and start the camera BEFORE
        // creating or resuming the examination attempt.
        if (isWebcamRequired) {
          const consentGiven = window.confirm(
            "This examination requires webcam access.\n\n" +
              "Your webcam must remain active during the examination.\n\n" +
              "Do you consent to webcam access?",
          );

          if (!consentGiven) {
            throw new Error(
              "Webcam consent is required. Your examination has not been started.",
            );
          }

          if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error(
              "Webcam access is unavailable. Please use a supported browser and HTTPS or localhost.",
            );
          }

          try {
            acquiredStream =
              await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false,
              });
          } catch (cameraError) {
            console.error("Webcam access failed:", cameraError);

            throw new Error(
              "Camera permission was denied or the webcam is unavailable. Allow camera access and try again.",
            );
          }

          if (!active) {
            acquiredStream.getTracks().forEach((track) => track.stop());
            acquiredStream = null;
            return;
          }

          const videoTrack = acquiredStream.getVideoTracks()[0];

          if (!videoTrack || videoTrack.readyState !== "live") {
            throw new Error(
              "The webcam could not be started. Please check your camera and try again.",
            );
          }
        }

        // STEP 4: Camera is ready. Now create or resume
        // the examination attempt. The server starts the timer here.
        const response =
          await attemptService.startAttempt(parsedAssignmentId);

        if (!active) {
          return;
        }

        // STEP 5: Start the proctoring session after the
        // attempt exists and only when webcam is required.
        if (isWebcamRequired && acquiredStream) {
          try {
            const session = await proctoringService.startSession(
              response.attemptId,
              true,
            );

            if (!active) {
              return;
            }

            proctorSessionIdRef.current = session.id;
            cameraStreamRef.current = acquiredStream;

            // The camera stream is now owned by the component ref.
            acquiredStream = null;
          } catch (sessionError) {
            console.error(
              "Unable to start proctoring session:",
              sessionError,
            );

            throw new Error(
              "Unable to start your proctoring session. Please contact your examination administrator.",
            );
          }
        }

        if (!active) {
          return;
        }

        // STEP 6: Initialize examination UI.
        setAttempt(response);
        setRemainingSeconds(response.remainingSeconds);

        const initialAnswers: AnswerMap = {};
        const initialReviewFlags: ReviewMap = {};

        response.questions.forEach((question) => {
          initialAnswers[question.id] = question.answerData ?? "";

          initialReviewFlags[question.id] =
            question.markedForReview ?? false;
        });

        setAnswers(initialAnswers);
        setReviewFlags(initialReviewFlags);

        if (response.status !== "IN_PROGRESS") {
          setError("This examination has already been submitted.");
        }
      } catch (err: unknown) {
        console.error("Unable to start examination:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to start examination. Please check your assignment, schedule, and login status.",
          );
        }
      } finally {
        // Release any camera stream that was not transferred
        // to the component's cameraStreamRef.
        acquiredStream?.getTracks().forEach((track) => track.stop());

        if (active) {
          setLoading(false);
        }
      }
    };

    void loadAttempt();

    return () => {
      active = false;

      acquiredStream?.getTracks().forEach((track) => track.stop());
    };
  }, [assignmentId]);


  // ==========================================
  // TAB SWITCH DETECTION
  // ==========================================

  useEffect(() => {
    if (
      !attempt ||
      attempt.status !== "IN_PROGRESS" ||
      !proctorSessionIdRef.current
    ) {
      return;
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!wasTabHiddenRef.current) {
          wasTabHiddenRef.current = true;

          tabSwitchCountRef.current += 1;

          setTabSwitchCount(tabSwitchCountRef.current);

          void reportProctoringEvent(
            "TAB_SWITCH",
            "Student switched away from the examination tab.",
          );
        }
      } else if (wasTabHiddenRef.current) {
        wasTabHiddenRef.current = false;

        setProctorWarning(
          `Warning ${tabSwitchCountRef.current}: You switched away from the examination tab. This activity has been recorded.`,
        );
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, [
    attempt?.attemptId,
    attempt?.status,
    reportProctoringEvent,
  ]);

  // ==========================================
  // FULLSCREEN EXIT DETECTION
  // ==========================================

  useEffect(() => {
    if (
      !attempt ||
      attempt.status !== "IN_PROGRESS" ||
      !proctorSessionIdRef.current
    ) {
      return;
    }

    const handleFullscreenChange = () => {
      if (document.fullscreenElement) {
        fullscreenExitReportedRef.current = false;
        return;
      }

      if (!fullscreenExitReportedRef.current) {
        fullscreenExitReportedRef.current = true;

        setProctorWarning(
          "Warning: You exited fullscreen mode. This activity has been recorded.",
        );

        void reportProctoringEvent(
          "FULLSCREEN_EXIT",
          "Student exited fullscreen mode.",
        );
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange,
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange,
      );
    };
  }, [
    attempt?.attemptId,
    attempt?.status,
    reportProctoringEvent,
  ]);

  // ==========================================
  // CAMERA INTERRUPTION DETECTION
  // ==========================================

  useEffect(() => {
    if (
      !attempt ||
      attempt.status !== "IN_PROGRESS" ||
      !cameraStreamRef.current ||
      !proctorSessionIdRef.current
    ) {
      return;
    }

    const videoTrack =
      cameraStreamRef.current.getVideoTracks()[0];

    if (!videoTrack) {
      return;
    }

    const handleCameraEnded = () => {
      setProctorWarning(
        "Warning: Your webcam connection was interrupted. Please check your camera.",
      );

      void reportProctoringEvent(
        "CAMERA_INTERRUPTED",
        "The webcam video track ended during the examination.",
      );
    };

    videoTrack.addEventListener("ended", handleCameraEnded);

    return () => {
      videoTrack.removeEventListener("ended", handleCameraEnded);
    };
  }, [
    attempt?.attemptId,
    attempt?.status,
    reportProctoringEvent,
  ]);

  // ==========================================
  // SAVE ANSWER
  // ==========================================

  const flushPendingAnswers = useCallback(async () => {
    if (!attempt) {
      return;
    }

    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
      saveTimeout.current = null;
    }

    const pendingEntries = Object.entries(pendingAnswers.current);

    if (pendingEntries.length === 0) {
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      await Promise.all(
        pendingEntries.map(async ([questionId, request]) => {
          await attemptService.saveAnswer(attempt.attemptId, request);

          const numericQuestionId = Number(questionId);

          if (pendingAnswers.current[numericQuestionId] === request) {
            delete pendingAnswers.current[numericQuestionId];
          }
        }),
      );
    } catch (err) {
      console.error("Answer saving failed:", err);

      setSaveError(
        "Some answers could not be saved. Please check your connection and try again.",
      );

      throw err;
    } finally {
      setSaving(false);
    }
  }, [attempt]);

  const scheduleAnswerSave = useCallback(
    (request: SaveAnswerRequest) => {
      pendingAnswers.current[request.attemptQuestionId] = request;

      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }

      saveTimeout.current = setTimeout(() => {
        void flushPendingAnswers().catch(() => {
          // Keep failed answers in the pending queue for retry.
        });
      }, 700);
    },
    [flushPendingAnswers],
  );

  // ==========================================
  // UPDATE ANSWER
  // ==========================================

  const updateAnswer = useCallback(
    (question: AttemptQuestion, answerData: string) => {
      setAnswers((previous) => ({
        ...previous,
        [question.id]: answerData,
      }));

      scheduleAnswerSave({
        attemptQuestionId: question.id,
        answerData,
        markedForReview: reviewFlags[question.id] ?? false,
      });
    },
    [reviewFlags, scheduleAnswerSave],
  );

  // ==========================================
  // MARK FOR REVIEW
  // ==========================================

  const toggleReview = (question: AttemptQuestion) => {
    const nextValue = !(reviewFlags[question.id] ?? false);

    setReviewFlags((previous) => ({
      ...previous,
      [question.id]: nextValue,
    }));

    scheduleAnswerSave({
      attemptQuestionId: question.id,
      answerData: answers[question.id] ?? "",
      markedForReview: nextValue,
    });
  };

  // ==========================================
  // COUNTDOWN TIMER
  // ==========================================

  useEffect(() => {
    if (!attempt || attempt.status !== "IN_PROGRESS") {
      return;
    }

    const interval = setInterval(() => {
      setRemainingSeconds((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [attempt?.attemptId, attempt?.status]);

  // ==========================================
  // SUBMIT EXAM
  // ==========================================

  const handleSubmit = useCallback(async () => {
    if (!attempt || submittingRef.current || submitResult) {
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitDialogOpen(false);
    setError("");

    try {
      await flushPendingAnswers();

      const response = await attemptService.submitAttempt(
        attempt.attemptId,
      );

      setSubmitResult(response);

      setAttempt((previous) =>
        previous
          ? { ...previous, status: response.status }
          : previous,
      );

      pendingAnswers.current = {};

      // Stop the local webcam after successful submission.
      cameraStreamRef.current?.getTracks().forEach((track) =>
        track.stop(),
      );

      cameraStreamRef.current = null;
      proctorSessionIdRef.current = null;
    } catch (err) {
      console.error("Examination submission failed:", err);

      setError(
        "Unable to submit your examination. Your unsaved answers may still need to be saved. Please try again.",
      );

      submittingRef.current = false;
    } finally {
      setSubmitting(false);
    }
  }, [attempt, flushPendingAnswers, submitResult]);

  // Automatically submit when the timer reaches zero.
  useEffect(() => {
    if (
      attempt?.status === "IN_PROGRESS" &&
      remainingSeconds <= 0 &&
      !loading &&
      !submitting &&
      !submitResult
    ) {
      void handleSubmit();
    }
  }, [
    attempt?.status,
    remainingSeconds,
    loading,
    submitting,
    submitResult,
    handleSubmit,
  ]);

  // ==========================================
  // CLEAN UP AUTOSAVE TIMER
  // ==========================================

  useEffect(() => {
    return () => {
      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }
    };
  }, []);

  // ==========================================
  // CLEAN UP WEBCAM STREAM
  // ==========================================

  useEffect(() => {
    return () => {
      cameraStreamRef.current?.getTracks().forEach((track) =>
        track.stop(),
      );

      cameraStreamRef.current = null;
    };
  }, []);

  // ==========================================
  // QUESTION DATA
  // ==========================================

  const questions = attempt?.questions ?? [];
  const currentQuestion = questions[currentIndex];

  const answeredCount = questions.filter((question) =>
    isAnswered(answers[question.id]),
  ).length;

  const markedCount = questions.filter(
    (question) => reviewFlags[question.id],
  ).length;

  const unansweredCount = questions.length - answeredCount;

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  };

  // ==========================================
  // RENDER QUESTION ANSWER
  // ==========================================

  const renderAnswer = (question: AttemptQuestion) => {
    const answerData = answers[question.id] ?? "";
    const parsedAnswer = parseAnswer(answerData);

    switch (question.questionType) {
      case "MCQ": {
        const selectedValue =
          parsedAnswer === null ? "" : String(parsedAnswer);

        return (
          <RadioGroup
            value={selectedValue}
            onChange={(event) => {
              updateAnswer(
                question,
                JSON.stringify(Number(event.target.value)),
              );
            }}
          >
            {question.options.map((option) => (
              <FormControlLabel
                key={option.id}
                value={String(option.id)}
                control={<Radio />}
                label={option.optionText}
                sx={{
                  display: "flex",
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  px: 1,
                  py: 0.5,
                  mb: 1,
                }}
              />
            ))}
          </RadioGroup>
        );
      }

      case "MULTI_SELECT": {
        const selectedValues = Array.isArray(parsedAnswer)
          ? parsedAnswer.map(Number)
          : [];

        return (
          <FormGroup>
            {question.options.map((option) => (
              <FormControlLabel
                key={option.id}
                control={
                  <Checkbox
                    checked={selectedValues.includes(option.id)}
                    onChange={(event) => {
                      const updatedValues = event.target.checked
                        ? [...selectedValues, option.id]
                        : selectedValues.filter(
                            (id) => id !== option.id,
                          );

                      updateAnswer(
                        question,
                        JSON.stringify(updatedValues),
                      );
                    }}
                  />
                }
                label={option.optionText}
                sx={{
                  display: "flex",
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  px: 1,
                  py: 0.5,
                  mb: 1,
                }}
              />
            ))}
          </FormGroup>
        );
      }

      case "TRUE_FALSE": {
        const selectedValue =
          typeof parsedAnswer === "boolean"
            ? String(parsedAnswer)
            : "";

        return (
          <RadioGroup
            value={selectedValue}
            onChange={(event) => {
              updateAnswer(
                question,
                JSON.stringify(event.target.value === "true"),
              );
            }}
          >
            <FormControlLabel
              value="true"
              control={<Radio />}
              label="True"
            />

            <FormControlLabel
              value="false"
              control={<Radio />}
              label="False"
            />
          </RadioGroup>
        );
      }

      case "SHORT_ANSWER":
      case "DESCRIPTIVE": {
        const textValue =
          typeof parsedAnswer === "string"
            ? parsedAnswer
            : "";

        return (
          <TextField
            fullWidth
            multiline
            minRows={question.questionType === "DESCRIPTIVE" ? 6 : 3}
            maxRows={12}
            placeholder="Type your answer here..."
            value={textValue}
            onChange={(event) => {
              updateAnswer(
                question,
                JSON.stringify(event.target.value),
              );
            }}
          />
        );
      }

      default:
        return (
          <Alert severity="warning">
            Unsupported question type: {question.questionType}
          </Alert>
        );
    }
  };

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
          gap: 2,
        }}
      >
        <CircularProgress />

        <Typography color="text.secondary">
          Preparing your examination...
        </Typography>
      </Box>
    );
  }

  // ==========================================
  // ERROR SCREEN
  // ==========================================

  if (error && !attempt) {
    return (
      <Box sx={{ maxWidth: 700, mx: "auto", mt: 6 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>

        <Button
          variant="contained"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  // ==========================================
  // SUBMISSION COMPLETE SCREEN
  // ==========================================

  if (submitResult) {
    return (
      <Box sx={{ maxWidth: 650, mx: "auto", mt: 8 }}>
        <Card elevation={0} sx={{ border: "1px solid #e5e7eb" }}>
          <CardContent sx={{ p: 5, textAlign: "center" }}>
            <CheckCircleIcon
              color="success"
              sx={{ fontSize: 72, mb: 2 }}
            />

            <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
              Examination Submitted
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {submitResult.message ||
                "Your examination has been submitted successfully."}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Attempt ID: {submitResult.attemptId}
            </Typography>

            <Button
              variant="contained"
              sx={{ mt: 4 }}
              onClick={() => navigate("/dashboard")}
            >
              Return to Dashboard
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (!attempt || !currentQuestion) {
    return (
      <Box sx={{ maxWidth: 700, mx: "auto", mt: 6 }}>
        <Alert severity="warning">
          No examination questions are available.
        </Alert>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  // ==========================================
  // MAIN EXAMINATION PAGE
  // ==========================================

  return (
    <Box sx={{ pb: 5 }}>
      {/* EXAM HEADER */}

      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          border: "1px solid #e5e7eb",
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {attempt.examTitle}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Attempt #{attempt.attemptNumber}
            </Typography>
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor:
                remainingSeconds <= 300 ? "#fee2e2" : "#eff6ff",
              minWidth: 130,
              textAlign: "center",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Time Remaining
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color:
                  remainingSeconds <= 300 ? "#dc2626" : "#1d4ed8",
              }}
            >
              {formatTime(remainingSeconds)}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Answered: {answeredCount} / {questions.length}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Marked for review: {markedCount}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {saving ? "Saving answers..." : "Answers autosaved"}
          </Typography>
        </Stack>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* PROCTORING WARNING */}

      {proctorWarning && (
        <Alert
          severity="warning"
          sx={{ mb: 2 }}
          onClose={() => setProctorWarning("")}
        >
          {proctorWarning}
        </Alert>
      )}

      {tabSwitchCount > 0 && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Tab switches detected: {tabSwitchCount}
        </Alert>
      )}

      {saveError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {saveError}

          <Button
            size="small"
            onClick={() => {
              void flushPendingAnswers().catch(() => {
                // Error is displayed by flushPendingAnswers.
              });
            }}
          >
            Retry Save
          </Button>
        </Alert>
      )}

      {/* QUESTION AND PALETTE */}

      <Stack
        direction={{ xs: "column", lg: "row" }}
        spacing={3}
        sx={{ alignItems: "flex-start" }}
      >
        {/* QUESTION AREA */}

        <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid #e5e7eb",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  mb: 3,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Question {currentIndex + 1} of {questions.length}
                </Typography>

                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    color={
                      reviewFlags[currentQuestion.id]
                        ? "warning"
                        : "inherit"
                    }
                    startIcon={<FlagIcon />}
                    onClick={() => toggleReview(currentQuestion)}
                  >
                    {reviewFlags[currentQuestion.id]
                      ? "Marked for Review"
                      : "Mark for Review"}
                  </Button>
                </Stack>
              </Stack>

              <Divider sx={{ mb: 3 }} />

              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  lineHeight: 1.8,
                  whiteSpace: "pre-wrap",
                  mb: 2,
                }}
              >
                {currentQuestion.questionText}
              </Typography>

              <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Marks: {currentQuestion.marks}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Negative marks: {currentQuestion.negativeMarks}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Type: {currentQuestion.questionType}
                </Typography>
              </Stack>

              <Divider sx={{ mb: 3 }} />

              <FormLabel
                component="legend"
                sx={{
                  display: "block",
                  mb: 2,
                  color: "text.primary",
                  fontWeight: 700,
                }}
              >
                Your Answer
              </FormLabel>

              {renderAnswer(currentQuestion)}

              <Divider sx={{ my: 4 }} />

              {/* QUESTION NAVIGATION */}

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  justifyContent: "space-between",
                }}
              >
                <Button
                  variant="outlined"
                  startIcon={<NavigateBeforeIcon />}
                  disabled={currentIndex === 0}
                  onClick={() => goToQuestion(currentIndex - 1)}
                >
                  Previous
                </Button>

                {currentIndex < questions.length - 1 ? (
                  <Button
                    variant="contained"
                    endIcon={<NavigateNextIcon />}
                    onClick={() => goToQuestion(currentIndex + 1)}
                  >
                    Next Question
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<SendIcon />}
                    onClick={() => setSubmitDialogOpen(true)}
                  >
                    Submit Examination
                  </Button>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Box>

        {/* QUESTION PALETTE */}

        <Box sx={{ width: { xs: "100%", lg: 300 }, flexShrink: 0 }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid #e5e7eb",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Question Palette
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ mb: 3, flexWrap: "wrap" }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: "#16a34a",
                    borderRadius: 1,
                  }}
                />

                <Typography variant="caption">Answered</Typography>

                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: "#f59e0b",
                    borderRadius: 1,
                    ml: 1,
                  }}
                />

                <Typography variant="caption">Review</Typography>

                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    bgcolor: "#e5e7eb",
                    borderRadius: 1,
                    ml: 1,
                  }}
                />

                <Typography variant="caption">Unanswered</Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: 1,
                }}
              >
                {questions.map((question, index) => {
                  const answered = isAnswered(answers[question.id]);
                  const marked = reviewFlags[question.id];

                  let backgroundColor = "#e5e7eb";
                  let textColor = "#374151";

                  if (answered) {
                    backgroundColor = "#16a34a";
                    textColor = "#ffffff";
                  }

                  if (marked) {
                    backgroundColor = "#f59e0b";
                    textColor = "#ffffff";
                  }

                  return (
                    <Button
                      key={question.id}
                      variant="contained"
                      onClick={() => goToQuestion(index)}
                      sx={{
                        minWidth: 0,
                        p: 1,
                        bgcolor: backgroundColor,
                        color: textColor,
                        border:
                          currentIndex === index
                            ? "2px solid #1d4ed8"
                            : "2px solid transparent",
                        "&:hover": {
                          bgcolor: backgroundColor,
                          opacity: 0.8,
                        },
                      }}
                    >
                      {index + 1}
                    </Button>
                  );
                })}
              </Box>

              <Divider sx={{ my: 3 }} />

              <Stack spacing={1}>
                <Typography variant="body2">
                  Total questions: {questions.length}
                </Typography>

                <Typography variant="body2" color="success.main">
                  Answered: {answeredCount}
                </Typography>

                <Typography variant="body2" color="warning.main">
                  Marked for review: {markedCount}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Unanswered: {unansweredCount}
                </Typography>
              </Stack>

              <Button
                fullWidth
                color="success"
                variant="contained"
                startIcon={<SendIcon />}
                sx={{ mt: 3 }}
                onClick={() => setSubmitDialogOpen(true)}
              >
                Submit Exam
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Stack>

      {/* SUBMISSION CONFIRMATION */}

      <Dialog
        open={submitDialogOpen}
        onClose={() => {
          if (!submitting) {
            setSubmitDialogOpen(false);
          }
        }}
      >
        <DialogTitle>Submit Examination?</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to submit your examination?
          </DialogContentText>

          <Alert severity="info" sx={{ mt: 2 }}>
            Answered: {answeredCount} / {questions.length}
            <br />
            Unanswered: {unansweredCount}
            <br />
            Marked for review: {markedCount}
          </Alert>

          {unansweredCount > 0 && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              You still have {unansweredCount} unanswered question(s).
            </Alert>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setSubmitDialogOpen(false)}
            disabled={submitting}
          >
            Continue Exam
          </Button>

          <Button
            color="success"
            variant="contained"
            onClick={() => void handleSubmit()}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Confirm Submit"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
