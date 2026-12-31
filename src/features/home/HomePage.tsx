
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
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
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
    tag: "ACCESS CONTROL",
  },
  {
    icon: <QuizRoundedIcon />,
    title: "Question and Subject Management",
    description:
      "Organize subjects and maintain question collections to prepare and manage online examinations more efficiently.",
    tag: "QUESTION BANK",
  },
  {
    icon: <AssignmentRoundedIcon />,
    title: "Examination Management",
    description:
      "Create and organize examinations, manage exam assignments, and coordinate examination activities from one platform.",
    tag: "EXAM CONTROL",
  },
  {
    icon: <AssessmentRoundedIcon />,
    title: "Results Management",
    description:
      "Access examination results and review student performance through a centralized results management system.",
    tag: "PERFORMANCE",
  },
  {
    icon: <VideocamRoundedIcon />,
    title: "Webcam Monitoring",
    description:
      "Use webcam-based proctoring features during examinations where webcam monitoring is enabled and consented to.",
    tag: "WEBCAM",
  },
  {
    icon: <ScreenShareRoundedIcon />,
    title: "Screen Monitoring and Recording",
    description:
      "Support online exam monitoring with screen-sharing and recording features when enabled for an examination.",
    tag: "SCREEN SECURITY",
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
  fontWeight: 900,
  letterSpacing: "-1.5px",
  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
  lineHeight: 1.18,
};

const eyebrow = {
  color: primary,
  fontWeight: 900,
  letterSpacing: 2,
  fontSize: "0.76rem",
};

const cardHover = {
  transition: "all .3s ease",
  "&:hover": {
    transform: "translateY(-7px)",
    borderColor: "#93c5fd",
    boxShadow: "0 22px 45px rgba(37,99,235,.12)",
  },
};

