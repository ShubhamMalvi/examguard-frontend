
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
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import ScreenShareRoundedIcon from "@mui/icons-material/ScreenShareRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

import { Link } from "react-router-dom";

const features = [
  {
    icon: <SecurityRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Secure Exam Access",
    description:
      "Provide authorized students with access to their assigned online examinations through a controlled examination process.",
  },
  {
    icon: <QuizRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Question and Subject Management",
    description:
      "Organize subjects and maintain question collections to prepare and manage online examinations more efficiently.",
  },
  {
    icon: <AssignmentRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Examination Management",
    description:
      "Create and organize examinations, manage exam assignments, and coordinate examination activities from one platform.",
  },
  {
    icon: <AssessmentRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Results Management",
    description:
      "Access examination results and review student performance through a centralized results management system.",
  },
  {
    icon: <VideocamRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Webcam Monitoring",
    description:
      "Use webcam-based proctoring features during examinations where webcam monitoring is enabled and consented to.",
  },
  {
    icon: <ScreenShareRoundedIcon sx={{ fontSize: 36 }} />,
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
  },
  {
    number: "02",
    title: "Give Students Exam Access",
    description:
      "Assign examinations and provide students with access to their scheduled online tests.",
  },
  {
    number: "03",
    title: "Monitor and Review",
    description:
      "Use available proctoring features during exams and review examination results afterward.",
  },
];

