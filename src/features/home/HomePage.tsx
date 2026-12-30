
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import ScreenShareRoundedIcon from "@mui/icons-material/ScreenShareRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { Link } from "react-router-dom";

const primary = "#2563eb";
const navy = "#101c35";
const muted = "#64748b";

const features = [
  {
    icon: <SecurityRoundedIcon />,
    title: "Secure Exam Access",
    description:
      "Provide authorized students with access to their assigned online examinations through a controlled examination process.",
  },
  {
    icon: <QuizRoundedIcon />,
    title: "Question and Subject Management",
    description:
      "Organize subjects and maintain question collections to prepare and manage online examinations more efficiently.",
  },
  {
    icon: <AssignmentRoundedIcon />,
    title: "Examination Management",
    description:
      "Create and organize examinations, manage exam assignments, and coordinate examination activities from one platform.",
  },
  {
    icon: <AssessmentRoundedIcon />,
    title: "Results Management",
    description:
      "Access examination results and review student performance through a centralized results management system.",
  },
  {
    icon: <VideocamRoundedIcon />,
    title: "Webcam Monitoring",
    description:
      "Use webcam-based proctoring features during examinations where webcam monitoring is enabled and consented to.",
  },
  {
    icon: <ScreenShareRoundedIcon />,
    title: "Screen Monitoring and Recording",
    description:
      "Support online exam monitoring with screen-sharing and recording features when enabled for an examination.",
  },
];

const steps = [
  {
    number: "01",
    title: "Organize Your Examination",
    description:
      "Set up subjects, questions, users, and examinations in one centralized platform.",
    icon: <DashboardRoundedIcon />,
  },
  {
    number: "02",
    title: "Give Students Exam Access",
    description:
      "Assign examinations and provide students with access to their scheduled online tests.",
    icon: <AssignmentRoundedIcon />,
  },
  {
    number: "03",
    title: "Monitor and Review",
    description:
      "Use available proctoring features during exams and review examination results afterward.",
    icon: <AssessmentRoundedIcon />,
  },
];

const audiences = [
  {
    icon: <SchoolRoundedIcon />,
    title: "Educational Institutions",
    description:
      "Organize examination activities, manage users, and coordinate online assessments.",
  },
  {
    icon: <GroupsRoundedIcon />,
    title: "Administrators and Teachers",
    description:
      "Manage subjects, questions, examinations, assignments, and available results.",
  },
  {
    icon: <MenuBookRoundedIcon />,
    title: "Students",
    description:
      "Access assigned examinations and participate in online tests through the platform.",
  },
];

const benefits = [
  "Manage important examination activities from one platform.",
  "Keep subjects, questions, users, and exams organized.",
  "Provide students with access to their assigned online tests.",
  "Use available webcam and screen-monitoring features for supported exams.",
  "Review examination results through a centralized system.",
];

const faqs = [
  {
    question: "What is ExamGuard?",
    answer:
      "ExamGuard is an online examination management platform that helps educational institutions organize examinations, manage subjects and questions, assign exams to students, and review examination results.",
  },
  {
    question: "How does ExamGuard help manage online examinations?",
    answer:
      "ExamGuard brings examination-related activities together in one platform, including user management, subject management, question management, exam assignments, examination sessions, and results management.",
  },
  {
    question: "Can teachers create and manage online examinations?",
    answer:
      "ExamGuard provides examination management capabilities for authorized administrators and teachers to organize questions, subjects, examinations, and student assignments.",
  },
  {
    question: "Does ExamGuard support webcam monitoring?",
    answer:
      "Yes. ExamGuard supports webcam-based monitoring during examinations when the feature is enabled. Webcam access requires the participant's permission.",
  },
  {
    question: "Does ExamGuard support screen sharing and recording?",
    answer:
      "Yes. Supported examination sessions can use screen sharing and screen recording features when enabled. Screen sharing requires the participant's permission.",
  },
  {
    question: "Can examination results be reviewed?",
    answer:
      "Yes. ExamGuard includes centralized results management capabilities to help authorized users access and review examination results.",
  },
  {
    question: "Who can use ExamGuard?",
    answer:
      "ExamGuard is designed for educational institutions, authorized administrators, teachers, and students who participate in online examinations.",
  },
];

