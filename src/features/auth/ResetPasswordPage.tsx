import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import LockResetOutlinedIcon from "@mui/icons-material/LockResetOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { resetPassword } from "../../services/authService";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (!token) {
      setError("The password reset link is invalid or missing its token.");
      return;
    }

    if (newPassword.length < 8 || newPassword.length > 100) {
      setError("Password must be between 8 and 100 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await resetPassword(token, newPassword);
      setSuccess(true);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;

        setError(
          typeof message === "string"
            ? message
            : "Unable to reset your password. Your link may have expired or already been used."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #eff6ff 0%, #f8fafc 50%, #e0e7ff 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              mx: "auto",
              mb: 2,
              borderRadius: 3,
              bgcolor: "#1d4ed8",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 20px rgba(29, 78, 216, 0.25)",
            }}
          >
            <SecurityIcon sx={{ fontSize: 36 }} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, color: "#172554" }}>
            ExamGuard
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Advanced Examination Management System
          </Typography>
        </Box>

        <Card
          elevation={0}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: 4,
            boxShadow: "0 15px 40px rgba(15, 23, 42, 0.08)",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "50%",
                  bgcolor: "#eff6ff",
                  color: "#1d4ed8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LockResetOutlinedIcon />
              </Box>

              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#172554" }}
              >
                Reset Your Password
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1 }}
              >
                Create a new password for your ExamGuard account.
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {success ? (
              <>
                <Alert severity="success" sx={{ mb: 3 }}>
                  Your password has been reset successfully. You can now sign
                  in using your new password.
                </Alert>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => navigate("/login", { replace: true })}
                  sx={{
                    py: 1.4,
                    borderRadius: 2,
                    bgcolor: "#1d4ed8",
                    fontWeight: 700,
                    textTransform: "none",
                    fontSize: 16,
                    "&:hover": { bgcolor: "#1e40af" },
                  }}
                >
                  Go to Login
                </Button>
              </>
            ) : (
              <>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Typography
                    variant="body2"
                    sx={{ mb: 1, fontWeight: 600, color: "#334155" }}
                  >
                    New Password
                  </Typography>

                  <TextField
                    fullWidth
                    placeholder="Enter new password"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    disabled={loading || !token}
                    autoComplete="new-password"
                    required
                    sx={{ mb: 3 }}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() =>
                                setShowPassword((previous) => !previous)
                              }
                              edge="end"
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              disabled={loading}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{ mb: 1, fontWeight: 600, color: "#334155" }}
                  >
                    Confirm New Password
                  </Typography>

                  <TextField
                    fullWidth
                    placeholder="Confirm new password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    disabled={loading || !token}
                    autoComplete="new-password"
                    required
                    sx={{ mb: 3 }}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() =>
                                setShowConfirmPassword((previous) => !previous)
                              }
                              edge="end"
                              aria-label={
                                showConfirmPassword
                                  ? "Hide confirm password"
                                  : "Show confirm password"
                              }
                              disabled={loading}
                            >
                              {showConfirmPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mb: 2 }}
                  >
                    Password must contain between 8 and 100 characters.
                  </Typography>

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading || !token}
                    sx={{
                      py: 1.4,
                      borderRadius: 2,
                      bgcolor: "#1d4ed8",
                      fontWeight: 700,
                      textTransform: "none",
                      fontSize: 16,
                      "&:hover": { bgcolor: "#1e40af" },
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      "Reset Password"
                    )}
                  </Button>
                </Box>

                <Box sx={{ mt: 3, textAlign: "center" }}>
                  <Typography
                    component={Link}
                    to="/login"
                    sx={{
                      color: "#1d4ed8",
                      fontWeight: 600,
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    Back to Login
                  </Typography>
                </Box>
              </>
            )}
          </CardContent>
        </Card>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 3, textAlign: "center" }}
        >
          © 2026 ExamGuard. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}