const audiences = [
  {
    icon: <SchoolRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Educational Institutions",
    description:
      "Organize examination activities, manage users, and coordinate online assessments.",
  },
  {
    icon: <GroupsRoundedIcon sx={{ fontSize: 36 }} />,
    title: "Administrators and Teachers",
    description:
      "Manage subjects, questions, examinations, assignments, and available results.",
  },
  {
    icon: <MenuBookRoundedIcon sx={{ fontSize: 36 }} />,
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

      <Box component="main">
        {/* Hero Section */}
        <Box
          component="section"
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
                maxWidth: 850,
                mx: "auto",
                textAlign: "center",
                alignItems: "center",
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
                component="h1"
                variant="h2"
                sx={{
                  fontWeight: 800,
                  color: "#14213d",
                  fontSize: { xs: "2.4rem", md: "3.8rem" },
                  lineHeight: 1.15,
                }}
              >
                Simplify Online Examination Management with ExamGuard
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: "#64748b",
                  fontWeight: 400,
                  lineHeight: 1.8,
                  maxWidth: 760,
                }}
              >
                ExamGuard is an online examination management platform that
                helps educational institutions organize exams, manage
                questions and users, provide student exam access, review
                results, and support online exam monitoring.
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

              <Typography variant="body2" sx={{ color: "#64748b", pt: 1 }}>
                Examination management and online proctoring in one platform.
              </Typography>
            </Stack>
          </Container>
        </Box>

        {/* Introduction */}
        <Box component="section" sx={{ py: { xs: 7, md: 9 } }}>
          <Container maxWidth="md">
            <Stack spacing={2} sx={{ textAlign: "center" }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#1746a2",
                  fontWeight: 800,
                  letterSpacing: 2,
                }}
              >
                ABOUT EXAMGUARD
              </Typography>

              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "#14213d",
                  fontWeight: 800,
                  fontSize: { xs: "1.9rem", md: "2.5rem" },
                }}
              >
                One Platform for Your Online Examination Activities
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#64748b",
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

              <Typography
                variant="body1"
                sx={{
                  color: "#64748b",
                  lineHeight: 1.9,
                }}
              >
                Whether you are organizing an examination or participating
                in an assigned online test, ExamGuard provides a structured
                digital environment for examination activities.
              </Typography>
            </Stack>
          </Container>
        </Box>

        {/* Features */}
        <Box
          component="section"
          id="features"
          sx={{
            py: { xs: 8, md: 11 },
            backgroundColor: "#ffffff",
          }}
        >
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
                PLATFORM FEATURES
              </Typography>

              <Typography
                component="h2"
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
                  maxWidth: 700,
                  mx: "auto",
                  lineHeight: 1.8,
                }}
              >
                Explore the examination management and online monitoring
                features available in ExamGuard.
              </Typography>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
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
                      component="h3"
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

        {/* Proctoring Section */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            backgroundColor: "#f8faff",
          }}
        >
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1fr 1fr",
                },
                gap: { xs: 4, md: 8 },
                alignItems: "center",
              }}
            >
              <Stack spacing={2}>
                <Typography
                  variant="overline"
                  sx={{
                    color: "#1746a2",
                    fontWeight: 800,
                    letterSpacing: 2,
                  }}
                >
                  ONLINE EXAM PROCTORING
                </Typography>

                <Typography
                  component="h2"
                  variant="h3"
                  sx={{
                    color: "#14213d",
                    fontWeight: 800,
                    fontSize: { xs: "2rem", md: "2.6rem" },
                  }}
                >
                  Support a More Monitored Online Exam Experience
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#64748b",
                    lineHeight: 1.9,
                  }}
                >
                  Online examinations can require additional monitoring.
                  ExamGuard includes proctoring capabilities that support
                  webcam monitoring and screen-sharing or recording during
                  examinations where these features are enabled.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "#64748b",
                    lineHeight: 1.9,
                  }}
                >
                  These tools help institutions manage online examination
                  sessions and review available proctoring information as
                  part of their examination process.
                </Typography>
              </Stack>

              <Stack spacing={2}>
                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: 2,
                          backgroundColor: "#eaf1ff",
                          color: "#1746a2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <VideocamRoundedIcon sx={{ fontSize: 30 }} />
                      </Box>

                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Webcam Monitoring
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          Webcam-based examination monitoring when enabled
                          and consented to.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: 2,
                          backgroundColor: "#eaf1ff",
                          color: "#1746a2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <ScreenShareRoundedIcon sx={{ fontSize: 30 }} />
                      </Box>

                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Screen Sharing and Recording
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          Screen-sharing and recording capabilities for
                          supported examination sessions.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: 2,
                          backgroundColor: "#eaf1ff",
                          color: "#1746a2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <VisibilityRoundedIcon sx={{ fontSize: 30 }} />
                      </Box>

                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Proctoring Review
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          Review available examination monitoring
                          information through the platform.
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Box>
          </Container>
        </Box>

        {/* How It Works */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 11 },
            backgroundColor: "#ffffff",
          }}
        >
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
                HOW IT WORKS
              </Typography>

              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "#14213d",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "2.7rem" },
                }}
              >
                A Structured Approach to Online Examinations
              </Typography>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(3, 1fr)",
                },
                gap: 3,
              }}
            >
              {steps.map((step) => (
                <Card
                  key={step.number}
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                    height: "100%",
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="h4"
                      sx={{
                        color: "#1746a2",
                        fontWeight: 800,
                        mb: 2,
                      }}
                    >
                      {step.number}
                    </Typography>

                    <Typography
                      component="h3"
                      variant="h5"
                      sx={{
                        color: "#14213d",
                        fontWeight: 700,
                        mb: 1.5,
                      }}
                    >
                      {step.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: "#64748b",
                        lineHeight: 1.8,
                      }}
                    >
                      {step.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Container>
        </Box>

        {/* Who Can Use ExamGuard */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            backgroundColor: "#f8faff",
          }}
        >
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
                WHO CAN USE EXAMGUARD?
              </Typography>

              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "#14213d",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "2.6rem" },
                }}
              >
                Designed for Examination Participants
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#64748b",
                  maxWidth: 680,
                  mx: "auto",
                  lineHeight: 1.8,
                }}
              >
                ExamGuard brings together the people and activities involved
                in organizing and taking online examinations.
              </Typography>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(3, 1fr)",
                },
                gap: 3,
              }}
            >
              {audiences.map((item) => (
                <Card
                  key={item.title}
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                    height: "100%",
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 2,
                        backgroundColor: "#eaf1ff",
                        color: "#1746a2",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 3,
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      component="h3"
                      variant="h5"
                      sx={{
                        color: "#14213d",
                        fontWeight: 700,
                        mb: 1.5,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: "#64748b",
                        lineHeight: 1.8,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Container>
        </Box>

        {/* Benefits */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            backgroundColor: "#ffffff",
          }}
        >
          <Container maxWidth="md">
            <Stack spacing={3}>
              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "#14213d",
                  fontWeight: 800,
                  textAlign: "center",
                  fontSize: { xs: "2rem", md: "2.5rem" },
                }}
              >
                Why Use ExamGuard?
              </Typography>

              {benefits.map((benefit) => (
                <Stack
                  key={benefit}
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "flex-start" }}
                >
                  <CheckCircleRoundedIcon
                    sx={{
                      color: "#1746a2",
                      mt: 0.2,
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#475569",
                      lineHeight: 1.8,
                    }}
                  >
                    {benefit}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Container>
        </Box>

        {/* Frequently Asked Questions */}
        <Box
          component="section"
          id="faq"
          aria-labelledby="faq-heading"
          sx={{
            py: { xs: 8, md: 11 },
            backgroundColor: "#f8faff",
          }}
        >
          <Container maxWidth="md">
            <Stack spacing={2} sx={{ textAlign: "center", mb: 6 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#1746a2",
                  fontWeight: 800,
                  letterSpacing: 2,
                }}
              >
                FREQUENTLY ASKED QUESTIONS
              </Typography>

              <Typography
                id="faq-heading"
                component="h2"
                variant="h3"
                sx={{
                  color: "#14213d",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "2.7rem" },
                }}
              >
                Common Questions About ExamGuard
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#64748b",
                  lineHeight: 1.8,
                }}
              >
                Find answers to common questions about ExamGuard's online
                examination management and proctoring capabilities.
              </Typography>
            </Stack>

            <Stack spacing={2}>
              {faqs.map((faq, index) => (
                <Card
                  key={faq.question}
                  elevation={0}
                  sx={{
                    border: "1px solid #e5eaf3",
                    borderRadius: 3,
                  }}
                >
                  <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <Typography
                      component="h3"
                      variant="h6"
                      sx={{
                        color: "#14213d",
                        fontWeight: 700,
                        mb: 1.5,
                        fontSize: { xs: "1rem", sm: "1.15rem" },
                      }}
                    >
                      {index + 1}. {faq.question}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: "#64748b",
                        lineHeight: 1.8,
                      }}
                    >
                      {faq.answer}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Container>
        </Box>

        {/* Call to Action */}
        <Box
          component="section"
          sx={{
            backgroundColor: "#1746a2",
            py: { xs: 7, md: 9 },
          }}
        >
          <Container maxWidth="md">
            <Stack spacing={3} sx={{ textAlign: "center" }}>
              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "2.7rem" },
                }}
              >
                Ready to Simplify Your Online Examinations?
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#dbeafe",
                  lineHeight: 1.8,
                }}
              >
                Bring examination management, student access, results, and
                online monitoring together with ExamGuard.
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
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          backgroundColor: "#0f1d38",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={1} sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{
                color: "#ffffff",
                fontWeight: 800,
              }}
            >
              ExamGuard
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#cbd5e1",
                lineHeight: 1.8,
              }}
            >
              ExamGuard is an online examination management platform
              for organizing exams, managing questions, reviewing results,
              and supporting online exam monitoring.
            </Typography>

            {/* Contact Email */}
            <Typography
              variant="body2"
              sx={{
                color: "#cbd5e1",
                pt: 1,
              }}
            >
              Contact Us:{" "}
              <Box
                component="a"
                href="mailto:shubhammalvi002@gmail.com"
                sx={{
                  color: "#93c5fd",
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                shubhammalvi002@gmail.com
              </Box>
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#cbd5e1",
                pt: 1,
              }}
            >
              © {new Date().getFullYear()} ExamGuard. All rights reserved.
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