const sectionHeading = {
  color: navy,
  fontWeight: 800,
  letterSpacing: "-1px",
  fontSize: { xs: "2rem", md: "2.8rem" },
  lineHeight: 1.2,
};

const eyebrow = {
  color: primary,
  fontWeight: 800,
  letterSpacing: 2,
};

function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        overflow: "hidden",
        color: navy,
        "& *": {
          boxSizing: "border-box",
        },
      }}
    >
      {/* NAVIGATION */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "rgba(255,255,255,0.94)",
          backdropFilter: "blur(16px)",
          color: navy,
          borderBottom: "1px solid #e8edf5",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{ minHeight: 76, justifyContent: "space-between" }}
          >
            <Stack
              direction="row"
              spacing={1.2}
              sx={{ alignItems: "center" }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2.5,
                  background: "linear-gradient(135deg,#2563eb,#0f3b9d)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  boxShadow: "0 6px 16px rgba(37,99,235,.25)",
                }}
              >
                <SecurityRoundedIcon />
              </Box>
              <Typography
                variant="h5"
                sx={{ fontWeight: 900, letterSpacing: "-1px" }}
              >
                ExamGuard
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={3}
              sx={{ alignItems: "center" }}
            >
              <Box
                component="a"
                href="#features"
                sx={{
                  display: { xs: "none", md: "block" },
                  color: muted,
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": { color: primary },
                }}
              >
                Features
              </Box>
              <Box
                component="a"
                href="#how-it-works"
                sx={{
                  display: { xs: "none", md: "block" },
                  color: muted,
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": { color: primary },
                }}
              >
                How It Works
              </Box>
              <Box
                component="a"
                href="#faq"
                sx={{
                  display: { xs: "none", md: "block" },
                  color: muted,
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": { color: primary },
                }}
              >
                FAQ
              </Box>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  borderRadius: 2.5,
                  px: 3,
                  py: 1.2,
                  fontWeight: 800,
                  textTransform: "none",
                  background: "linear-gradient(135deg,#2563eb,#1746a2)",
                  boxShadow: "0 5px 15px rgba(37,99,235,.2)",
                  "&:hover": {
                    background: "#1746a2",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Login
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main">
        {/* HERO */}
        <Box
          component="section"
          sx={{
            position: "relative",
            background:
              "radial-gradient(circle at 85% 20%,rgba(59,130,246,.18),transparent 30%),linear-gradient(135deg,#f8fbff 0%,#edf4ff 50%,#ffffff 100%)",
            py: { xs: 8, md: 13 },
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 350,
              height: 350,
              borderRadius: "50%",
              background: "rgba(37,99,235,.05)",
              top: -170,
              left: -100,
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative" }}>
            <Grid
              container
              spacing={6}
              sx={{ alignItems: "center" }}
            >
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack spacing={3}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      backgroundColor: "#dbeafe",
                      border: "1px solid #bfdbfe",
                      borderRadius: 20,
                      px: 2,
                      py: 0.8,
                      width: "fit-content",
                    }}
                  >
                    <VerifiedUserRoundedIcon
                      sx={{ color: primary, fontSize: 18 }}
                    />
                    <Typography sx={{ ...eyebrow, fontSize: 11 }}>
                      SMARTER ONLINE EXAMINATIONS
                    </Typography>
                  </Box>

                  <Typography
                    component="h1"
                    sx={{
                      fontWeight: 900,
                      color: navy,
                      fontSize: { xs: "2.6rem", sm: "3.3rem", md: "3.7rem" },
                      letterSpacing: "-2px",
                      lineHeight: 1.12,
                    }}
                  >
                    Simplify Online Examinations with{" "}
                    <Box
                      component="span"
                      sx={{
                        background: "linear-gradient(90deg,#2563eb,#38bdf8)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      ExamGuard.
                    </Box>
                  </Typography>

                  <Typography
                    sx={{
                      color: muted,
                      fontSize: { xs: "1rem", md: "1.1rem" },
                      lineHeight: 1.9,
                      maxWidth: 550,
                    }}
                  >
                    Organize examinations, manage questions and users, provide
                    student exam access, review results, and support online
                    exam monitoring — all in one platform.
                  </Typography>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                  >
                    <Button
                      component={Link}
                      to="/login"
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        px: 4,
                        py: 1.7,
                        borderRadius: 2.5,
                        textTransform: "none",
                        fontWeight: 800,
                        background: "linear-gradient(135deg,#2563eb,#1746a2)",
                        boxShadow: "0 10px 24px rgba(37,99,235,.24)",
                        "&:hover": {
                          background: "#1746a2",
                          transform: "translateY(-3px)",
                        },
                      }}
                    >
                      Get Started
                    </Button>

                    <Button
                      href="#features"
                      variant="outlined"
                      size="large"
                      endIcon={<PlayCircleOutlineRoundedIcon />}
                      sx={{
                        px: 4,
                        py: 1.7,
                        borderRadius: 2.5,
                        textTransform: "none",
                        fontWeight: 800,
                        borderColor: "#cbd5e1",
                        color: navy,
                        backgroundColor: "#ffffff",
                        "&:hover": {
                          borderColor: primary,
                          backgroundColor: "#eff6ff",
                        },
                      }}
                    >
                      Explore Features
                    </Button>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{ color: "#16a34a", fontSize: 19 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Examination management and online proctoring in one
                      platform.
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              {/* CSS DASHBOARD PREVIEW */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    position: "relative",
                    p: { xs: 1, md: 2 },
                    borderRadius: 5,
                    background: "linear-gradient(135deg,#dbeafe,#eff6ff)",
                  }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 4,
                      overflow: "hidden",
                      border: "1px solid #dbe5f4",
                      boxShadow: "0 25px 65px rgba(15,40,85,.14)",
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        borderBottom: "1px solid #edf1f7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center" }}
                      >
                        <Box
                          sx={{
                            width: 30,
                            height: 30,
                            borderRadius: 1.5,
                            background: primary,
                            display: "grid",
                            placeItems: "center",
                            color: "white",
                          }}
                        >
                          <SecurityRoundedIcon sx={{ fontSize: 18 }} />
                        </Box>
                        <Typography sx={{ fontWeight: 800 }}>
                          ExamGuard
                        </Typography>
                      </Stack>
                      <Typography variant="caption" color="text.secondary">
                        Dashboard Preview
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: { xs: 2, sm: 3 },
                        backgroundColor: "#f8faff",
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: "1.15rem",
                          color: navy,
                        }}
                      >
                        Examination Overview
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Manage your examination activities
                      </Typography>

                      <Grid container spacing={1.5} sx={{ mt: 1 }}>
                        {[
                          {
                            title: "Examinations",
                            value: "Manage",
                            icon: <AssignmentRoundedIcon />,
                            color: "#2563eb",
                          },
                          {
                            title: "Questions",
                            value: "Organize",
                            icon: <QuizRoundedIcon />,
                            color: "#7c3aed",
                          },
                          {
                            title: "Students",
                            value: "Access",
                            icon: <GroupsRoundedIcon />,
                            color: "#0891b2",
                          },
                          {
                            title: "Results",
                            value: "Review",
                            icon: <AssessmentRoundedIcon />,
                            color: "#16a34a",
                          },
                        ].map((item) => (
                          <Grid key={item.title} size={{ xs: 6 }}>
                            <Card
                              elevation={0}
                              sx={{
                                border: "1px solid #e7edf5",
                                borderRadius: 2.5,
                              }}
                            >
                              <CardContent
                                sx={{
                                  p: 2,
                                  "&:last-child": { pb: 2 },
                                }}
                              >
                                <Box sx={{ color: item.color, mb: 1 }}>
                                  {item.icon}
                                </Box>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {item.title}
                                </Typography>
                                <Typography
                                  sx={{ fontWeight: 800, color: navy }}
                                >
                                  {item.value}
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>

                      <Card
                        elevation={0}
                        sx={{
                          mt: 2,
                          p: 2,
                          border: "1px solid #e7edf5",
                          borderRadius: 2.5,
                        }}
                      >
                        <Stack
                          direction="row"
                          sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Typography sx={{ fontWeight: 800 }}>
                            Platform Capabilities
                          </Typography>
                          <TrendingUpRoundedIcon sx={{ color: primary }} />
                        </Stack>

                        {[
                          "Question Management",
                          "Examination Management",
                          "Online Proctoring",
                        ].map((label, index) => (
                          <Box key={label} sx={{ mt: 2 }}>
                            <Stack
                              direction="row"
                              sx={{ justifyContent: "space-between" }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {label}
                              </Typography>
                              <CheckCircleRoundedIcon
                                sx={{ fontSize: 17, color: "#16a34a" }}
                              />
                            </Stack>
                            <Box
                              sx={{
                                mt: 0.7,
                                height: 6,
                                backgroundColor: "#e2e8f0",
                                borderRadius: 5,
                              }}
                            >
                              <Box
                                sx={{
                                  width: `${92 - index * 9}%`,
                                  height: "100%",
                                  borderRadius: 5,
                                  background:
                                    "linear-gradient(90deg,#2563eb,#38bdf8)",
                                }}
                              />
                            </Box>
                          </Box>
                        ))}
                      </Card>
                    </Box>
                  </Card>

                  <Box
                    sx={{
                      position: "absolute",
                      right: { xs: -5, md: -18 },
                      bottom: 30,
                      background: "#ffffff",
                      borderRadius: 3,
                      p: 2,
                      boxShadow: "0 12px 30px rgba(15,40,85,.15)",
                      display: "flex",
                      gap: 1.5,
                      alignItems: "center",
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "#dcfce7",
                        color: "#16a34a",
                        p: 1,
                        borderRadius: 2,
                      }}
                    >
                      <VerifiedUserRoundedIcon />
                    </Box>
                    <Box>
                      <Typography
                        sx={{ fontWeight: 800, fontSize: "0.85rem" }}
                      >
                        Exam Management
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        One centralized platform
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ABOUT */}
        <Box component="section" sx={{ py: { xs: 8, md: 11 } }}>
          <Container maxWidth="md">
            <Stack
              spacing={2.5}
              sx={{ textAlign: "center", alignItems: "center" }}
            >
              <Typography sx={eyebrow}>ABOUT EXAMGUARD</Typography>
              <Typography component="h2" sx={sectionHeading}>
                One Platform for Your Online Examination Activities
              </Typography>
              <Typography
                sx={{
                  color: muted,
                  lineHeight: 1.9,
                  fontSize: "1.05rem",
                }}
              >
                Managing examinations involves more than conducting a test.
                Institutions need to organize academic subjects, prepare
                questions, manage users, assign examinations, and review
                student results. ExamGuard brings these essential activities
                together in a centralized online examination platform.
              </Typography>
              <Typography sx={{ color: muted, lineHeight: 1.9 }}>
                Whether you are organizing an examination or participating in
                an assigned online test, ExamGuard provides a structured
                digital environment for examination activities.
              </Typography>
            </Stack>
          </Container>
        </Box>

        {/* FEATURES */}
        <Box
          component="section"
          id="features"
          sx={{ py: { xs: 8, md: 11 }, backgroundColor: "#f8faff" }}
        >
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              sx={{ textAlign: "center", alignItems: "center", mb: 6 }}
            >
              <Typography sx={eyebrow}>PLATFORM FEATURES</Typography>
              <Typography component="h2" sx={sectionHeading}>
                Everything You Need to Manage Exams
              </Typography>
              <Typography
                sx={{ color: muted, maxWidth: 650, lineHeight: 1.8 }}
              >
                Explore the examination management and online monitoring
                features available in ExamGuard.
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {features.map((feature, index) => (
                <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      border: "1px solid #e5eaf3",
                      borderRadius: 4,
                      transition: "all .25s ease",
                      "&:hover": {
                        transform: "translateY(-7px)",
                        borderColor: "#93c5fd",
                        boxShadow: "0 18px 38px rgba(37,99,235,.11)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3.5 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: 2.5,
                          display: "grid",
                          placeItems: "center",
                          color: "white",
                          background:
                            index % 2 === 0
                              ? "linear-gradient(135deg,#2563eb,#38bdf8)"
                              : "linear-gradient(135deg,#1746a2,#6366f1)",
                          mb: 3,
                          "& svg": { fontSize: 30 },
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography
                        component="h3"
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: navy,
                          mb: 1.5,
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography sx={{ color: muted, lineHeight: 1.85 }}>
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* PROCTORING */}
        <Box component="section" sx={{ py: { xs: 8, md: 11 } }}>
          <Container maxWidth="lg">
            <Grid
              container
              spacing={6}
              sx={{ alignItems: "center" }}
            >
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack spacing={2.5}>
                  <Typography sx={eyebrow}>
                    ONLINE EXAM PROCTORING
                  </Typography>
                  <Typography component="h2" sx={sectionHeading}>
                    Support a More Monitored Online Exam Experience
                  </Typography>
                  <Typography sx={{ color: muted, lineHeight: 1.9 }}>
                    Online examinations can require additional monitoring.
                    ExamGuard includes proctoring capabilities that support
                    webcam monitoring and screen-sharing or recording during
                    examinations where these features are enabled.
                  </Typography>
                  <Typography sx={{ color: muted, lineHeight: 1.9 }}>
                    These tools help institutions manage online examination
                    sessions and review available proctoring information as
                    part of their examination process.
                  </Typography>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    background: "linear-gradient(145deg,#101c35,#173e80)",
                    borderRadius: 5,
                    p: { xs: 2, sm: 3 },
                    boxShadow: "0 25px 60px rgba(16,28,53,.18)",
                  }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 3,
                    }}
                  >
                    <Typography
                      sx={{ color: "white", fontWeight: 800 }}
                    >
                      Proctoring Capabilities
                    </Typography>
                    <Box
                      sx={{
                        color: "#86efac",
                        display: "flex",
                        alignItems: "center",
                        gap: 0.8,
                      }}
                    >
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor: "#4ade80",
                        }}
                      />
                      <Typography variant="caption">
                        Feature overview
                      </Typography>
                    </Box>
                  </Stack>

                  {[
                    {
                      icon: <VideocamRoundedIcon />,
                      title: "Webcam Monitoring",
                      description:
                        "Webcam-based monitoring when enabled and consented to.",
                    },
                    {
                      icon: <ScreenShareRoundedIcon />,
                      title: "Screen Sharing and Recording",
                      description:
                        "Capabilities for supported examination sessions.",
                    },
                    {
                      icon: <VisibilityRoundedIcon />,
                      title: "Proctoring Review",
                      description:
                        "Review available examination monitoring information.",
                    },
                  ].map((item) => (
                    <Card
                      key={item.title}
                      elevation={0}
                      sx={{
                        mb: 2,
                        borderRadius: 3,
                        backgroundColor: "rgba(255,255,255,.08)",
                        border: "1px solid rgba(255,255,255,.13)",
                        color: "white",
                      }}
                    >
                      <CardContent
                        sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}
                      >
                        <Stack
                          direction="row"
                          spacing={2}
                          sx={{ alignItems: "center" }}
                        >
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              display: "grid",
                              placeItems: "center",
                              backgroundColor: "rgba(96,165,250,.18)",
                              color: "#93c5fd",
                              flexShrink: 0,
                              "& svg": { fontSize: 27 },
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 800 }}>
                              {item.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "#cbd5e1",
                                mt: 0.5,
                                lineHeight: 1.6,
                              }}
                            >
                              {item.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* HOW IT WORKS */}
        <Box
          component="section"
          id="how-it-works"
          sx={{ py: { xs: 8, md: 11 }, backgroundColor: "#f8faff" }}
        >
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              sx={{ textAlign: "center", alignItems: "center", mb: 7 }}
            >
              <Typography sx={eyebrow}>HOW IT WORKS</Typography>
              <Typography component="h2" sx={sectionHeading}>
                A Structured Approach to Online Examinations
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {steps.map((step, index) => (
                <Grid key={step.number} size={{ xs: 12, md: 4 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      p: 2,
                      border: "1px solid #e5eaf3",
                      borderRadius: 4,
                      backgroundColor: "#ffffff",
                      transition: ".25s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 16px 35px rgba(37,99,235,.09)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2 }}>
                      <Stack
                        direction="row"
                        sx={{
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 3,
                        }}
                      >
                        <Box
                          sx={{
                            width: 58,
                            height: 58,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 3,
                            backgroundColor: "#dbeafe",
                            color: primary,
                            "& svg": { fontSize: 30 },
                          }}
                        >
                          {step.icon}
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: 900,
                            fontSize: "2.3rem",
                            color: "#dbeafe",
                          }}
                        >
                          {step.number}
                        </Typography>
                      </Stack>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 800, color: navy, mb: 1.5 }}
                      >
                        {step.title}
                      </Typography>
                      <Typography sx={{ color: muted, lineHeight: 1.85 }}>
                        {step.description}
                      </Typography>
                      {index < 2 && (
                        <Typography
                          sx={{
                            mt: 3,
                            color: primary,
                            fontWeight: 700,
                            fontSize: 13,
                          }}
                        >
                          NEXT STEP →
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* AUDIENCE */}
        <Box component="section" sx={{ py: { xs: 8, md: 11 } }}>
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              sx={{ textAlign: "center", alignItems: "center", mb: 6 }}
            >
              <Typography sx={eyebrow}>
                WHO CAN USE EXAMGUARD?
              </Typography>
              <Typography component="h2" sx={sectionHeading}>
                Designed for Examination Participants
              </Typography>
              <Typography
                sx={{ color: muted, maxWidth: 650, lineHeight: 1.8 }}
              >
                ExamGuard brings together the people and activities involved
                in organizing and taking online examinations.
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {audiences.map((item) => (
                <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      p: 2,
                      border: "1px solid #e5eaf3",
                      borderRadius: 4,
                      transition: ".25s ease",
                      "&:hover": {
                        borderColor: "#93c5fd",
                        boxShadow: "0 14px 32px rgba(37,99,235,.09)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2 }}>
                      <Box
                        sx={{
                          width: 62,
                          height: 62,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 3,
                          backgroundColor: "#eaf1ff",
                          color: primary,
                          mb: 3,
                          "& svg": { fontSize: 34 },
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 800, color: navy, mb: 1.5 }}
                      >
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: muted, lineHeight: 1.85 }}>
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* BENEFITS */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 11 },
            background: "linear-gradient(135deg,#101c35,#173e80)",
          }}
        >
          <Container maxWidth="lg">
            <Grid
              container
              spacing={5}
              sx={{ alignItems: "center" }}
            >
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography sx={{ ...eyebrow, color: "#93c5fd" }}>
                  WHY EXAMGUARD?
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 900,
                    fontSize: { xs: "2.1rem", md: "2.9rem" },
                    letterSpacing: "-1px",
                    lineHeight: 1.2,
                    mt: 2,
                  }}
                >
                  Everything Organized. One Platform.
                </Typography>
                <Typography
                  sx={{ color: "#cbd5e1", lineHeight: 1.9, mt: 2 }}
                >
                  Bring important examination activities together through
                  one structured digital environment.
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <Stack spacing={2}>
                  {benefits.map((benefit) => (
                    <Stack
                      key={benefit}
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: "flex-start" }}
                    >
                      <CheckCircleRoundedIcon
                        sx={{ color: "#60a5fa", mt: 0.2 }}
                      />
                      <Typography sx={{ color: "#f1f5f9", lineHeight: 1.8 }}>
                        {benefit}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* FAQ */}
        <Box
          component="section"
          id="faq"
          sx={{ py: { xs: 8, md: 11 }, backgroundColor: "#f8faff" }}
        >
          <Container maxWidth="md">
            <Stack
              spacing={2}
              sx={{
                alignItems: "center",
                textAlign: "center",
                mb: 5,
              }}
            >
              <Typography sx={eyebrow}>
                FREQUENTLY ASKED QUESTIONS
              </Typography>
              <Typography component="h2" sx={sectionHeading}>
                Common Questions About ExamGuard
              </Typography>
              <Typography sx={{ color: muted, lineHeight: 1.8 }}>
                Find answers to common questions about ExamGuard's online
                examination management and proctoring capabilities.
              </Typography>
            </Stack>

            {faqs.map((faq, index) => (
              <Accordion
                key={faq.question}
                disableGutters
                elevation={0}
                sx={{
                  mb: 1.5,
                  border: "1px solid #e5eaf3",
                  borderRadius: "12px !important",
                  overflow: "hidden",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": {
                    borderColor: "#bfdbfe",
                    boxShadow: "0 8px 22px rgba(37,99,235,.06)",
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreRoundedIcon sx={{ color: primary }} />}
                  sx={{ px: 3, py: 1.2 }}
                >
                  <Typography sx={{ fontWeight: 800, color: navy }}>
                    {index + 1}. {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                  <Typography sx={{ color: muted, lineHeight: 1.9 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Container>
        </Box>

        {/* CTA */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            background: "linear-gradient(135deg,#2563eb,#173e80)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.15)",
              top: -150,
              right: -50,
            }}
          />
          <Container maxWidth="md" sx={{ position: "relative" }}>
            <Stack
              spacing={3}
              sx={{ alignItems: "center", textAlign: "center" }}
            >
              <Typography
                component="h2"
                sx={{
                  color: "#ffffff",
                  fontWeight: 900,
                  fontSize: { xs: "2rem", md: "3rem" },
                  letterSpacing: "-1px",
                  lineHeight: 1.2,
                }}
              >
                Ready to Simplify Your Online Examinations?
              </Typography>
              <Typography
                sx={{
                  color: "#dbeafe",
                  lineHeight: 1.9,
                  maxWidth: 600,
                }}
              >
                Bring examination management, student access, results, and
                online monitoring together with ExamGuard.
              </Typography>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  mt: 1,
                  px: 4,
                  py: 1.6,
                  borderRadius: 2.5,
                  backgroundColor: "#ffffff",
                  color: "#1746a2",
                  fontWeight: 900,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#eff6ff",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                Login to ExamGuard
              </Button>
            </Stack>
          </Container>
        </Box>
      </Box>

      {/* FOOTER */}
      <Box
        component="footer"
        sx={{
          backgroundColor: "#0b1428",
          color: "#ffffff",
          pt: 7,
          pb: 3,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack
                direction="row"
                spacing={1.2}
                sx={{ alignItems: "center", mb: 2 }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    background: "linear-gradient(135deg,#2563eb,#38bdf8)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <SecurityRoundedIcon />
                </Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 900 }}
                >
                  ExamGuard
                </Typography>
              </Stack>
              <Typography
                sx={{
                  color: "#94a3b8",
                  lineHeight: 1.9,
                  maxWidth: 430,
                }}
              >
                ExamGuard is an online examination management platform for
                organizing exams, managing questions, reviewing results,
                and supporting online exam monitoring.
              </Typography>
            </Grid>

            <Grid size={{ xs: 6, md: 3 }}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>
                Quick Links
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "Home", href: "#top" },
                  { label: "Features", href: "#features" },
                  { label: "How It Works", href: "#how-it-works" },
                  { label: "FAQs", href: "#faq" },
                ].map((item) => (
                  <Box
                    key={item.label}
                    component="a"
                    href={item.href}
                    sx={{
                      color: "#94a3b8",
                      textDecoration: "none",
                      "&:hover": { color: "#60a5fa" },
                    }}
                  >
                    {item.label}
                  </Box>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 6, md: 4 }}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>
                Contact
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#94a3b8", mb: 1 }}
              >
                Have a question about ExamGuard?
              </Typography>
              <Box
                component="a"
                href="mailto:shubhammalvi002@gmail.com"
                sx={{
                  color: "#93c5fd",
                  textDecoration: "none",
                  fontWeight: 700,
                  overflowWrap: "anywhere",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                shubhammalvi002@gmail.com
              </Box>
            </Grid>
          </Grid>

          <Divider
            sx={{ borderColor: "rgba(255,255,255,.12)", my: 4 }}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
            spacing={1}
          >
            <Typography
              variant="body2"
              sx={{ color: "#94a3b8" }}
            >
              © {new Date().getFullYear()} ExamGuard. All rights reserved.
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748b" }}
            >
              Smarter Online Examinations
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
