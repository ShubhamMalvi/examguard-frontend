import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  TextField,
  Typography,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import { requestPasswordReset } from "../../services/authService";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      await requestPasswordReset(email.trim());
      setSuccess(true);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;

        setError(
          typeof message === "string"
            ? message
            : "Unable to process your request. Please try again later."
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
                <EmailOutlinedIcon />
              </Box>

              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#172554" }}
              >
                Forgot Password?
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1 }}
              >
                Enter your registered email address. If an account matches,
                we will send you a password reset link.
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 3 }}>
                If an account exists with that email address, a password
                reset link has been sent. Please check your inbox and spam
                folder.
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Typography
                variant="body2"
                sx={{ mb: 1, fontWeight: 600, color: "#334155" }}
              >
                Email Address
              </Typography>

              <TextField
                fullWidth
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={loading}
                autoComplete="email"
                required
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  py: 1.4,
                  borderRadius: 2,
                  bgcolor: "#1d4ed8",
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: 16,
                  "&:hover": {
                    bgcolor: "#1e40af",
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Send Reset Link"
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