function HomePage() {
  return (
    <Box
      id="top"
      sx={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        overflow: "hidden",
        color: navy,
        "& *": { boxSizing: "border-box" },
        scrollBehavior: "smooth",
        "& a": { scrollMarginTop: "100px" },
      }}
    >
      {/* NAVIGATION */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "rgba(255,255,255,.92)",
          backdropFilter: "blur(20px)",
          color: navy,
          borderBottom: "1px solid #e8edf5",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 78 },
              justifyContent: "space-between",
            }}
          >
            <Stack direction="row" spacing={1.3} style={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 43,
                  height: 43,
                  borderRadius: 2.5,
                  background: "linear-gradient(135deg,#2563eb,#173e80)",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  boxShadow: "0 7px 18px rgba(37,99,235,.25)",
                }}
              >
                <SecurityRoundedIcon />
              </Box>

              <Typography
                sx={{
                  fontWeight: 950,
                  fontSize: "1.5rem",
                  letterSpacing: "-1px",
                }}
              >
                ExamGuard
                <Box component="span" sx={{ color: primary }}>
                  .
                </Box>
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 1.5, md: 3.5 }}
              style={{ alignItems: "center" }}
            >
              {[
                { label: "Features", href: "#features" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  sx={{
                    display: { xs: "none", md: "block" },
                    color: muted,
                    textDecoration: "none",
                    fontSize: ".9rem",
                    fontWeight: 700,
                    transition: ".2s",
                    "&:hover": { color: primary },
                  }}
                >
                  {item.label}
                </Box>
              ))}

              <Button
                component={Link}
                to="/login"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  borderRadius: 2.5,
                  px: { xs: 2, md: 3 },
                  py: 1.2,
                  fontWeight: 800,
                  textTransform: "none",
                  background: "linear-gradient(135deg,#2563eb,#1746a2)",
                  boxShadow: "0 6px 18px rgba(37,99,235,.22)",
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
              "radial-gradient(ellipse at 80% 15%,rgba(59,130,246,.18),transparent 35%),radial-gradient(ellipse at 10% 90%,rgba(96,165,250,.12),transparent 35%),linear-gradient(135deg,#f8fbff 0%,#edf4ff 55%,#ffffff 100%)",
            py: { xs: 8, md: 13 },
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 420,
              height: 420,
              borderRadius: "50%",
              border: "1px solid rgba(37,99,235,.08)",
              top: -220,
              right: -100,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: "50%",
              border: "1px solid rgba(37,99,235,.08)",
              bottom: -180,
              left: "35%",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative" }}>
            <Grid container spacing={{ xs: 6, md: 7 }} style={{ alignItems: "center" }}>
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
                      py: 0.9,
                      width: "fit-content",
                    }}
                  >
                    <AutoAwesomeRoundedIcon
                      sx={{ color: primary, fontSize: 18 }}
                    />
                    <Typography sx={eyebrow}>
                      SMARTER ONLINE EXAMINATIONS
                    </Typography>
                  </Box>

                  <Typography
                    component="h1"
                    sx={{
                      fontWeight: 950,
                      color: navy,
                      fontSize: {
                        xs: "2.7rem",
                        sm: "3.4rem",
                        md: "4.05rem",
                      },
                      letterSpacing: "-2.8px",
                      lineHeight: 1.1,
                    }}
                  >
                    A Smarter Way to Manage{" "}
                    <Box
                      component="span"
                      sx={{
                        background: "linear-gradient(90deg,#2563eb,#06b6d4)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Online Examinations.
                    </Box>
                  </Typography>

                  <Typography
                    sx={{
                      color: muted,
                      fontSize: { xs: "1rem", md: "1.12rem" },
                      lineHeight: 1.9,
                      maxWidth: 550,
                    }}
                  >
                    Organize examinations, manage questions and users, provide
                    student exam access, review results, and support online
                    exam monitoring â€” all in one platform.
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
                        fontWeight: 850,
                        background: "linear-gradient(135deg,#2563eb,#1746a2)",
                        boxShadow: "0 12px 28px rgba(37,99,235,.25)",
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
                        px: 3.5,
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
                    style={{ alignItems: "center" }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{ color: "#16a34a", fontSize: 20 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ color: "#475569", fontWeight: 600 }}
                    >
                      Examination management and online proctoring in one
                      platform.
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              {/* DASHBOARD PREVIEW */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    position: "relative",
                    p: { xs: 1.2, md: 2.2 },
                    borderRadius: 5,
                    background:
                      "linear-gradient(145deg,#dbeafe,#eff6ff,#dbeafe)",
                    border: "1px solid #dbeafe",
                  }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 4,
                      overflow: "hidden",
                      border: "1px solid #dbe5f4",
                      boxShadow: "0 30px 70px rgba(15,40,85,.17)",
                    }}
                  >
                    <Box
                      sx={{
                        px: 2.5,
                        py: 2,
                        borderBottom: "1px solid #edf1f7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <Stack direction="row" spacing={1.2} style={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: 2,
                            background: "linear-gradient(135deg,#2563eb,#173e80)",
                            display: "grid",
                            placeItems: "center",
                            color: "white",
                          }}
                        >
                          <SecurityRoundedIcon sx={{ fontSize: 19 }} />
                        </Box>
                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: ".95rem",
                              color: navy,
                            }}
                          >
                            ExamGuard
                          </Typography>
                          <Typography
                            sx={{ color: muted, fontSize: ".67rem" }}
                          >
                            EXAMINATION PORTAL
                          </Typography>
                        </Box>
                      </Stack>

                      <Box
                        sx={{
                          px: 1.3,
                          py: 0.6,
                          borderRadius: 2,
                          backgroundColor: "#ecfdf5",
                          color: "#15803d",
                          display: "flex",
                          alignItems: "center",
                          gap: 0.6,
                        }}
                      >
                        <LockRoundedIcon sx={{ fontSize: 13 }} />
                        <Typography
                          sx={{ fontSize: ".68rem", fontWeight: 800 }}
                        >
                          SECURE
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        p: { xs: 2, sm: 3 },
                        backgroundColor: "#f7f9fd",
                      }}
                    >
                      <Stack
                        direction="row"
                        style={{ justifyContent: "space-between", alignItems: "center" }}
                        sx={{ mb: 2.5 }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: "1.2rem",
                              color: navy,
                            }}
                          >
                            Dashboard Overview
                          </Typography>
                          <Typography
                            sx={{ color: muted, fontSize: ".8rem" }}
                          >
                            Your examination workspace
                          </Typography>
                        </Box>
                        <DashboardRoundedIcon
                          sx={{ color: "#94a3b8", fontSize: 28 }}
                        />
                      </Stack>

                      <Grid container spacing={1.5}>
                        {[
                          {
                            title: "Examinations",
                            value: "Manage",
                            icon: <AssignmentRoundedIcon />,
                            color: "#2563eb",
                            bg: "#dbeafe",
                          },
                          {
                            title: "Questions",
                            value: "Organize",
                            icon: <QuizRoundedIcon />,
                            color: "#7c3aed",
                            bg: "#ede9fe",
                          },
                          {
                            title: "Students",
                            value: "Access",
                            icon: <GroupsRoundedIcon />,
                            color: "#0891b2",
                            bg: "#cffafe",
                          },
                          {
                            title: "Results",
                            value: "Review",
                            icon: <AssessmentRoundedIcon />,
                            color: "#16a34a",
                            bg: "#dcfce7",
                          },
                        ].map((item) => (
                          <Grid key={item.title} size={{ xs: 6 }}>
                            <Card
                              elevation={0}
                              sx={{
                                height: "100%",
                                border: "1px solid #e7edf5",
                                borderRadius: 3,
                                backgroundColor: "#ffffff",
                              }}
                            >
                              <CardContent
                                sx={{
                                  p: 2,
                                  "&:last-child": { pb: 2 },
                                }}
                              >
                                <Box
                                  sx={{
                                    width: 37,
                                    height: 37,
                                    borderRadius: 2,
                                    backgroundColor: item.bg,
                                    color: item.color,
                                    display: "grid",
                                    placeItems: "center",
                                    mb: 1.2,
                                  }}
                                >
                                  {item.icon}
                                </Box>
                                <Typography
                                  sx={{
                                    color: muted,
                                    fontSize: ".76rem",
                                    fontWeight: 600,
                                  }}
                                >
                                  {item.title}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontWeight: 850,
                                    color: navy,
                                    fontSize: ".94rem",
                                  }}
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
                          p: 2.2,
                          border: "1px solid #e7edf5",
                          borderRadius: 3,
                        }}
                      >
                        <Stack
                          direction="row"
                          style={{ justifyContent: "space-between", alignItems: "center" }}
                        >
                          <Typography
                            sx={{ fontWeight: 850, color: navy }}
                          >
                            Platform Capabilities
                          </Typography>
                          <TrendingUpRoundedIcon sx={{ color: primary }} />
                        </Stack>

                        {[
                          "Question Management",
                          "Examination Management",
                          "Online Proctoring",
                        ].map((label, index) => (
                          <Box key={label} sx={{ mt: 1.8 }}>
                            <Stack
                              direction="row"
                              style={{ justifyContent: "space-between", alignItems: "center" }}
                            >
                              <Typography
                                sx={{
                                  fontSize: ".76rem",
                                  color: muted,
                                  fontWeight: 600,
                                }}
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
                                overflow: "hidden",
                              }}
                            >
                              <Box
                                sx={{
                                  width: `${95 - index * 10}%`,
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

                  {/* FLOATING CARD */}
                  <Box
                    sx={{
                      position: "absolute",
                      right: { xs: -4, md: -22 },
                      bottom: { xs: 18, md: 32 },
                      background: "#ffffff",
                      border: "1px solid #e5eaf3",
                      borderRadius: 3,
                      p: 1.7,
                      boxShadow: "0 15px 35px rgba(15,40,85,.16)",
                      display: "flex",
                      gap: 1.3,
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
                        sx={{ fontWeight: 850, fontSize: ".8rem" }}
                      >
                        Exam Management
                      </Typography>
                      <Typography
                        sx={{ color: muted, fontSize: ".68rem" }}
                      >
                        One centralized platform
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            {/* TRUST STRIP */}
            <Box
              sx={{
                mt: { xs: 7, md: 10 },
                pt: 3,
                borderTop: "1px solid #dbe5f4",
              }}
            >
              <Grid container spacing={3}>
                {[
                  {
                    icon: <SecurityRoundedIcon />,
                    label: "Secure Exam Access",
                  },
                  {
                    icon: <QuizRoundedIcon />,
                    label: "Question Management",
                  },
                  {
                    icon: <VideocamRoundedIcon />,
                    label: "Online Proctoring",
                  },
                  {
                    icon: <AssessmentRoundedIcon />,
                    label: "Results Management",
                  },
                ].map((item) => (
                  <Grid key={item.label} size={{ xs: 6, md: 3 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      style={{ alignItems: "center", justifyContent: "center" }}
                    >
                      <Box sx={{ color: primary, display: "flex" }}>
                        {item.icon}
                      </Box>
                      <Typography
                        sx={{
                          color: "#475569",
                          fontSize: { xs: ".72rem", sm: ".82rem" },
                          fontWeight: 750,
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Container>
        </Box>

        {/* ABOUT */}
        <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="md">
            <Stack
              spacing={2.5}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center" }}
            >
              <Typography sx={eyebrow}>ABOUT EXAMGUARD</Typography>

              <Typography component="h2" sx={sectionHeading}>
                One Platform for Your Online Examination Activities
              </Typography>

              <Typography
                sx={{
                  color: muted,
                  lineHeight: 2,
                  fontSize: { xs: ".98rem", md: "1.06rem" },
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
          sx={{
            py: { xs: 8, md: 12 },
            background:
              "linear-gradient(180deg,#f7faff 0%,#f1f6ff 100%)",
          }}
        >
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center", mb: 7 }}
            >
              <Typography sx={eyebrow}>PLATFORM FEATURES</Typography>

              <Typography component="h2" sx={sectionHeading}>
                Everything You Need to Manage Exams
              </Typography>

              <Typography
                sx={{ color: muted, maxWidth: 650, lineHeight: 1.9 }}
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
                      border: "1px solid #e4eaf4",
                      borderRadius: 4,
                      backgroundColor: "#ffffff",
                      ...cardHover,
                    }}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                      <Stack
                        direction="row"
                        style={{ alignItems: "center", justifyContent: "space-between" }}
                        sx={{ mb: 3 }}
                      >
                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: 3,
                            display: "grid",
                            placeItems: "center",
                            color: "white",
                            background:
                              index % 2 === 0
                                ? "linear-gradient(135deg,#2563eb,#38bdf8)"
                                : "linear-gradient(135deg,#1746a2,#6366f1)",
                            boxShadow: "0 9px 20px rgba(37,99,235,.17)",
                            "& svg": { fontSize: 30 },
                          }}
                        >
                          {feature.icon}
                        </Box>

                        <Typography
                          sx={{
                            color: "#94a3b8",
                            fontSize: ".62rem",
                            fontWeight: 900,
                            letterSpacing: 1,
                          }}
                        >
                          {feature.tag}
                        </Typography>
                      </Stack>

                      <Typography
                        component="h3"
                        sx={{
                          fontWeight: 850,
                          color: navy,
                          fontSize: "1.13rem",
                          mb: 1.5,
                        }}
                      >
                        {feature.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: muted,
                          lineHeight: 1.85,
                          fontSize: ".92rem",
                        }}
                      >
                        {feature.description}
                      </Typography>

                      <Box
                        sx={{
                          mt: 2.5,
                          width: 35,
                          height: 3,
                          borderRadius: 3,
                          background:
                            "linear-gradient(90deg,#2563eb,#38bdf8)",
                        }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* PROCTORING */}
        <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Grid container spacing={6} style={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack spacing={2.5}>
                  <Typography sx={eyebrow}>
                    ONLINE EXAM PROCTORING
                  </Typography>

                  <Typography component="h2" sx={sectionHeading}>
                    Support a More Monitored Online Exam Experience
                  </Typography>

                  <Typography sx={{ color: muted, lineHeight: 1.95 }}>
                    Online examinations can require additional monitoring.
                    ExamGuard includes proctoring capabilities that support
                    webcam monitoring and screen-sharing or recording during
                    examinations where these features are enabled.
                  </Typography>

                  <Typography sx={{ color: muted, lineHeight: 1.95 }}>
                    These tools help institutions manage online examination
                    sessions and review available proctoring information as
                    part of their examination process.
                  </Typography>

                  <Stack spacing={1.5} sx={{ pt: 1 }}>
                    {[
                      "Webcam monitoring with participant consent",
                      "Screen sharing for supported examinations",
                      "Recording and review capabilities",
                    ].map((item) => (
                      <Stack
                        key={item}
                        direction="row"
                        spacing={1.2}
                        style={{ alignItems: "center" }}
                      >
                        <CheckCircleRoundedIcon
                          sx={{ color: "#16a34a", fontSize: 20 }}
                        />
                        <Typography
                          sx={{
                            color: "#334155",
                            fontWeight: 650,
                            fontSize: ".92rem",
                          }}
                        >
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    background:
                      "radial-gradient(circle at top right,rgba(59,130,246,.35),transparent 35%),linear-gradient(145deg,#101c35,#173e80)",
                    borderRadius: 5,
                    p: { xs: 2.5, sm: 3.5 },
                    boxShadow: "0 25px 60px rgba(16,28,53,.2)",
                  }}
                >
                  <Stack
                    direction="row"
                    style={{ justifyContent: "space-between", alignItems: "center" }}
                    sx={{ mb: 3 }}
                  >
                    <Typography
                      sx={{ color: "white", fontWeight: 850, fontSize: "1.1rem" }}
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
                      <Typography
                        sx={{ fontSize: ".72rem", fontWeight: 750 }}
                      >
                        FEATURE OVERVIEW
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
                        transition: ".25s ease",
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,.13)",
                        },
                      }}
                    >
                      <CardContent
                        sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}
                      >
                        <Stack
                          direction="row"
                          spacing={2}
                          style={{ alignItems: "center" }}
                        >
                          <Box
                            sx={{
                              width: 50,
                              height: 50,
                              borderRadius: 2.5,
                              display: "grid",
                              placeItems: "center",
                              backgroundColor: "rgba(96,165,250,.18)",
                              color: "#93c5fd",
                              flexShrink: 0,
                              "& svg": { fontSize: 28 },
                            }}
                          >
                            {item.icon}
                          </Box>

                          <Box>
                            <Typography sx={{ fontWeight: 850 }}>
                              {item.title}
                            </Typography>
                            <Typography
                              sx={{
                                color: "#cbd5e1",
                                mt: 0.5,
                                lineHeight: 1.7,
                                fontSize: ".85rem",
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
          sx={{
            py: { xs: 8, md: 12 },
            backgroundColor: "#f7faff",
          }}
        >
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center", mb: 7 }}
            >
              <Typography sx={eyebrow}>HOW IT WORKS</Typography>

              <Typography component="h2" sx={sectionHeading}>
                A Structured Approach to Online Examinations
              </Typography>

              <Typography sx={{ color: muted, maxWidth: 650, lineHeight: 1.9 }}>
                From examination preparation to student participation and
                results review, bring every important step together.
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
                      border: "1px solid #e4eaf4",
                      borderRadius: 4,
                      backgroundColor: "#ffffff",
                      ...cardHover,
                    }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Stack
                        direction="row"
                        style={{ justifyContent: "space-between", alignItems: "center" }}
                        sx={{ mb: 3 }}
                      >
                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 3,
                            backgroundColor: "#dbeafe",
                            color: primary,
                            "& svg": { fontSize: 31 },
                          }}
                        >
                          {step.icon}
                        </Box>

                        <Typography
                          sx={{
                            fontWeight: 950,
                            fontSize: "2.5rem",
                            letterSpacing: "-2px",
                            color: "#dbeafe",
                          }}
                        >
                          {step.number}
                        </Typography>
                      </Stack>

                      <Typography
                        sx={{
                          fontWeight: 850,
                          color: navy,
                          fontSize: "1.12rem",
                          mb: 1.5,
                        }}
                      >
                        {step.title}
                      </Typography>

                      <Typography
                        sx={{ color: muted, lineHeight: 1.9, fontSize: ".92rem" }}
                      >
                        {step.description}
                      </Typography>

                      {index < 2 && (
                        <Typography
                          sx={{
                            mt: 3,
                            color: primary,
                            fontWeight: 850,
                            fontSize: ".75rem",
                            letterSpacing: 1,
                          }}
                        >
                          NEXT STEP â†’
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
        <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Stack
              spacing={2}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center", mb: 7 }}
            >
              <Typography sx={eyebrow}>WHO CAN USE EXAMGUARD?</Typography>

              <Typography component="h2" sx={sectionHeading}>
                Designed for Examination Participants
              </Typography>

              <Typography
                sx={{ color: muted, maxWidth: 650, lineHeight: 1.9 }}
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
                      border: "1px solid #e4eaf4",
                      borderRadius: 4,
                      ...cardHover,
                    }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 3,
                          background:
                            "linear-gradient(135deg,#dbeafe,#eff6ff)",
                          color: primary,
                          mb: 3,
                          "& svg": { fontSize: 34 },
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Typography
                        sx={{
                          fontWeight: 850,
                          color: navy,
                          fontSize: "1.12rem",
                          mb: 1.5,
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography sx={{ color: muted, lineHeight: 1.9 }}>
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
            py: { xs: 8, md: 12 },
            background:
              "radial-gradient(circle at 10% 10%,rgba(59,130,246,.2),transparent 30%),linear-gradient(135deg,#101c35,#173e80)",
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={6} style={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography sx={{ ...eyebrow, color: "#93c5fd" }}>
                  WHY EXAMGUARD?
                </Typography>

                <Typography
                  component="h2"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 950,
                    fontSize: { xs: "2.2rem", md: "3rem" },
                    letterSpacing: "-1.7px",
                    lineHeight: 1.18,
                    mt: 2,
                  }}
                >
                  Everything Organized. One Platform.
                </Typography>

                <Typography
                  sx={{ color: "#cbd5e1", lineHeight: 1.95, mt: 2 }}
                >
                  Bring important examination activities together through
                  one structured digital environment.
                </Typography>

                <Box
                  sx={{
                    mt: 4,
                    p: 2.5,
                    borderRadius: 3,
                    border: "1px solid rgba(255,255,255,.15)",
                    backgroundColor: "rgba(255,255,255,.07)",
                  }}
                >
                  <Stack direction="row" spacing={1.5} style={{ alignItems: "center" }}>
                    <VerifiedUserRoundedIcon
                      sx={{ color: "#93c5fd", fontSize: 32 }}
                    />
                    <Box>
                      <Typography
                        sx={{ color: "#ffffff", fontWeight: 850 }}
                      >
                        One Connected Platform
                      </Typography>
                      <Typography
                        sx={{ color: "#cbd5e1", fontSize: ".82rem" }}
                      >
                        Examination activities in one place.
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <Stack spacing={2.5}>
                  {benefits.map((benefit) => (
                    <Stack
                      key={benefit}
                      direction="row"
                      spacing={2}
                      style={{ alignItems: "flex-start" }}
                    >
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: 2,
                          display: "grid",
                          placeItems: "center",
                          backgroundColor: "rgba(96,165,250,.16)",
                          color: "#60a5fa",
                          flexShrink: 0,
                        }}
                      >
                        <CheckCircleRoundedIcon sx={{ fontSize: 20 }} />
                      </Box>

                      <Box sx={{ pt: 0.5 }}>
                        <Typography
                          sx={{
                            color: "#f1f5f9",
                            lineHeight: 1.8,
                            fontWeight: 650,
                          }}
                        >
                          {benefit}
                        </Typography>
                      </Box>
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
          sx={{
            py: { xs: 8, md: 12 },
            backgroundColor: "#f7faff",
          }}
        >
          <Container maxWidth="md">
            <Stack
              spacing={2}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center", mb: 6 }}
            >
              <Typography sx={eyebrow}>
                FREQUENTLY ASKED QUESTIONS
              </Typography>

              <Typography component="h2" sx={sectionHeading}>
                Common Questions About ExamGuard
              </Typography>

              <Typography sx={{ color: muted, lineHeight: 1.9 }}>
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
                  border: "1px solid #e4eaf4",
                  borderRadius: "14px !important",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  "&:before": { display: "none" },
                  transition: ".2s ease",
                  "&.Mui-expanded": {
                    borderColor: "#93c5fd",
                    boxShadow: "0 12px 28px rgba(37,99,235,.08)",
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreRoundedIcon
                      sx={{
                        color: primary,
                        fontSize: 25,
                      }}
                    />
                  }
                  sx={{ px: 3, py: 1.3 }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: navy,
                      fontSize: { xs: ".9rem", md: "1rem" },
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}. {faq.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                  <Typography sx={{ color: muted, lineHeight: 1.95 }}>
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
            py: { xs: 9, md: 12 },
            background:
              "radial-gradient(circle at 90% 10%,rgba(147,197,253,.3),transparent 30%),linear-gradient(135deg,#2563eb,#173e80)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 350,
              height: 350,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.15)",
              top: -180,
              right: -50,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.12)",
              bottom: -130,
              left: -40,
            }}
          />

          <Container maxWidth="md" sx={{ position: "relative" }}>
            <Stack
              spacing={3}
              style={{ alignItems: "center" }}
              sx={{ textAlign: "center" }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.8,
                  borderRadius: 20,
                  border: "1px solid rgba(255,255,255,.25)",
                  backgroundColor: "rgba(255,255,255,.1)",
                  color: "#ffffff",
                }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 17 }} />
                <Typography
                  sx={{
                    fontSize: ".72rem",
                    fontWeight: 850,
                    letterSpacing: 1.5,
                  }}
                >
                  GET STARTED WITH EXAMGUARD
                </Typography>
              </Box>

              <Typography
                component="h2"
                sx={{
                  color: "#ffffff",
                  fontWeight: 950,
                  fontSize: { xs: "2.1rem", md: "3.2rem" },
                  letterSpacing: "-1.8px",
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
                  py: 1.7,
                  borderRadius: 2.5,
                  backgroundColor: "#ffffff",
                  color: "#1746a2",
                  fontWeight: 900,
                  textTransform: "none",
                  boxShadow: "0 10px 25px rgba(15,23,42,.15)",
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
          backgroundColor: "#091326",
          color: "#ffffff",
          pt: 8,
          pb: 3,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack
                direction="row"
                spacing={1.3}
                style={{ alignItems: "center" }}
                sx={{ mb: 2.5 }}
              >
                <Box
                  sx={{
                    width: 43,
                    height: 43,
                    borderRadius: 2.5,
                    background: "linear-gradient(135deg,#2563eb,#38bdf8)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <SecurityRoundedIcon />
                </Box>

                <Typography
                  sx={{
                    fontWeight: 950,
                    fontSize: "1.5rem",
                    letterSpacing: "-1px",
                  }}
                >
                  ExamGuard
                </Typography>
              </Stack>

              <Typography
                sx={{
                  color: "#94a3b8",
                  lineHeight: 1.95,
                  maxWidth: 430,
                  fontSize: ".92rem",
                }}
              >
                ExamGuard is an online examination management platform for
                organizing exams, managing questions, reviewing results,
                and supporting online exam monitoring.
              </Typography>
            </Grid>

            <Grid size={{ xs: 6, md: 3 }}>
              <Typography sx={{ fontWeight: 850, mb: 2.5 }}>
                Quick Links
              </Typography>

              <Stack spacing={1.8}>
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
                      fontSize: ".9rem",
                      transition: ".2s",
                      "&:hover": {
                        color: "#60a5fa",
                        pl: 0.5,
                      },
                    }}
                  >
                    {item.label}
                  </Box>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography sx={{ fontWeight: 850, mb: 2.5 }}>
                Contact
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "#94a3b8", mb: 1.5 }}
              >
                Have a question about ExamGuard?
              </Typography>

              <Box
                component="a"
                href="mailto:shubhammalvi002@gmail.com"
                sx={{
                  color: "#93c5fd",
                  textDecoration: "none",
                  fontWeight: 750,
                  overflowWrap: "anywhere",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                shubhammalvi002@gmail.com
              </Box>
            </Grid>
          </Grid>

          <Divider
            sx={{
              borderColor: "rgba(255,255,255,.12)",
              my: 5,
            }}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            style={{ justifyContent: "space-between", alignItems: "center" }}
            spacing={1.5}
          >
            <Typography
              variant="body2"
              sx={{ color: "#94a3b8", textAlign: "center" }}
            >
              Â© {new Date().getFullYear()} ExamGuard. All rights reserved.
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#64748b",
                fontWeight: 650,
                letterSpacing: ".5px",
              }}
            >
              Smarter Online Examinations.
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;




