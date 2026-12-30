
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
  type UploadProctoringMediaRequest,
} from "../../services/proctoringService";

import { useMultipleTabDetection } from "./useMultipleTabDetection";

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
  if (!answerData) return null;

  try {
    return JSON.parse(answerData);
  } catch {
    return answerData;
  }
}

function isAnswered(answerData: string | undefined): boolean {
  if (answerData === undefined || answerData === "") return false;

  try {
    const parsed = JSON.parse(answerData);

    if (parsed === null || parsed === "") return false;
    if (Array.isArray(parsed) && parsed.length === 0) return false;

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
  const [startingExam, setStartingExam] = useState(false);

  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);

  const [submitResult, setSubmitResult] =
    useState<SubmitAttemptResponse | null>(null);

  const [assignmentRequiresWebcam, setAssignmentRequiresWebcam] =
    useState(false);

  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [proctorWarning, setProctorWarning] = useState("");

  const [recordingActive, setRecordingActive] = useState(false);

  // PROCTORING REFERENCES

  const proctorSessionIdRef = useRef<number | null>(null);

  const cameraStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const screenshotIntervalRef =
    useRef<ReturnType<typeof setInterval> | null>(null);

  const videoSequenceRef = useRef(0);
  const screenshotSequenceRef = useRef(0);

  const uploadQueueRef = useRef<Promise<void>>(Promise.resolve());
  const uploadErrorRef = useRef<unknown>(null);

  const wasTabHiddenRef = useRef(false);
  const tabSwitchCountRef = useRef(0);
  const fullscreenExitReportedRef = useRef(false);
  const duplicateTabReportedRef = useRef(false);

  const pendingAnswers = useRef<Record<number, SaveAnswerRequest>>({});
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const submittingRef = useRef(false);

  // MULTIPLE TAB DETECTION

  const isDuplicateTab = useMultipleTabDetection(
    assignmentId ?? "",
    attempt?.status === "IN_PROGRESS",
  );

  // REPORT PROCTORING EVENT

  const reportProctoringEvent = useCallback(
    async (
      eventType: ProctoringEventType,
      description: string,
    ) => {
      const sessionId = proctorSessionIdRef.current;

      if (!sessionId) return;

      try {
        await proctoringService.reportEvent(
          sessionId,
          eventType,
          description,
        );
      } catch (eventError) {
        console.error("Failed to report proctoring event:", eventError);
      }
    },
    [],
  );

  // QUEUE MEDIA UPLOADS

  const queueMediaUpload = useCallback(
    (
      sessionId: number,
      metadata: UploadProctoringMediaRequest,
      file: Blob,
    ) => {
      uploadQueueRef.current = uploadQueueRef.current.then(async () => {
        if (uploadErrorRef.current) {
          throw uploadErrorRef.current;
        }

        if (!file.size) return;

        if (file.size > 10 * 1024 * 1024) {
          throw new Error(
            "A recording file exceeded the 10 MB upload limit.",
          );
        }

        await proctoringService.uploadMedia(
          sessionId,
          metadata,
          file,
        );
      }).catch((uploadError) => {
        uploadErrorRef.current = uploadError;

        console.error("Proctoring media upload failed:", uploadError);
      });
    },
    [],
  );

  // CAPTURE SCREENSHOT

  const captureScreenshot = useCallback(async () => {
    const stream = screenStreamRef.current;
    const sessionId = proctorSessionIdRef.current;

    if (!stream || !sessionId) return;

    const videoTrack = stream.getVideoTracks()[0];

    if (!videoTrack || videoTrack.readyState !== "live") return;

    const video = document.createElement("video");

    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;

    try {
      await video.play();

      if (!video.videoWidth || !video.videoHeight) return;

      const canvas = document.createElement("canvas");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      if (!context) return;

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const screenshot = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 0.75);
      });

      if (!screenshot) return;

      const sequenceNumber = screenshotSequenceRef.current++;

      queueMediaUpload(
        sessionId,
        {
          mediaType: "SCREENSHOT",
          sequenceNumber,
          capturedAt: new Date().toISOString(),
        },
        screenshot,
      );
    } catch (screenshotError) {
      console.error("Screenshot capture failed:", screenshotError);
    } finally {
      video.pause();
      video.srcObject = null;
    }
  }, [queueMediaUpload]);

  // START SCREEN RECORDING

  const startScreenRecording = useCallback(
    async (stream: MediaStream, sessionId: number) => {
      if (!window.MediaRecorder) {
        throw new Error(
          "Screen recording is not supported by this browser.",
        );
      }

      const mimeTypes = [
        "video/webm;codecs=vp8,opus",
        "video/webm;codecs=vp8",
        "video/webm",
      ];

      const selectedMimeType = mimeTypes.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );

      if (!selectedMimeType) {
        throw new Error(
          "Your browser does not support the required WebM recording format.",
        );
      }

      const recorder = new MediaRecorder(stream, {
        mimeType: selectedMimeType,
        videoBitsPerSecond: 1500000,
      });

      mediaRecorderRef.current = recorder;

      videoSequenceRef.current = 0;
      screenshotSequenceRef.current = 0;
      uploadQueueRef.current = Promise.resolve();
      uploadErrorRef.current = null;

      recorder.ondataavailable = (event: BlobEvent) => {
        if (!event.data || event.data.size === 0) return;

        const sequenceNumber = videoSequenceRef.current++;

        queueMediaUpload(
          sessionId,
          {
            mediaType: "VIDEO_CHUNK",
            sequenceNumber,
            capturedAt: new Date().toISOString(),
          },
          event.data,
        );
      };

      recorder.onerror = (event) => {
        console.error("MediaRecorder error:", event);
        setProctorWarning(
          "Warning: A screen recording error occurred. Please contact your examination administrator.",
        );
      };

      recorder.start(10000);

      setRecordingActive(true);

      // Capture the first screenshot immediately.
      void captureScreenshot();

      // Capture another screenshot every 10 seconds.
      screenshotIntervalRef.current = setInterval(() => {
        void captureScreenshot();
      }, 10000);
    },
    [captureScreenshot, queueMediaUpload],
  );

  // STOP SCREEN RECORDING AND UPLOAD FINAL CHUNK

  const stopScreenRecording = useCallback(async () => {
    if (screenshotIntervalRef.current) {
      clearInterval(screenshotIntervalRef.current);
      screenshotIntervalRef.current = null;
    }

    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state !== "inactive") {
      await new Promise<void>((resolve) => {
        recorder.addEventListener("stop", () => resolve(), {
          once: true,
        });

        recorder.stop();
      });
    }

    mediaRecorderRef.current = null;

    // Wait until every queued video and screenshot upload finishes.
    await uploadQueueRef.current;

    if (uploadErrorRef.current) {
      throw new Error(
        "Some recording files could not be uploaded. Please check your internet connection and try again.",
      );
    }

    const sessionId = proctorSessionIdRef.current;

    if (sessionId) {
      await proctoringService.stopRecording(sessionId);
    }

    setRecordingActive(false);

    screenStreamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    cameraStreamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    screenStreamRef.current = null;
    cameraStreamRef.current = null;
  }, []);

  // START EXAMINATION

  const startExam = useCallback(
    async (requiresWebcam: boolean) => {
      if (startingExam) return;

      const parsedAssignmentId = Number(assignmentId);

      if (
        !assignmentId ||
        !Number.isInteger(parsedAssignmentId) ||
        parsedAssignmentId <= 0
      ) {
        setError("Invalid examination assignment.");
        return;
      }

      let acquiredCamera: MediaStream | null = null;
      let acquiredScreen: MediaStream | null = null;

      setStartingExam(true);
      setLoading(true);
      setError("");

      try {
        if (requiresWebcam) {
          const webcamConsent = window.confirm(
            "This examination requires webcam monitoring.\n\n" +
              "Your webcam must remain active throughout the examination.\n\n" +
              "Do you consent to webcam access?",
          );

          if (!webcamConsent) {
            throw new Error(
              "Webcam consent is required. Your examination has not been started.",
            );
          }

          const screenConsent = window.confirm(
            "This examination also requires screen recording.\n\n" +
              "Your entire screen will be recorded during the examination. " +
              "Screenshots will also be captured every 10 seconds.\n\n" +
              "When the browser opens its screen-sharing picker, select Entire Screen.\n\n" +
              "Do you consent to screen recording?",
          );

          if (!screenConsent) {
            throw new Error(
              "Screen-sharing consent is required. Your examination has not been started.",
            );
          }

          if (!navigator.mediaDevices?.getDisplayMedia) {
            throw new Error(
              "Screen sharing is unavailable. Please use a supported browser over HTTPS.",
            );
          }

          if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error(
              "Webcam access is unavailable. Please use a supported browser over HTTPS.",
            );
          }

          /*
           * IMPORTANT:
           * Request screen sharing directly from this click handler.
           * Do not move this call into useEffect.
           */
          const screenPromise =
            navigator.mediaDevices.getDisplayMedia({
              video: {
                frameRate: 10,
              },
              audio: false,
            });

          try {
            acquiredCamera =
              await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false,
              });

            acquiredScreen = await screenPromise;
          } catch (permissionError) {
            console.error("Media permission error:", permissionError);

            throw new Error(
              "Webcam or screen-sharing permission was denied. Please allow both permissions and try again.",
            );
          }

          const cameraTrack = acquiredCamera.getVideoTracks()[0];
          const screenTrack = acquiredScreen.getVideoTracks()[0];

          if (!cameraTrack || cameraTrack.readyState !== "live") {
            throw new Error(
              "The webcam could not be started. Check your camera and try again.",
            );
          }

          if (!screenTrack || screenTrack.readyState !== "live") {
            throw new Error(
              "Screen sharing could not be started. Please try again.",
            );
          }

          // Check whether the browser exposes the selected display surface.
          const displaySurface = screenTrack.getSettings().displaySurface;

          if (displaySurface && displaySurface !== "monitor") {
            throw new Error(
              "Please select Entire Screen in the browser's screen-sharing picker.",
            );
          }
        }

        // START ATTEMPT

        const response =
          await attemptService.startAttempt(parsedAssignmentId);

        // START PROCTORING SESSION

        if (requiresWebcam && acquiredCamera && acquiredScreen) {
          const session = await proctoringService.startSession(
            response.attemptId,
            true,
            true,
          );

          proctorSessionIdRef.current = session.id;

          cameraStreamRef.current = acquiredCamera;
          screenStreamRef.current = acquiredScreen;

          acquiredCamera = null;
          acquiredScreen = null;

          // Tell backend that recording has started.
          await proctoringService.startRecording(session.id);

          // Start browser recording and screenshot capture.
          await startScreenRecording(
            screenStreamRef.current,
            session.id,
          );

          // Handle the student manually stopping screen sharing.
          const screenTrack =
            screenStreamRef.current.getVideoTracks()[0];

          screenTrack.addEventListener(
            "ended",
            () => {
              setProctorWarning(
                "Warning: Screen sharing was interrupted. Your examination activity has been recorded.",
              );

              void stopScreenRecording().catch((recordingError) => {
                console.error(
                  "Unable to finalize interrupted recording:",
                  recordingError,
                );
              });
            },
            { once: true },
          );
        }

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

        acquiredCamera?.getTracks().forEach((track) => track.stop());
        acquiredScreen?.getTracks().forEach((track) => track.stop());

        if (cameraStreamRef.current) {
          cameraStreamRef.current.getTracks().forEach((track) => track.stop());
          cameraStreamRef.current = null;
        }

        if (screenStreamRef.current) {
          screenStreamRef.current.getTracks().forEach((track) => track.stop());
          screenStreamRef.current = null;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to start examination. Please check your assignment, schedule, and login status.",
        );
      } finally {
        setStartingExam(false);
        setLoading(false);
      }
    },
    [assignmentId, startScreenRecording, startingExam, stopScreenRecording],
  );

  // LOAD ASSIGNMENT

  useEffect(() => {
    let active = true;

    const loadAssignment = async () => {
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

        const assignments = await assignmentService.getMyAssignments();

        if (!active) return;

        const assignment = assignments.find(
          (item) => item.id === parsedAssignmentId,
        );

        if (!assignment) {
          throw new Error(
            "This examination assignment was not found in your account.",
          );
        }

        if (assignment.examStatus !== "PUBLISHED") {
          throw new Error("This examination is not currently published.");
        }

        const requiresWebcam = assignment.webcamRequired === true;

        setAssignmentRequiresWebcam(requiresWebcam);

        if (!requiresWebcam) {
          // No webcam requirement: preserve automatic exam start.
          await startExam(false);
        } else {
          // Webcam-required exam: wait for the student's click.
          setLoading(false);
        }
      } catch (err: unknown) {
        console.error("Unable to load assignment:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your examination assignment.",
          );

          setLoading(false);
        }
      }
    };

    void loadAssignment();

    return () => {
      active = false;
    };
  }, [assignmentId, startExam]);

  // MULTIPLE TAB VIOLATION REPORTING

  useEffect(() => {
    if (
      !isDuplicateTab ||
      !attempt ||
      attempt.status !== "IN_PROGRESS" ||
      duplicateTabReportedRef.current
    ) {
      return;
    }

    duplicateTabReportedRef.current = true;

    setProctorWarning(
      "Warning: Another tab has opened this examination. Please continue in only one tab.",
    );

    void reportProctoringEvent(
      "TAB_SWITCH",
      "Multiple examination tabs detected for assignment " + assignmentId,
    );
  }, [
    isDuplicateTab,
    attempt?.attemptId,
    attempt?.status,
    assignmentId,
    reportProctoringEvent,
  ]);

  // TAB SWITCH DETECTION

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

    document.addEventListener("visibilitychange", handleVisibilityChange);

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

  // FULLSCREEN EXIT DETECTION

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

    document.addEventListener("fullscreenchange", handleFullscreenChange);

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

  // CAMERA INTERRUPTION DETECTION

  useEffect(() => {
    if (
      !attempt ||
      attempt.status !== "IN_PROGRESS" ||
      !cameraStreamRef.current ||
      !proctorSessionIdRef.current
    ) {
      return;
    }

    const videoTrack = cameraStreamRef.current.getVideoTracks()[0];

    if (!videoTrack) return;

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

  // SAVE ANSWERS

  const flushPendingAnswers = useCallback(async () => {
    if (!attempt) return;

    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
      saveTimeout.current = null;
    }

    const pendingEntries = Object.entries(pendingAnswers.current);

    if (pendingEntries.length === 0) return;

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

      if (saveTimeout.current) clearTimeout(saveTimeout.current);

      saveTimeout.current = setTimeout(() => {
        void flushPendingAnswers().catch(() => {});
      }, 700);
    },
    [flushPendingAnswers],
  );

  // UPDATE ANSWER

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

  // MARK FOR REVIEW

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

  // COUNTDOWN TIMER

  useEffect(() => {
    if (!attempt || attempt.status !== "IN_PROGRESS") return;

    const interval = setInterval(() => {
      setRemainingSeconds((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [attempt?.attemptId, attempt?.status]);

  // SUBMIT EXAM

  const handleSubmit = useCallback(async () => {
    if (!attempt || submittingRef.current || submitResult) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitDialogOpen(false);
    setError("");

    try {
      await flushPendingAnswers();

      // Stop recording and upload final chunks before submitting.
      if (proctorSessionIdRef.current) {
        await stopScreenRecording();
      }

      const response = await attemptService.submitAttempt(
        attempt.attemptId,
      );

      setSubmitResult(response);

      setAttempt((previous) =>
        previous ? { ...previous, status: response.status } : previous,
      );

      pendingAnswers.current = {};

      cameraStreamRef.current?.getTracks().forEach((track) =>
        track.stop(),
      );

      screenStreamRef.current?.getTracks().forEach((track) =>
        track.stop(),
      );

      cameraStreamRef.current = null;
      screenStreamRef.current = null;
      proctorSessionIdRef.current = null;
    } catch (err) {
      console.error("Examination submission failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your examination. Your unsaved answers or recording files may still need to be uploaded. Please try again.",
      );

      submittingRef.current = false;
    } finally {
      setSubmitting(false);
    }
  }, [
    attempt,
    flushPendingAnswers,
    stopScreenRecording,
    submitResult,
  ]);

  // AUTO SUBMIT WHEN TIMER ENDS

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

  // CLEANUP AUTOSAVE

  useEffect(() => {
    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
    };
  }, []);

  // CLEANUP MEDIA WHEN COMPONENT UNMOUNTS

  useEffect(() => {
    return () => {
      if (screenshotIntervalRef.current) {
        clearInterval(screenshotIntervalRef.current);
      }

      const recorder = mediaRecorderRef.current;

      if (recorder && recorder.state !== "inactive") {
        recorder.stop();
      }

      cameraStreamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      screenStreamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });
    };
  }, []);

  // QUESTION DATA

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

  // RENDER ANSWERS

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
          typeof parsedAnswer === "string" ? parsedAnswer : "";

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

  // LOADING SCREEN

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

  // ERROR SCREEN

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

  // EXAM START SCREEN FOR WEBCAM-REQUIRED EXAMS

  if (!attempt && assignmentRequiresWebcam) {
    return (
      <Box sx={{ maxWidth: 750, mx: "auto", mt: 6 }}>
        <Card elevation={0} sx={{ border: "1px solid #e5e7eb" }}>
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
              Examination Instructions
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
              This examination requires webcam monitoring and full-screen
              recording.
            </Typography>

            <Alert severity="info" sx={{ mb: 2 }}>
              Your webcam must remain active throughout the examination.
            </Alert>

            <Alert severity="info" sx={{ mb: 2 }}>
              Your screen will be continuously recorded. Screenshots will
              also be captured every 10 seconds.
            </Alert>

            <Alert severity="warning" sx={{ mb: 3 }}>
              When prompted by your browser, select Entire Screen in the
              screen-sharing picker. You must allow both webcam and screen
              access to begin this examination.
            </Alert>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Make sure you have a working webcam, a stable internet
              connection, and a supported browser before continuing.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              size="large"
              disabled={startingExam}
              onClick={() => void startExam(true)}
            >
              {startingExam ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Begin Examination"
              )}
            </Button>

            <Button
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => navigate("/dashboard")}
              disabled={startingExam}
            >
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  // SUBMISSION COMPLETE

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

  // MAIN EXAMINATION PAGE

  return (
    <Box sx={{ pb: 5 }}>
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

      {recordingActive && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Screen recording is active. Your recording is being uploaded
          during the examination.
        </Alert>
      )}

      {isDuplicateTab && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Multiple examination tabs detected! Please close the other
          examination tab and continue in this tab.
        </Alert>
      )}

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
              void flushPendingAnswers().catch(() => {});
            }}
          >
            Retry Save
          </Button>
        </Alert>
      )}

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

                <Button
                  size="small"
                  variant="outlined"
                  color={
                    reviewFlags[currentQuestion.id] ? "warning" : "inherit"
                  }
                  startIcon={<FlagIcon />}
                  onClick={() => toggleReview(currentQuestion)}
                >
                  {reviewFlags[currentQuestion.id]
                    ? "Marked for Review"
                    : "Mark for Review"}
                </Button>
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

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ justifyContent: "space-between" }}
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
          if (!submitting) setSubmitDialogOpen(false);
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
