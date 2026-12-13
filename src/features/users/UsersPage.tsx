
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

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
  IconButton,
  InputLabel,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Stack,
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

import type { SelectChangeEvent } from "@mui/material/Select";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";

import {
  createUser,
  getUsers,
  updateUser,
  updateUserStatus,
} from "../../services/userService";

import type {
  CreateUserRequest,
  RoleName,
  UpdateUserRequest,
  User,
} from "../../services/userService";

interface UserForm {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  roles: RoleName[];
}

const availableRoles: RoleName[] = [
  "ADMIN",
  "TEACHER",
  "STUDENT",
  "PROCTOR",
];

const emptyForm: UserForm = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  password: "",
  phone: "",
  roles: ["STUDENT"],
};

function getErrorMessage(error: unknown): string {
  const responseData = (
    error as {
      response?: {
        data?: {
          message?: string;
          detail?: string;
          error?: string;
        };
      };
    }
  )?.response?.data;

  return (
    responseData?.message ||
    responseData?.detail ||
    responseData?.error ||
    "Something went wrong. Please try again."
  );
}

function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [form, setForm] = useState<UserForm>(emptyForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return users;
    }

    return users.filter((user) =>
      [
        user.firstName,
        user.lastName ?? "",
        user.username,
        user.email,
        ...user.roles,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [users, search]);

  const openCreateDialog = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setDialogOpen(true);
  };

  const openEditDialog = (user: User) => {
    setEditingUser(user);

    setForm({
      firstName: user.firstName,
      lastName: user.lastName ?? "",
      username: user.username,
      email: user.email,
      password: "",
      phone: user.phone ?? "",
      roles: user.roles,
    });

    setError("");
    setSuccess("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (saving) return;

    setDialogOpen(false);
    setEditingUser(null);
    setForm(emptyForm);
  };

  const handleFieldChange = (
    field: keyof UserForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleRolesChange = (
    event: SelectChangeEvent<RoleName[]>
  ) => {
    setForm((previous) => ({
      ...previous,
      roles: event.target.value as RoleName[],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (form.roles.length === 0) {
      setError("Please select at least one role.");
      return;
    }

    if (!editingUser && form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (editingUser && form.password.length > 0 &&
        (form.password.length < 8 || form.password.length > 72)) {
      setError("Password must contain 8 to 72 characters.");
      return;
    }

    try {
      setSaving(true);

      if (editingUser) {
        const updateData: UpdateUserRequest = {
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          username: form.username.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          roles: form.roles,
        };

        if (form.password.length > 0) {
          updateData.password = form.password;
        }

        await updateUser(editingUser.id, updateData);

        setSuccess("User updated successfully.");
      } else {
        const createData: CreateUserRequest = {
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
          phone: form.phone.trim(),
          roles: form.roles,
        };

        await createUser(createData);

        setSuccess("User created successfully.");
      }

      setDialogOpen(false);
      setEditingUser(null);
      setForm(emptyForm);

      await loadUsers();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (user: User) => {
    const nextStatus = !user.active;

    setError("");
    setSuccess("");

    try {
      await updateUserStatus(user.id, nextStatus);

      setSuccess(
        nextStatus
          ? "User activated successfully."
          : "User deactivated successfully."
      );

      await loadUsers();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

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
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            User Management
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Create, manage and control user accounts and roles.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Refresh users">
            <IconButton
              onClick={() => void loadUsers()}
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
            Add User
          </Button>
        </Stack>
      </Stack>

      {error && !dialogOpen && (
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

      <Paper sx={{ p: 2, mb: 2 }}>
        <TextField
          fullWidth
          placeholder="Search by name, username, email or role..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <SearchIcon
                  sx={{ mr: 1, color: "text.secondary" }}
                />
              ),
            },
          }}
        />
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>User</strong>
              </TableCell>

              <TableCell>
                <strong>Username</strong>
              </TableCell>

              <TableCell>
                <strong>Email</strong>
              </TableCell>

              <TableCell>
                <strong>Roles</strong>
              </TableCell>

              <TableCell>
                <strong>Status</strong>
              </TableCell>

              <TableCell align="right">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={28} sx={{ my: 3 }} />
                </TableCell>
              </TableRow>
            ) : filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography color="text.secondary" sx={{ py: 3 }}>
                    No users found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>
                      {user.firstName} {user.lastName}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      ID: {user.id}
                    </Typography>
                  </TableCell>

                  <TableCell>{user.username}</TableCell>

                  <TableCell>{user.email}</TableCell>

                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={0.5}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                    >
                      {user.roles.map((role) => (
                        <Chip
                          key={role}
                          label={role}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={user.active ? "Active" : "Inactive"}
                      color={user.active ? "success" : "default"}
                      size="small"
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Tooltip title="Edit user">
                      <IconButton
                        color="primary"
                        onClick={() => openEditDialog(user)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>

                    <Button
                      size="small"
                      color={user.active ? "error" : "success"}
                      onClick={() => void handleStatusChange(user)}
                    >
                      {user.active ? "Deactivate" : "Activate"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 2 }}
      >
        Showing {filteredUsers.length} of {users.length} users
      </Typography>

      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle>
            {editingUser ? "Edit User" : "Create New User"}
          </DialogTitle>

          <DialogContent>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="First Name"
                value={form.firstName}
                onChange={(event) =>
                  handleFieldChange("firstName", event.target.value)
                }
                required
                fullWidth
              />

              <TextField
                label="Last Name"
                value={form.lastName}
                onChange={(event) =>
                  handleFieldChange("lastName", event.target.value)
                }
                fullWidth
              />

              <TextField
                label="Username"
                value={form.username}
                onChange={(event) =>
                  handleFieldChange("username", event.target.value)
                }
                required
                fullWidth
              />

              <TextField
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) =>
                  handleFieldChange("email", event.target.value)
                }
                required
                fullWidth
              />

              <TextField
                label={
                  editingUser
                    ? "New Password (optional)"
                    : "Password"
                }
                type="password"
                value={form.password}
                onChange={(event) =>
                  handleFieldChange("password", event.target.value)
                }
                required={!editingUser}
                helperText={
                  editingUser
                    ? "Leave blank to keep the existing password."
                    : "Minimum 8 characters."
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

              <FormControl fullWidth required>
                <InputLabel id="user-roles-label">
                  Roles
                </InputLabel>

                <Select
                  labelId="user-roles-label"
                  multiple
                  value={form.roles}
                  onChange={handleRolesChange}
                  label="Roles"
                  renderValue={(selected) => (
                    <Stack
                      direction="row"
                      spacing={0.5}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                    >
                      {selected.map((role) => (
                        <Chip
                          key={role}
                          label={role}
                          size="small"
                        />
                      ))}
                    </Stack>
                  )}
                >
                  {availableRoles.map((role) => (
                    <MenuItem key={role} value={role}>
                      <ListItemText primary={role} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 2 }}>
            <Button
              onClick={closeDialog}
              disabled={saving}
              color="inherit"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={saving}
            >
              {saving ? (
                <CircularProgress size={22} color="inherit" />
              ) : editingUser ? (
                "Save Changes"
              ) : (
                "Create User"
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}

export default UsersPage;
