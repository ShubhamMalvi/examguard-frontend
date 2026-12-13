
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
  Tooltip,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import MenuBookIcon from "@mui/icons-material/MenuBook";

import subjectService, {
  type Subject,
  type SubjectRequest,
} from "../../services/subjectService";

import {
  getInstitutions,
  type Institution,
} from "../../services/institutionService";

interface FormData {
  institutionId: number | "";
  name: string;
  code: string;
  description: string;
}

const initialForm: FormData = {
  institutionId: "",
  name: "",
  code: "",
  description: "",
};

function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [institutions, setInstitutions] = useState<Institution[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [form, setForm] = useState<FormData>(initialForm);

  const [search, setSearch] = useState("");
  const [institutionFilter, setInstitutionFilter] = useState<number | "all">(
    "all"
  );
  const [statusFilter, setStatusFilter] = useState("all");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [subjectData, institutionData] = await Promise.all([
        subjectService.getAll(),
        getInstitutions(),
      ]);

      setSubjects(subjectData);
      setInstitutions(institutionData);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Unable to load subjects. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const filteredSubjects = useMemo(() => {
    return subjects.filter((subject) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        subject.name.toLowerCase().includes(searchValue) ||
        subject.code.toLowerCase().includes(searchValue) ||
        (subject.institutionName || "").toLowerCase().includes(searchValue);

      const matchesInstitution =
        institutionFilter === "all" ||
        subject.institutionId === institutionFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && subject.active) ||
        (statusFilter === "inactive" && !subject.active);

      return matchesSearch && matchesInstitution && matchesStatus;
    });
  }, [subjects, search, institutionFilter, statusFilter]);

  const activeCount = subjects.filter((subject) => subject.active).length;
  const inactiveCount = subjects.length - activeCount;

  const openCreateDialog = () => {
    setEditingSubject(null);
    setForm(initialForm);
    setDialogOpen(true);
  };

  const openEditDialog = (subject: Subject) => {
    setEditingSubject(subject);

    setForm({
      institutionId: subject.institutionId,
      name: subject.name,
      code: subject.code,
      description: subject.description || "",
    });

    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (saving) return;

    setDialogOpen(false);
    setEditingSubject(null);
    setForm(initialForm);
  };

  const handleSave = async () => {
    if (!form.institutionId || !form.name.trim() || !form.code.trim()) {
      setError(
        "Institution, subject name and subject code are required."
      );
      return;
    }

    const payload: SubjectRequest = {
      institutionId: Number(form.institutionId),
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      description: form.description.trim(),
    };

    setSaving(true);
    setError("");

    try {
      if (editingSubject) {
        await subjectService.update(editingSubject.id, payload);
        setSuccess("Subject updated successfully.");
      } else {
        await subjectService.create(payload);
        setSuccess("Subject created successfully.");
      }

      setDialogOpen(false);
      setEditingSubject(null);
      setForm(initialForm);

      await loadData();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Unable to save subject. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (subject: Subject) => {
    try {
      await subjectService.updateStatus(subject.id, !subject.active);

      setSuccess(
        subject.active
          ? "Subject deactivated successfully."
          : "Subject activated successfully."
      );

      await loadData();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Unable to update subject status."
      );
    }
  };

  return (
    <Box>
      {/* Page Header */}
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
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Subject Management
          </Typography>

          <Typography color="text.secondary">
            Manage academic subjects across institutions.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => void loadData()}
            disabled={loading}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreateDialog}
          >
            Add Subject
          </Button>
        </Stack>
      </Stack>

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography color="text.secondary">
              Total Subjects
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {subjects.length}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography color="text.secondary">
              Active Subjects
            </Typography>

            <Typography
              variant="h4"
              color="success.main"
              sx={{ fontWeight: 700 }}
            >
              {activeCount}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography color="text.secondary">
              Inactive Subjects
            </Typography>

            <Typography
              variant="h4"
              color="text.secondary"
              sx={{ fontWeight: 700 }}
            >
              {inactiveCount}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Error Message */}
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search by subject, code or institution..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <SearchIcon
                      sx={{ mr: 1, color: "action.active" }}
                    />
                  ),
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Institution</InputLabel>

              <Select
                label="Institution"
                value={institutionFilter}
                onChange={(event) =>
                  setInstitutionFilter(
                    event.target.value as number | "all"
                  )
                }
              >
                <MenuItem value="all">All Institutions</MenuItem>

                {institutions.map((institution) => (
                  <MenuItem
                    key={institution.id}
                    value={institution.id}
                  >
                    {institution.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>

              <Select
                label="Status"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
              >
                <MenuItem value="all">All Statuses</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Subjects Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Subject</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>Institution</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : filteredSubjects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <MenuBookIcon
                    sx={{
                      fontSize: 40,
                      color: "text.secondary",
                      mb: 1,
                    }}
                  />

                  <Typography color="text.secondary">
                    No subjects found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredSubjects.map((subject) => (
                <TableRow key={subject.id} hover>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>
                      {subject.name}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={subject.code}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell>
                    {subject.institutionName}
                  </TableCell>

                  <TableCell>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        maxWidth: 220,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {subject.description || "—"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={subject.active ? "Active" : "Inactive"}
                      color={subject.active ? "success" : "default"}
                      size="small"
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Stack
                      direction="row"
                      spacing={0}
                      sx={{
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Tooltip title="Edit subject">
                        <IconButton
                          color="primary"
                          onClick={() => openEditDialog(subject)}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>

                      <Tooltip
                        title={
                          subject.active ? "Deactivate" : "Activate"
                        }
                      >
                        <Switch
                          size="small"
                          checked={subject.active}
                          onChange={() =>
                            void handleStatusChange(subject)
                          }
                        />
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Create / Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingSubject ? "Edit Subject" : "Create New Subject"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <FormControl fullWidth required>
              <InputLabel>Institution</InputLabel>

              <Select
                label="Institution"
                value={form.institutionId}
                onChange={(event) =>
                  setForm({
                    ...form,
                    institutionId: event.target.value as number,
                  })
                }
              >
                {institutions.map((institution) => (
                  <MenuItem
                    key={institution.id}
                    value={institution.id}
                  >
                    {institution.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Subject Name"
              fullWidth
              required
              value={form.name}
              onChange={(event) =>
                setForm({
                  ...form,
                  name: event.target.value,
                })
              }
            />

            <TextField
              label="Subject Code"
              fullWidth
              required
              value={form.code}
              onChange={(event) =>
                setForm({
                  ...form,
                  code: event.target.value.toUpperCase(),
                })
              }
              helperText="Letters, numbers, underscores and hyphens only."
            />

            <TextField
              label="Description"
              fullWidth
              multiline
              minRows={3}
              value={form.description}
              onChange={(event) =>
                setForm({
                  ...form,
                  description: event.target.value,
                })
              }
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeDialog} disabled={saving}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={() => void handleSave()}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingSubject
                ? "Update"
                : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Notification */}
      <Snackbar
        open={Boolean(success)}
        autoHideDuration={3500}
        onClose={() => setSuccess("")}
        message={success}
      />
    </Box>
  );
}

export default SubjectsPage;
