
import { useEffect, useMemo, useState, type FormEvent } from "react";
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
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  createInstitution,
  getInstitutions,
  updateInstitution,
  updateInstitutionStatus,
  type Institution,
  type InstitutionRequest,
} from "../../services/institutionService";

const emptyForm: InstitutionRequest = {
  name: "",
  code: "",
  email: "",
  phone: "",
  address: "",
};

export default function InstitutionsPage() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingInstitution, setEditingInstitution] =
    useState<Institution | null>(null);
  const [form, setForm] = useState<InstitutionRequest>(emptyForm);

  const [notification, setNotification] = useState<{
    message: string;
    severity: "success" | "error";
  } | null>(null);

  const loadInstitutions = async () => {
    setLoading(true);

    try {
      const data = await getInstitutions();
      setInstitutions(data);
    } catch {
      setNotification({
        message: "Unable to load institutions. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadInstitutions();
  }, []);

  const filteredInstitutions = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return institutions;

    return institutions.filter(
      (institution) =>
        institution.name.toLowerCase().includes(term) ||
        institution.code.toLowerCase().includes(term) ||
        (institution.email ?? "").toLowerCase().includes(term),
    );
  }, [institutions, search]);

  const openCreateDialog = () => {
    setEditingInstitution(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (institution: Institution) => {
    setEditingInstitution(institution);

    setForm({
      name: institution.name,
      code: institution.code,
      email: institution.email ?? "",
      phone: institution.phone ?? "",
      address: institution.address ?? "",
    });

    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (saving) return;

    setDialogOpen(false);
    setEditingInstitution(null);
    setForm(emptyForm);
  };

  const handleFieldChange = (
    field: keyof InstitutionRequest,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.code.trim()) {
      setNotification({
        message: "Institution name and code are required.",
        severity: "error",
      });
      return;
    }

    setSaving(true);

    try {
      const requestData: InstitutionRequest = {
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      };

      if (editingInstitution) {
        await updateInstitution(editingInstitution.id, requestData);

        setNotification({
          message: "Institution updated successfully.",
          severity: "success",
        });
      } else {
        await createInstitution(requestData);

        setNotification({
          message: "Institution created successfully.",
          severity: "success",
        });
      }

      setDialogOpen(false);
      setEditingInstitution(null);
      setForm(emptyForm);

      await loadInstitutions();
    } catch (error: unknown) {
      let message = "Unable to save institution. Please check the details.";

      if (typeof error === "object" && error !== null && "response" in error) {
        const responseData = (
          error as {
            response?: {
              data?: {
                message?: string;
                error?: string;
              };
            };
          }
        ).response?.data;

        message = responseData?.message || responseData?.error || message;
      }

      setNotification({
        message,
        severity: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (institution: Institution) => {
    const nextStatus = !institution.active;

    try {
      await updateInstitutionStatus(institution.id, nextStatus);

      setInstitutions((previous) =>
        previous.map((item) =>
          item.id === institution.id
            ? { ...item, active: nextStatus }
            : item,
        ),
      );

      setNotification({
        message: nextStatus
          ? "Institution activated successfully."
          : "Institution deactivated successfully.",
        severity: "success",
      });
    } catch {
      setNotification({
        message: "Unable to update institution status.",
        severity: "error",
      });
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
            Institution Management
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Create, view, update and manage institutions.
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={openCreateDialog}
          sx={{ alignSelf: { xs: "flex-start", sm: "center" } }}
        >
          Add Institution
        </Button>
      </Stack>

      {/* Search Section */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { sm: "center" },
          }}
        >
          <TextField
            label="Search institutions"
            placeholder="Search by name, code or email"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            size="small"
            sx={{ width: { xs: "100%", sm: 380 } }}
          />

          <Typography color="text.secondary">
            Total institutions: <strong>{institutions.length}</strong>
          </Typography>
        </Stack>
      </Paper>

      {/* Institution Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Institution Name</strong></TableCell>
              <TableCell><strong>Code</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Phone</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <CircularProgress size={30} />
                  <Typography sx={{ mt: 1 }} color="text.secondary">
                    Loading institutions...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredInstitutions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">
                    {search
                      ? "No matching institutions found."
                      : "No institutions found. Add your first institution."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredInstitutions.map((institution) => (
                <TableRow key={institution.id} hover>
                  <TableCell>{institution.id}</TableCell>
                  <TableCell>{institution.name}</TableCell>
                  <TableCell>{institution.code}</TableCell>
                  <TableCell>{institution.email || "—"}</TableCell>
                  <TableCell>{institution.phone || "—"}</TableCell>
                  <TableCell>
                    <Chip
                      label={institution.active ? "Active" : "Inactive"}
                      color={institution.active ? "success" : "default"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ justifyContent: "flex-end" }}
                    >
                      <Button
                        size="small"
                        onClick={() => openEditDialog(institution)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="small"
                        color={institution.active ? "error" : "success"}
                        onClick={() => void handleStatusChange(institution)}
                      >
                        {institution.active ? "Deactivate" : "Activate"}
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add / Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle>
            {editingInstitution ? "Edit Institution" : "Add Institution"}
          </DialogTitle>

          <DialogContent>
            <Stack spacing={2.5} sx={{ pt: 1 }}>
              <TextField
                label="Institution Name"
                value={form.name}
                onChange={(event) =>
                  handleFieldChange("name", event.target.value)
                }
                required
                fullWidth
              />

              <TextField
                label="Institution Code"
                value={form.code}
                onChange={(event) =>
                  handleFieldChange("code", event.target.value)
                }
                required
                fullWidth
                helperText="Use letters, numbers, hyphens or underscores."
              />

              <TextField
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) =>
                  handleFieldChange("email", event.target.value)
                }
                fullWidth
              />

              <TextField
                label="Phone"
                value={form.phone}
                onChange={(event) =>
                  handleFieldChange("phone", event.target.value)
                }
                fullWidth
              />

              <TextField
                label="Address"
                value={form.address}
                onChange={(event) =>
                  handleFieldChange("address", event.target.value)
                }
                multiline
                rows={3}
                fullWidth
              />
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={closeDialog} disabled={saving}>
              Cancel
            </Button>

            <Button type="submit" variant="contained" disabled={saving}>
              {saving
                ? "Saving..."
                : editingInstitution
                  ? "Update Institution"
                  : "Create Institution"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Notifications */}
      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={4000}
        onClose={() => setNotification(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        {notification ? (
          <Alert
            severity={notification.severity}
            onClose={() => setNotification(null)}
            variant="filled"
          >
            {notification.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
}
