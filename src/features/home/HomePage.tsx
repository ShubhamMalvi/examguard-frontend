
import {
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
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import ScreenShareRoundedIcon from "@mui/icons-material/ScreenShareRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";

import { Link } from "react-router-dom";

const primary = "#2563eb";
const navy = "#101c35";
const muted = "#64748b";
const lightBlue = "#eff6ff";

const features = [
  {
    icon: <QuizRoundedIcon />,
    title: "Question & Subject Management",
    description:
      "Organize subjects and maintain a structured question bank to support examination preparation.",
  },
  {
    icon: <AssignmentRoundedIcon />,
    title: "Examination Management",
    description:
      "Create and manage examinations, configure exam settings, and organize student assessments.",
  },
  {
    icon: <SecurityRoundedIcon />,
    title: "Secure Exam Access",
    description:
      "Provide students with controlled access to their assigned examinations.",
  },
  {
    icon: <AssessmentRoundedIcon />,
    title: "Results Management",
    description:
      "Review examination results and make assessment information easier to manage.",
  },
  {
    icon: <VideocamRoundedIcon />,
    title: "Webcam Monitoring",
    description:
      "Support webcam monitoring for examinations where this feature is enabled and consented to.",
  },
  {
    icon: <ScreenShareRoundedIcon />,
    title: "Screen Monitoring",
    description:
      "Support screen sharing and recording for compatible examinations with participant permission.",
  },
];

const benefits = [
  "Manage examination activities from one platform.",
  "Organize subjects, questions, and examinations.",
  "Provide students with a dedicated examination experience.",
  "Review results and monitor examination activity.",
  "Use supported proctoring features with appropriate consent.",
];

const steps = [
  {
    number: "01",
    title: "Organize",
    description:
      "Set up subjects, manage questions, and prepare examinations.",
    icon: <MenuBookRoundedIcon />,
  },
  {
    number: "02",
    title: "Conduct",
    description:
      "Give students access to their assigned online examinations.",
    icon: <AssignmentRoundedIcon />,
  },
  {
    number: "03",
    title: "Review",
    description:
      "Review examination results and available monitoring information.",
    icon: <AssessmentRoundedIcon />,
  },
];

const audiences = [
  {
    icon: <SchoolRoundedIcon />,
    title: "Educational Institutions",
    description:
      "Organize online examinations and manage assessment activities.",
  },
  {
    icon: <GroupsRoundedIcon />,
    title: "Administrators & Teachers",
    description:
      "Manage questions, examinations, student access, and results.",
  },
  {
    icon: <VerifiedUserRoundedIcon />,
    title: "Students",
    description:
      "Access assigned examinations through a dedicated online experience.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Box
      sx={{
        maxWidth: 720,
        mx: align === "center" ? "auto" : 0,
        textAlign: align,
        mb: 5,
      }}
    >
      <Typography
        sx={{
          color: primary,
          fontWeight: 800,
          fontSize: 13,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          mb: 1.5,
        }}
      >
        {eyebrow}
      </Typography>

      <Typography
        component="h2"
        sx={{
          color: navy,
          fontWeight: 800,
          fontSize: { xs: 29, md: 40 },
          lineHeight: 1.2,
          letterSpacing: -1,
          mb: 2,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          color: muted,
          fontSize: { xs: 15, md: 17 },
          lineHeight: 1.8,
        }}
      >
        {description}
      </Typography>
    </Box>
  );
}

export default function HomePage() {
  return (
    <Box
      id="top"
      sx={{
        bgcolor: "#ffffff",
        color: navy,
        overflow: "hidden",
        scrollBehavior: "smooth",
      }}
    >
      {/* Navigation */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(255,255,255,0.96)",
          color: navy,
          borderBottom: "1px solid #e8edf5",
          backdropFilter: "blur(12px)",
        }}
      >
        <Container maxWidth={false}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: 76,
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Stack
              direction="row"
              style={{ alignItems: "center" }}
              spacing={1}
              component="a"
              href="#top"
              sx={{ textDecoration: "none", color: navy }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.5,
                  bgcolor: primary,
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                }}
              >
                <SecurityRoundedIcon />
              </Box>

              <Typography
                sx={{
                  fontSize: 23,
                  fontWeight: 900,
                  letterSpacing: -0.8,
                }}
              >
                ExamGuard
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 1.5, md: 3 }}
              style={{ alignItems: "center" }}
              sx={{
                display: { xs: "none", md: "flex" },
              }}
            >
              {[
                ["Home", "#top"],
                ["Features", "#features"],
                ["About", "#about"],
                ["How It Works", "#how-it-works"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <Typography
                  key={label}
                  component="a"
                  href={href}
                  sx={{
                    color: "#475569",
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: "none",
                    transition: "color 0.2s",
                    "&:hover": { color: primary },
                  }}
                >
                  {label}
                </Typography>
              ))}
            </Stack>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                bgcolor: primary,
                borderRadius: 2,
                px: 3,
                py: 1.2,
                fontWeight: 800,
                textTransform: "none",
                boxShadow: "0 6px 16px rgba(37,99,235,0.2)",
                "&:hover": { bgcolor: "#1d4ed8" },
              }}
            >
              Login
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero */}
      <Box
        sx={{
          position: "relative",
          background:
            "linear-gradient(135deg, #f8fbff 0%, #eef5ff 55%, #ffffff 100%)",
          py: { xs: 8, md: 13 },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            bgcolor: "rgba(37,99,235,0.06)",
            top: -180,
            right: -120,
          }}
        />

        <Container maxWidth={false} sx={{ position: "relative" }}>
          <Grid container spacing={7} style={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ maxWidth: 600 }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: "#dbeafe",
                    color: "#1d4ed8",
                    borderRadius: 10,
                    px: 2,
                    py: 0.9,
                    mb: 3,
                  }}
                >
                  <VerifiedUserRoundedIcon sx={{ fontSize: 18 }} />
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: 0.6,
                    }}
                  >
                    ONLINE EXAMINATION PLATFORM
                  </Typography>
                </Box>

                <Typography
                  component="h1"
                  sx={{
                    fontSize: { xs: 39, sm: 48, md: 58 },
                    lineHeight: 1.1,
                    letterSpacing: -2.2,
                    fontWeight: 900,
                    color: navy,
                    mb: 3,
                  }}
                >
                  Organize Exams.
                  <Box component="span" sx={{ color: primary, display: "block" }}>
                    Empower Better Assessment.
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    color: muted,
                    fontSize: { xs: 16, md: 18 },
                    lineHeight: 1.85,
                    mb: 3,
                    maxWidth: 550,
                  }}
                >
                  Simplify online examinations with one platform to manage
                  questions, subjects, students, assessments, results, and
                  supported online proctoring features.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{ mb: 3 }}
                >
                  <Button
                    component={Link}
                    to="/login"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{
                      px: 3.5,
                      py: 1.6,
                      borderRadius: 2.5,
                      fontWeight: 800,
                      textTransform: "none",
                      bgcolor: primary,
                      boxShadow: "0 10px 24px rgba(37,99,235,0.2)",
                      "&:hover": { bgcolor: "#1d4ed8" },
                    }}
                  >
                    Get Started
                  </Button>

                  <Button
                    component="a"
                    href="#features"
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 3.5,
                      py: 1.6,
                      borderRadius: 2.5,
                      borderColor: "#cbd5e1",
                      color: navy,
                      fontWeight: 800,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: primary,
                        bgcolor: "#eff6ff",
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
                  sx={{ color: muted }}
                >
                  <CheckCircleRoundedIcon
                    sx={{ color: "#16a34a", fontSize: 19 }}
                  />
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                    Examination management and monitoring in one platform
                  </Typography>
                </Stack>
              </Box>
            </Grid>

            {/* Dashboard-inspired illustration */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: "relative",
                  maxWidth: 540,
                  mx: "auto",
                  p: { xs: 1, sm: 2 },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: "8% 0 0 8%",
                    bgcolor: "#bfdbfe",
                    borderRadius: 6,
                    transform: "rotate(-5deg)",
                  }}
                />

                <Card
                  elevation={0}
                  sx={{
                    position: "relative",
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 24px 70px rgba(15,35,75,0.13)",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      px: 2.5,
                      py: 2,
                      bgcolor: navy,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Stack direction="row" spacing={1.2} style={{ alignItems: "center" }}>
                      <DashboardRoundedIcon />
                      <Typography sx={{ fontWeight: 800, fontSize: 14 }}>
                        ExamGuard Dashboard
                      </Typography>
                    </Stack>
                    <Box
                      sx={{
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        bgcolor: "#4ade80",
                      }}
                    />
                  </Box>

                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Typography
                      sx={{ fontWeight: 800, fontSize: 19, mb: 0.5 }}
                    >
                      Examination Overview
                    </Typography>
                    <Typography sx={{ color: muted, fontSize: 12, mb: 3 }}>
                      A clearer way to organize examination activities
                    </Typography>

                    <Grid container spacing={1.5}>
                      {[
                        {
                          icon: <AssignmentRoundedIcon />,
                          label: "Examinations",
                          color: "#2563eb",
                        },
                        {
                          icon: <QuizRoundedIcon />,
                          label: "Question Bank",
                          color: "#7c3aed",
                        },
                        {
                          icon: <GroupsRoundedIcon />,
                          label: "Students",
                          color: "#0891b2",
                        },
                        {
                          icon: <AssessmentRoundedIcon />,
                          label: "Results",
                          color: "#16a34a",
                        },
                      ].map((item) => (
                        <Grid key={item.label} size={{ xs: 6 }}>
                          <Box
                            sx={{
                              border: "1px solid #e8edf5",
                              borderRadius: 2.5,
                              p: 2,
                              minHeight: 105,
                            }}
                          >
                            <Box
                              sx={{
                                width: 35,
                                height: 35,
                                borderRadius: 2,
                                bgcolor: `${item.color}15`,
                                color: item.color,
                                display: "grid",
                                placeItems: "center",
                                mb: 1.2,
                              }}
                            >
                              {item.icon}
                            </Box>
                            <Typography
                              sx={{ fontSize: 12, fontWeight: 800 }}
                            >
                              {item.label}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>

                    <Box
                      sx={{
                        mt: 2.5,
                        p: 2,
                        borderRadius: 2.5,
                        bgcolor: lightBlue,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <SecurityRoundedIcon sx={{ color: primary }} />
                      <Box>
                        <Typography sx={{ fontWeight: 800, fontSize: 13 }}>
                          Secure examination experience
                        </Typography>
                        <Typography sx={{ color: muted, fontSize: 11 }}>
                          Access, assessment, and supported monitoring tools
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>

                <Box
                  sx={{
                    position: "absolute",
                    right: -5,
                    bottom: 25,
                    bgcolor: "#fff",
                    borderRadius: 3,
                    boxShadow: "0 12px 35px rgba(15,35,75,0.13)",
                    p: 2,
                    display: { xs: "none", sm: "flex" },
                    alignItems: "center",
                    gap: 1.2,
                  }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: "#dcfce7",
                      color: "#15803d",
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <CheckCircleRoundedIcon />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 800 }}>
                      Organized assessments
                    </Typography>
                    <Typography sx={{ fontSize: 10, color: muted }}>
                      Manage with confidence
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Platform highlights */}
      <Box sx={{ py: 4, borderBottom: "1px solid #edf1f7" }}>
        <Container maxWidth={false}>
          <Grid container spacing={3}>
            {[
              ["01", "Examination Management"],
              ["02", "Question Organization"],
              ["03", "Student Access"],
              ["04", "Results & Monitoring"],
            ].map(([number, label]) => (
              <Grid key={number} size={{ xs: 6, md: 3 }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  style={{ alignItems: "center" }}
                             sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Typography
                    sx={{
                      color: primary,
                      fontWeight: 900,
                      fontSize: 23,
                    }}
                  >
                    {number}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: navy,
                      fontSize: { xs: 12, sm: 14 },
                    }}
                  >
                    {label}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Box id="features" sx={{ py: { xs: 8, md: 11 }, scrollMarginTop: 90 }}>
        <Container maxWidth={false}>
          <SectionHeading
            eyebrow="What ExamGuard Offers"
            title="Everything You Need to Manage Online Examinations"
            description="Bring essential examination activities together with tools designed to support institutions, educators, administrators, and students."
          />

          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    border: "1px solid #e7edf5",
                    borderRadius: 3.5,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "#bfdbfe",
                      boxShadow: "0 18px 40px rgba(15,35,75,0.08)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3.2 }}>
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: 2.5,
                        bgcolor: index % 2 === 0 ? lightBlue : "#f1f5f9",
                        color: primary,
                        mb: 2.5,
                        "& svg": { fontSize: 29 },
                      }}
                    >
                      {feature.icon}
                    </Box>

                    <Typography
                      sx={{
                        color: navy,
                        fontWeight: 800,
                        fontSize: 18,
                        mb: 1.2,
                      }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: muted,
                        fontSize: 14,
                        lineHeight: 1.8,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* About / Why ExamGuard */}
      <Box
        id="about"
        sx={{
          py: { xs: 8, md: 11 },
          bgcolor: "#f8faff",
          scrollMarginTop: 90,
        }}
      >
        <Container maxWidth={false}>
          <Grid container spacing={7} style={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SectionHeading
                eyebrow="Why Choose ExamGuard"
                title="A More Organized Approach to Online Assessment"
                description="ExamGuard brings important examination workflows into one connected platform, helping make online assessment activities easier to organize and manage."
                align="left"
              />

              <Stack spacing={2.2}>
                {benefits.map((benefit) => (
                  <Stack
                    key={benefit}
                    direction="row"
                    spacing={1.5}
                    style={{ alignItems: "flex-start" }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{
                        color: "#16a34a",
                        fontSize: 22,
                        mt: 0.1,
                      }}
                    />
                    <Typography
                      sx={{
                        color: "#334155",
                        fontSize: 15,
                        lineHeight: 1.7,
                      }}
                    >
                      {benefit}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Button
                component={Link}
                to="/login"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  mt: 4,
                  px: 3,
                  py: 1.4,
                  bgcolor: primary,
                  borderRadius: 2,
                  fontWeight: 800,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#1d4ed8" },
                }}
              >
                Explore ExamGuard
              </Button>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: navy,
                  color: "#fff",
                  borderRadius: 5,
                  p: { xs: 3, sm: 4 },
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    width: 220,
                    height: 220,
                    borderRadius: "50%",
                    bgcolor: "rgba(59,130,246,0.17)",
                    right: -80,
                    top: -90,
                  }}
                />

                <Box sx={{ position: "relative" }}>
                  <Typography
                    sx={{
                      color: "#93c5fd",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      mb: 1.5,
                    }}
                  >
                    ONE CONNECTED PLATFORM
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: 26, sm: 32 },
                      lineHeight: 1.25,
                      fontWeight: 900,
                      mb: 2,
                    }}
                  >
                    From exam preparation to results review.
                  </Typography>

                  <Typography
                    sx={{
                      color: "#cbd5e1",
                      lineHeight: 1.8,
                      fontSize: 14,
                      mb: 4,
                    }}
                  >
                    Manage the key stages of your online examination process
                    with a single platform.
                  </Typography>

                  <Stack spacing={2}>
                    {[
                      ["Prepare", "Subjects and question management"],
                      ["Conduct", "Examination access and monitoring"],
                      ["Review", "Results and assessment information"],
                    ].map(([title, description], index) => (
                      <Stack
                        key={title}
                        direction="row"
                        spacing={2}
                        style={{ alignItems: "center" }}
                        sx={{
                          p: 2,
                          borderRadius: 2.5,
                          bgcolor: "rgba(255,255,255,0.08)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                      >
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            borderRadius: 2,
                            bgcolor: "rgba(96,165,250,0.2)",
                            color: "#bfdbfe",
                            display: "grid",
                            placeItems: "center",
                            fontWeight: 900,
                          }}
                        >
                          0{index + 1}
                        </Box>
                        <Box>
                          <Typography sx={{ fontWeight: 800, fontSize: 14 }}>
                            {title}
                          </Typography>
                          <Typography
                            sx={{ color: "#cbd5e1", fontSize: 12 }}
                          >
                            {description}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* How it works */}
      <Box
        id="how-it-works"
        sx={{ py: { xs: 8, md: 11 }, scrollMarginTop: 90 }}
      >
        <Container maxWidth={false}>
          <SectionHeading
            eyebrow="How It Works"
            title="A Simple Examination Workflow"
            description="Move through the essential stages of online assessment with a clear and organized process."
          />

          <Grid container spacing={3}>
            {steps.map((step) => (
              <Grid key={step.number} size={{ xs: 12, md: 4 }}>
                <Box
                  sx={{
                    height: "100%",
                    p: 3.5,
                    border: "1px solid #e7edf5",
                    borderRadius: 3.5,
                    bgcolor: "#fff",
                  }}
                >
                  <Stack
                    direction="row"
                    style={{ alignItems: "center" }}
                    sx={{ alignItems: "center", justifyContent: "space-between", mb: 3 }}
                 
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        bgcolor: lightBlue,
                        color: primary,
                        borderRadius: 2.5,
                        display: "grid",
                        placeItems: "center",
                        "& svg": { fontSize: 28 },
                      }}
                    >
                      {step.icon}
                    </Box>

                    <Typography
                      sx={{
                        fontSize: 30,
                        fontWeight: 900,
                        color: "#dbeafe",
                      }}
                    >
                      {step.number}
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{ fontSize: 21, fontWeight: 900, mb: 1.2 }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    sx={{ color: muted, fontSize: 14, lineHeight: 1.8 }}
                  >
                    {step.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Audience */}
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: "#f8faff" }}>
        <Container maxWidth={false}>
          <SectionHeading
            eyebrow="Who Can Use ExamGuard"
            title="Built Around the Examination Experience"
            description="Support the different people involved in planning, conducting, and taking online examinations."
          />

          <Grid container spacing={3}>
            {audiences.map((audience) => (
              <Grid key={audience.title} size={{ xs: 12, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    bgcolor: "#fff",
                    border: "1px solid #e7edf5",
                    borderRadius: 3.5,
                    textAlign: "center",
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Box
                      sx={{
                        width: 62,
                        height: 62,
                        borderRadius: 3,
                        mx: "auto",
                        mb: 2.5,
                        bgcolor: lightBlue,
                        color: primary,
                        display: "grid",
                        placeItems: "center",
                        "& svg": { fontSize: 32 },
                      }}
                    >
                      {audience.icon}
                    </Box>

                    <Typography
                      sx={{ fontWeight: 900, fontSize: 18, mb: 1.2 }}
                    >
                      {audience.title}
                    </Typography>

                    <Typography
                      sx={{ color: muted, fontSize: 14, lineHeight: 1.8 }}
                    >
                      {audience.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Proctoring information */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth={false}>
          <Box
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 4,
              border: "1px solid #dbeafe",
              background:
                "linear-gradient(120deg, #eff6ff 0%, #f8fbff 60%, #ffffff 100%)",
            }}
          >
            <Grid container spacing={4} style={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Typography
                  sx={{
                    color: primary,
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: 1.3,
                    mb: 1.5,
                  }}
                >
                  SUPPORTED ONLINE PROCTORING
                </Typography>

                <Typography
                  component="h2"
                  sx={{
                    color: navy,
                    fontWeight: 900,
                    fontSize: { xs: 27, md: 36 },
                    lineHeight: 1.2,
                    mb: 2,
                  }}
                >
                  Additional monitoring for supported examinations.
                </Typography>

                <Typography
                  sx={{
                    color: muted,
                    fontSize: 15,
                    lineHeight: 1.8,
                    maxWidth: 650,
                  }}
                >
                  ExamGuard supports webcam monitoring and screen sharing
                  or recording where enabled for an examination. These
                  features require the relevant participant permissions and
                  consent.
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 5 }}>
                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    style={{ alignItems: "center" }}
                    spacing={2}
                    sx={{
                      bgcolor: "#fff",
                      borderRadius: 2.5,
                      p: 2,
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <VideocamRoundedIcon
                      sx={{ color: primary, fontSize: 30 }}
                    />
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: 14 }}>
                        Webcam Monitoring
                      </Typography>
                      <Typography sx={{ color: muted, fontSize: 12 }}>
                        When enabled and consented to
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    style={{ alignItems: "center" }}
                    spacing={2}
                    sx={{
                      bgcolor: "#fff",
                      borderRadius: 2.5,
                      p: 2,
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <ScreenShareRoundedIcon
                      sx={{ color: primary, fontSize: 30 }}
                    />
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: 14 }}>
                        Screen Sharing & Recording
                      </Typography>
                      <Typography sx={{ color: muted, fontSize: 12 }}>
                        For supported exams with permission
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* Call to action */}
      <Box
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: navy,
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Container maxWidth={false}>
          <Typography
            sx={{
              color: "#93c5fd",
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: 1.5,
              mb: 2,
            }}
          >
            GET STARTED WITH EXAMGUARD
          </Typography>

          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 30, md: 43 },
              lineHeight: 1.2,
              fontWeight: 900,
              letterSpacing: -1,
              mb: 2,
            }}
          >
            Make Online Examinations More Organized.
          </Typography>

          <Typography
            sx={{
              color: "#cbd5e1",
              fontSize: 16,
              lineHeight: 1.8,
              maxWidth: 650,
              mx: "auto",
              mb: 4,
            }}
          >
            Bring examination management, student access, results, and
            supported monitoring features together with ExamGuard.
          </Typography>

          <Button
            component={Link}
            to="/login"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              px: 4,
              py: 1.6,
              borderRadius: 2.5,
              bgcolor: "#fff",
              color: primary,
              fontWeight: 900,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#dbeafe",
              },
            }}
          >
            Login to ExamGuard
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        id="contact"
        sx={{
          bgcolor: "#0b1428",
          color: "#fff",
          pt: 6,
          pb: 3,
          scrollMarginTop: 90,
        }}
      >
        <Container maxWidth={false}>
          <Grid container spacing={5} sx={{ mb: 5 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack direction="row" spacing={1.2} style={{ alignItems: "center" }} sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    bgcolor: primary,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <SecurityRoundedIcon />
                </Box>
                <Typography sx={{ fontSize: 22, fontWeight: 900 }}>
                  ExamGuard
                </Typography>
              </Stack>

              <Typography
                sx={{
                  color: "#94a3b8",
                  fontSize: 14,
                  lineHeight: 1.9,
                  maxWidth: 390,
                }}
              >
                A platform for organizing online examinations, managing
                assessments, reviewing results, and supporting online
                proctoring.
              </Typography>
            </Grid>

            <Grid size={{ xs: 6, md: 3 }}>
              <Typography sx={{ fontWeight: 900, mb: 2 }}>
                Quick Links
              </Typography>

              <Stack spacing={1.5}>
                {[
                  ["Home", "#top"],
                  ["Features", "#features"],
                  ["About", "#about"],
                  ["How It Works", "#how-it-works"],
                ].map(([label, href]) => (
                  <Typography
                    key={label}
                    component="a"
                    href={href}
                    sx={{
                      color: "#94a3b8",
                      fontSize: 13,
                      textDecoration: "none",
                      "&:hover": { color: "#fff" },
                    }}
                  >
                    {label}
                  </Typography>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 6, md: 4 }}>
              <Typography sx={{ fontWeight: 900, mb: 2 }}>
                Contact Us
              </Typography>

              <Typography
                component="a"
                href="mailto:shubhammalvi002@gmail.com"
                sx={{
                  color: "#94a3b8",
                  fontSize: 13,
                  textDecoration: "none",
                  overflowWrap: "anywhere",
                  "&:hover": { color: "#fff" },
                }}
              >
                shubhammalvi002@gmail.com
              </Typography>

              <Box sx={{ mt: 2 }}>
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: "#475569",
                    color: "#fff",
                    textTransform: "none",
                    "&:hover": {
                      borderColor: "#93c5fd",
                      bgcolor: "rgba(255,255,255,0.06)",
                    },
                  }}
                >
                  Login
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: "#26344b", mb: 3 }} />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            style={{ justifyContent: "space-between" }}
    sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
            spacing={1}
          >
            <Typography sx={{ color: "#64748b", fontSize: 12 }}>
              © {new Date().getFullYear()} ExamGuard. All rights reserved.
            </Typography>

            <Typography sx={{ color: "#64748b", fontSize: 12 }}>
              Secure Online Examination Platform
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}






