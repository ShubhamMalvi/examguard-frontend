
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { Link } from "react-router-dom";

const features = [
  {
    icon: <SecurityRoundedIcon sx={{ fontSize: 38 }} />,
    title: "Secure Exam Access",
    description:
      "Provide a controlled examination experience with secure access for authorized users.",
  },
  {
    icon: <QuizRoundedIcon sx={{ fontSize: 38 }} />,
    title: "Question Management",
    description:
      "Organize subjects and questions to prepare and manage online examinations.",
  },
  {
    icon: <AssessmentRoundedIcon sx={{ fontSize: 38 }} />,
    title: "Results Management",
    description:
      "Manage examination results and make student performance easier to review.",
  },
  {
    icon: <VisibilityRoundedIcon sx={{ fontSize: 38 }} />,
    title: "Exam Monitoring",
    description:
      "Use proctoring tools to help monitor online examination activity.",
  },
];

function HomePage() {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f8faff" }}>
      {/* Navigation */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "#ffffff",
          color: "#172554",
          borderBottom: "1px solid #e5eaf3",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, color: "#1746a2" }}
            >
              ExamGuard
            </Typography>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                backgroundColor: "#1746a2",
                borderRadius: 2,
                px: 3,
                py: 1,
                textTransform: "none",
                fontWeight: 700,
                "&:hover": {
                  backgroundColor: "#12377f",
                },
              }}
            >
              Login
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 55%, #e0eaff 100%)",
          py: { xs: 9, md: 14 },
        }}
      >
        <Container maxWidth="lg">
          <Stack
            spacing={3}
            sx={{
              maxWidth: 780,
              mx: "auto",
              textAlign: "center",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#1746a2",
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              SMARTER ONLINE EXAMINATIONS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "#14213d",
                fontSize: { xs: "2.4rem", md: "3.8rem" },
                lineHeight: 1.15,
              }}
            >
              Smarter Online Examinations with ExamGuard
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: "#64748b",
                fontWeight: 400,
                lineHeight: 1.8,
                maxWidth: 680,
                mx: "auto",
              }}
            >
              Simplify examination management with a platform designed to
              manage exams, questions, users, results, and online exam
              monitoring.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                pt: 2,
                justifyContent: "center",
              }}
            >
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  backgroundColor: "#1746a2",
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": {
                    backgroundColor: "#12377f",
                  },
                }}
              >
                Get Started
              </Button>

              <Button
                href="#features"
                variant="outlined"
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 700,
                  borderColor: "#1746a2",
                  color: "#1746a2",
                }}
              >
                Explore Features
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Features Section */}
      <Box id="features" sx={{ py: { xs: 8, md: 11 } }}>
        <Container maxWidth="lg">
          <Stack spacing={2} sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#1746a2",
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              OUR FEATURES
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: "#14213d",
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.7rem" },
              }}
            >
              Everything You Need to Manage Exams
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#64748b",
                maxWidth: 650,
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              ExamGuard brings essential examination management tools
              together in one platform.
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
              },
              gap: 3,
            }}
          >
            {features.map((feature) => (
              <Card
                key={feature.title}
                elevation={0}
                sx={{
                  height: "100%",
                  border: "1px solid #e5eaf3",
                  borderRadius: 3,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 12px 30px rgba(23, 70, 162, 0.10)",
                    borderColor: "#b8cdf7",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 2,
                      backgroundColor: "#eaf1ff",
                      color: "#1746a2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 3,
                    }}
                  >
                    {feature.icon}
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: "#14213d",
                      mb: 1.5,
                    }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#64748b",
                      lineHeight: 1.8,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box
        sx={{
          backgroundColor: "#1746a2",
          py: { xs: 7, md: 9 },
        }}
      >
        <Container maxWidth="md">
          <Stack spacing={3} sx={{ textAlign: "center" }}>
            <Typography
              variant="h3"
              sx={{
                color: "#ffffff",
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.7rem" },
              }}
            >
              Ready to Simplify Your Examination Process?
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#dbeafe",
                lineHeight: 1.8,
              }}
            >
              Access ExamGuard and manage your online examination activities
              from one place.
            </Typography>

            <Box>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  backgroundColor: "#ffffff",
                  color: "#1746a2",
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 800,
                  "&:hover": {
                    backgroundColor: "#eaf1ff",
                  },
                }}
              >
                Login to ExamGuard
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          backgroundColor: "#0f1d38",
          py: 3,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="body2"
            sx={{
              color: "#cbd5e1",
              textAlign: "center",
            }}
          >
            © {new Date().getFullYear()} ExamGuard. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
