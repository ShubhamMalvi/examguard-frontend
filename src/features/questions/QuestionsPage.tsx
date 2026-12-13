
import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import QuizIcon from "@mui/icons-material/Quiz";

import questionService, {
  type Question,
  type QuestionRequest,
  type QuestionType,
  type Difficulty,
  type QuestionOptionRequest,
} from "../../services/questionService";

import { getInstitutions } from "../../services/institutionService";
import subjectService from "../../services/subjectService";

interface Subject {
  id: number;
  institutionId: number;
  institutionName: string;
  name: string;
  code: string;
  active: boolean;
}

const emptyForm = (): QuestionRequest => ({
  subjectId: 0,
  questionText: "",
  questionType: "MCQ",
  difficulty: "MEDIUM",
  positiveMarks: 1,
  negativeMarks: 0,
  explanation: "",
  correctAnswer: "",
  options: [
    { optionText: "", correct: true },
    { optionText: "", correct: false },
  ],
});

const questionTypes: QuestionType[] = [
  "MCQ",
  "MULTI_SELECT",
  "TRUE_FALSE",
  "SHORT_ANSWER",
  "DESCRIPTIVE",
];

const difficulties: Difficulty[] = ["EASY", "MEDIUM", "HARD"];

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState("ALL");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] =
    useState<Question | null>(null);

  const [form, setForm] = useState<QuestionRequest>(emptyForm());

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const showMessage = (
    message: string,
    severity: "success" | "error" = "success"
  ) => {
    setSnackbar({ open: true, message, severity });
  };

  const loadData = async () => {
    setLoading(true);

    try {
      const [questionData, subjectData, institutionData] =
        await Promise.all([
          questionService.getAll(),
          subjectService.getAll(),
          getInstitutions(),
        ]);

      const activeInstitutionIds = new Set(
        institutionData
          .filter((item) => item.active)
          .map((item) => item.id)
      );

      setQuestions(questionData);

      setSubjects(
        subjectData.filter(
          (subject) =>
            subject.active &&
            activeInstitutionIds.has(subject.institutionId)
        )
      );
    } catch (error: any) {
      showMessage(
        error.response?.data?.message ||
          "Unable to load Question Bank. Check your login and backend.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesSearch =
        question.questionText
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        question.subjectName
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesSubject =
        subjectFilter === "ALL" ||
        question.subjectId.toString() === subjectFilter;

      const matchesType =
        typeFilter === "ALL" ||
        question.questionType === typeFilter;

      const matchesDifficulty =
        difficultyFilter === "ALL" ||
        question.difficulty === difficultyFilter;

      return (
        matchesSearch &&
        matchesSubject &&
        matchesType &&
        matchesDifficulty
      );
    });
  }, [
    questions,
    search,
    subjectFilter,
    typeFilter,
    difficultyFilter,
  ]);

  const openCreateDialog = () => {
    setEditingQuestion(null);
    setForm(emptyForm());
    setDialogOpen(true);
  };

  const openEditDialog = (question: Question) => {
    setEditingQuestion(question);

    setForm({
      subjectId: question.subjectId,
      questionText: question.questionText,
      questionType: question.questionType,
      difficulty: question.difficulty,
      positiveMarks: Number(question.positiveMarks),
      negativeMarks: Number(question.negativeMarks),
      explanation: question.explanation || "",
      correctAnswer: question.correctAnswer || "",
      options: question.options.map((option) => ({
        optionText: option.optionText,
        correct: option.correct,
      })),
    });

    setDialogOpen(true);
  };

  const updateForm = <K extends keyof QuestionRequest>(
    key: K,
    value: QuestionRequest[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const changeQuestionType = (type: QuestionType) => {
    let options: QuestionOptionRequest[] = [];

    if (type === "MCQ" || type === "MULTI_SELECT") {
      options = [
        { optionText: "", correct: true },
        { optionText: "", correct: false },
      ];
    }

    updateForm("questionType", type);
    updateForm("options", options);

    updateForm(
      "correctAnswer",
      type === "TRUE_FALSE" ? "true" : ""
    );
  };

  const updateOption = (
    index: number,
    key: keyof QuestionOptionRequest,
    value: string | boolean
  ) => {
    const updated = [...form.options];

    updated[index] = {
      ...updated[index],
      [key]: value,
    };

    if (
      key === "correct" &&
      value === true &&
      form.questionType === "MCQ"
    ) {
      updated.forEach((option, optionIndex) => {
        if (optionIndex !== index) {
          option.correct = false;
        }
      });
    }

    updateForm("options", updated);
  };

  const addOption = () => {
    if (form.options.length >= 10) {
      showMessage("Maximum 10 options are allowed.", "error");
      return;
    }

    updateForm("options", [
      ...form.options,
      { optionText: "", correct: false },
    ]);
  };

  const removeOption = (index: number) => {
    updateForm(
      "options",
      form.options.filter(
        (_, optionIndex) => optionIndex !== index
      )
    );
  };

  const validateForm = (): boolean => {
    if (!form.subjectId) {
      showMessage("Please select a subject.", "error");
      return false;
    }

    if (!form.questionText.trim()) {
      showMessage("Please enter the question.", "error");
      return false;
    }

    if (
      !Number.isFinite(form.positiveMarks) ||
      !Number.isFinite(form.negativeMarks) ||
      form.positiveMarks <= 0 ||
      form.negativeMarks < 0
    ) {
      showMessage("Enter valid marks.", "error");
      return false;
    }

    if (
      form.questionType === "MCQ" ||
      form.questionType === "MULTI_SELECT"
    ) {
      if (form.options.length < 2) {
        showMessage("Add at least two options.", "error");
        return false;
      }

      if (
        form.options.some(
          (option) => !option.optionText.trim()
        )
      ) {
        showMessage("Fill in every option.", "error");
        return false;
      }

      const correctCount = form.options.filter(
        (option) => option.correct
      ).length;

      if (
        form.questionType === "MCQ" &&
        correctCount !== 1
      ) {
        showMessage(
          "MCQ must have exactly one correct option.",
          "error"
        );
        return false;
      }

      if (
        form.questionType === "MULTI_SELECT" &&
        correctCount < 2
      ) {
        showMessage(
          "Multiple-select questions need at least two correct options.",
          "error"
        );
        return false;
      }
    }

    if (
      form.questionType === "TRUE_FALSE" &&
      !["true", "false"].includes(
        form.correctAnswer.toLowerCase()
      )
    ) {
      showMessage(
        "Select the correct True/False answer.",
        "error"
      );
      return false;
    }

    if (
      form.questionType === "SHORT_ANSWER" &&
      !form.correctAnswer.trim()
    ) {
      showMessage(
        "Enter the expected short answer.",
        "error"
      );
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setSaving(true);

    try {
      const payload: QuestionRequest = {
        ...form,
        questionText: form.questionText.trim(),
        explanation: form.explanation.trim(),

        correctAnswer:
          form.questionType === "MCQ" ||
          form.questionType === "MULTI_SELECT"
            ? ""
            : form.correctAnswer.trim(),

        options: form.options.map((option) => ({
          optionText: option.optionText.trim(),
          correct: option.correct,
        })),
      };

      if (editingQuestion) {
        await questionService.update(
          editingQuestion.id,
          payload
        );

        showMessage("Question updated successfully.");
      } else {
        await questionService.create(payload);
        showMessage("Question created successfully.");
      }

      setDialogOpen(false);
      await loadData();
    } catch (error: any) {
      showMessage(
        error.response?.data?.message ||
          "Unable to save question. Please check the entered information.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (question: Question) => {
    try {
      await questionService.updateStatus(
        question.id,
        !question.active
      );

      showMessage(
        question.active
          ? "Question deactivated."
          : "Question activated."
      );

      await loadData();
    } catch (error: any) {
      showMessage(
        error.response?.data?.message ||
          "Unable to update question status.",
        "error"
      );
    }
  };

  const activeCount = questions.filter(
    (question) => question.active
  ).length;

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mb: 3,
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700 }}
          >
            Question Bank
          </Typography>

          <Typography color="text.secondary">
            Create, organize and manage examination questions.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => void loadData()}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreateDialog}
          >
            Add Question
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center" }}
            >
              <QuizIcon color="primary" fontSize="large" />

              <Box>
                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  Total Questions
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  {questions.length}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center" }}
            >
              <MenuBookIcon
                color="success"
                fontSize="large"
              />

              <Box>
                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  Active Questions
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  {activeCount}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center" }}
            >
              <MenuBookIcon
                color="secondary"
                fontSize="large"
              />

              <Box>
                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  Subjects
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  {subjects.length}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search questions..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              slotProps={{
                input: {
                  startAdornment: (
                    <SearchIcon
                      sx={{
                        mr: 1,
                        color: "action.active",
                      }}
                    />
                  ),
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Subject</InputLabel>

              <Select
                label="Subject"
                value={subjectFilter}
                onChange={(event) =>
                  setSubjectFilter(event.target.value)
                }
              >
                <MenuItem value="ALL">
                  All Subjects
                </MenuItem>

                {subjects.map((subject) => (
                  <MenuItem
                    key={subject.id}
                    value={subject.id.toString()}
                  >
                    {subject.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Question Type</InputLabel>

              <Select
                label="Question Type"
                value={typeFilter}
                onChange={(event) =>
                  setTypeFilter(event.target.value)
                }
              >
                <MenuItem value="ALL">
                  All Types
                </MenuItem>

                {questionTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type.replace("_", " ")}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Difficulty</InputLabel>

              <Select
                label="Difficulty"
                value={difficultyFilter}
                onChange={(event) =>
                  setDifficultyFilter(event.target.value)
                }
              >
                <MenuItem value="ALL">
                  All Difficulties
                </MenuItem>

                {difficulties.map((difficulty) => (
                  <MenuItem
                    key={difficulty}
                    value={difficulty}
                  >
                    {difficulty}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              p: 5,
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Question</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Difficulty</TableCell>
                  <TableCell>Marks</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredQuestions.map((question) => (
                  <TableRow key={question.id} hover>
                    <TableCell>{question.id}</TableCell>

                    <TableCell sx={{ maxWidth: 300 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {question.questionText}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      {question.subjectName}
                    </TableCell>

                    <TableCell>
                      <Chip
                        size="small"
                        label={question.questionType.replace(
                          "_",
                          " "
                        )}
                      />
                    </TableCell>

                    <TableCell>
                      {question.difficulty}
                    </TableCell>

                    <TableCell>
                      {question.positiveMarks}

                      {Number(question.negativeMarks) > 0 &&
                        ` / -${question.negativeMarks}`}
                    </TableCell>

                    <TableCell>
                      <Chip
                        size="small"
                        color={
                          question.active
                            ? "success"
                            : "default"
                        }
                        label={
                          question.active
                            ? "Active"
                            : "Inactive"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <Stack
                        direction="row"
                        sx={{ alignItems: "center" }}
                      >
                        <IconButton
                          color="primary"
                          onClick={() =>
                            openEditDialog(question)
                          }
                          title="Edit question"
                        >
                          <EditIcon />
                        </IconButton>

                        <FormControlLabel
                          label=""
                          control={
                            <Switch
                              size="small"
                              checked={question.active}
                              onChange={() =>
                                void handleStatusChange(question)
                              }
                            />
                          }
                        />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredQuestions.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      align="center"
                      sx={{ py: 5 }}
                    >
                      No questions found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog
        open={dialogOpen}
        onClose={() =>
          !saving && setDialogOpen(false)
        }
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          {editingQuestion
            ? "Edit Question"
            : "Create New Question"}
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>

              <Select
                label="Subject"
                value={form.subjectId || ""}
                onChange={(event) =>
                  updateForm(
                    "subjectId",
                    Number(event.target.value)
                  )
                }
              >
                {subjects.map((subject) => (
                  <MenuItem
                    key={subject.id}
                    value={subject.id}
                  >
                    {subject.name} ({subject.code})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Question"
              fullWidth
              multiline
              minRows={3}
              value={form.questionText}
              onChange={(event) =>
                updateForm(
                  "questionText",
                  event.target.value
                )
              }
            />

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth>
                  <InputLabel>Question Type</InputLabel>

                  <Select
                    label="Question Type"
                    value={form.questionType}
                    onChange={(event) =>
                      changeQuestionType(
                        event.target.value as QuestionType
                      )
                    }
                  >
                    {questionTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type.replace("_", " ")}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth>
                  <InputLabel>Difficulty</InputLabel>

                  <Select
                    label="Difficulty"
                    value={form.difficulty}
                    onChange={(event) =>
                      updateForm(
                        "difficulty",
                        event.target.value as Difficulty
                      )
                    }
                  >
                    {difficulties.map((difficulty) => (
                      <MenuItem
                        key={difficulty}
                        value={difficulty}
                      >
                        {difficulty}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 2 }}>
                <TextField
                  label="Positive Marks"
                  type="number"
                  fullWidth
                  value={form.positiveMarks}
                  onChange={(event) =>
                    updateForm(
                      "positiveMarks",
                      Number(event.target.value)
                    )
                  }
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 2 }}>
                <TextField
                  label="Negative Marks"
                  type="number"
                  fullWidth
                  value={form.negativeMarks}
                  onChange={(event) =>
                    updateForm(
                      "negativeMarks",
                      Number(event.target.value)
                    )
                  }
                />
              </Grid>
            </Grid>

            {(form.questionType === "MCQ" ||
              form.questionType === "MULTI_SELECT") && (
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 700, mb: 1 }}
                >
                  Answer Options
                </Typography>

                <Stack spacing={1}>
                  {form.options.map((option, index) => (
                    <Stack
                      key={index}
                      direction={{
                        xs: "column",
                        sm: "row",
                      }}
                      spacing={1}
                      sx={{
                        alignItems: {
                          sm: "center",
                        },
                      }}
                    >
                      <TextField
                        fullWidth
                        size="small"
                        label={`Option ${index + 1}`}
                        value={option.optionText}
                        onChange={(event) =>
                          updateOption(
                            index,
                            "optionText",
                            event.target.value
                          )
                        }
                      />

                      <FormControlLabel
                        control={
                          <Switch
                            checked={option.correct}
                            onChange={(event) =>
                              updateOption(
                                index,
                                "correct",
                                event.target.checked
                              )
                            }
                          />
                        }
                        label="Correct"
                      />

                      <Button
                        color="error"
                        onClick={() =>
                          removeOption(index)
                        }
                        disabled={form.options.length <= 2}
                      >
                        Remove
                      </Button>
                    </Stack>
                  ))}
                </Stack>

                <Button
                  sx={{ mt: 1 }}
                  onClick={addOption}
                  startIcon={<AddIcon />}
                >
                  Add Option
                </Button>
              </Box>
            )}

            {form.questionType === "TRUE_FALSE" && (
              <FormControl fullWidth>
                <InputLabel>Correct Answer</InputLabel>

                <Select
                  label="Correct Answer"
                  value={form.correctAnswer.toLowerCase()}
                  onChange={(event) =>
                    updateForm(
                      "correctAnswer",
                      event.target.value
                    )
                  }
                >
                  <MenuItem value="true">True</MenuItem>
                  <MenuItem value="false">False</MenuItem>
                </Select>
              </FormControl>
            )}

            {(form.questionType === "SHORT_ANSWER" ||
              form.questionType === "DESCRIPTIVE") && (
              <TextField
                label={
                  form.questionType === "SHORT_ANSWER"
                    ? "Expected Answer"
                    : "Model Answer (Optional)"
                }
                fullWidth
                multiline
                minRows={2}
                value={form.correctAnswer}
                onChange={(event) =>
                  updateForm(
                    "correctAnswer",
                    event.target.value
                  )
                }
              />
            )}

            <TextField
              label="Explanation (Optional)"
              fullWidth
              multiline
              minRows={2}
              value={form.explanation}
              onChange={(event) =>
                updateForm(
                  "explanation",
                  event.target.value
                )
              }
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => void handleSave()}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingQuestion
                ? "Update Question"
                : "Create Question"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() =>
          setSnackbar((previous) => ({
            ...previous,
            open: false,
          }))
        }
      >
        <Alert
          severity={snackbar.severity}
          onClose={() =>
            setSnackbar((previous) => ({
              ...previous,
              open: false,
            }))
          }
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
