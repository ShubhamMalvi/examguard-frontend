
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import QuizIcon from "@mui/icons-material/Quiz";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SecurityIcon from "@mui/icons-material/Security";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const drawerWidth = 250;

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
    roles: ["ADMIN", "TEACHER", "STUDENT", "PROCTOR"],
  },
  {
    label: "Users",
    path: "/users",
    icon: <PeopleIcon />,
    roles: ["ADMIN"],
  },
  {
    label: "Institutions",
    path: "/institutions",
    icon: <SchoolIcon />,
    roles: ["ADMIN"],
  },
  {
    label: "Subjects",
    path: "/subjects",
    icon: <MenuBookIcon />,
    roles: ["ADMIN"],
  },
  {
    label: "Question Bank",
    path: "/questions",
    icon: <QuizIcon />,
    roles: ["ADMIN", "TEACHER"],
  },
  {
    label: "Examinations",
    path: "/exams",
    icon: <AssignmentIcon />,
    roles: ["ADMIN", "TEACHER"],
  },
  {
    label: "Results",
    path: "/results",
    icon: <AssessmentIcon />,
    roles: ["ADMIN", "TEACHER", "STUDENT"],
  },
  {
  label: "Proctor Management",
  path: "/proctoring",
  icon: <SecurityIcon />,
  roles: ["ADMIN"],
  },
];

function DashboardLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userRoles = user?.roles ?? [];

  const filteredNavigation = navigationItems.filter((item) =>
    item.roles.some((role) => userRoles.includes(role))
  );

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const fullName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
    : "";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const roleLabel = userRoles
    .map((role) => role.charAt(0) + role.slice(1).toLowerCase())
    .join(", ");

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          height: 70,
          justifyContent: "center",
          backgroundColor: "#ffffff",
          color: "#1e293b",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            ExamGuard
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                backgroundColor: "#2563eb",
                fontSize: 14,
              }}
            >
              {initials || "U"}
            </Avatar>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {fullName || user?.username || "User"}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {roleLabel}
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid #e2e8f0",
            backgroundColor: "#ffffff",
          },
        }}
      >
        <Toolbar sx={{ minHeight: "70px !important" }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box sx={{ px: 2, py: 2 }}>
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ fontWeight: 700 }}
            >
              MAIN MENU
            </Typography>
          </Box>

          <List sx={{ px: 1.5, flexGrow: 1 }}>
            {filteredNavigation.map((item) => (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  color: "#475569",
                  "&.active": {
                    backgroundColor: "#eff6ff",
                    color: "#2563eb",
                  },
                  "&.active .MuiListItemIcon-root": {
                    color: "#2563eb",
                  },
                  "&:hover": {
                    backgroundColor: "#f1f5f9",
                  },
                }}
              >
                <ListItemIcon
                  sx={{ minWidth: 40, color: "inherit" }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: { fontWeight: 500 },
                    },
                  }}
                />
              </ListItemButton>
            ))}
          </List>

          <Divider />

          <Box sx={{ p: 2 }}>
            <Button
              fullWidth
              color="error"
              variant="outlined"
              onClick={() => void handleLogout()}
            >
              Sign Out
            </Button>
          </Box>
        </Box>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          backgroundColor: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <Toolbar sx={{ minHeight: "70px !important" }} />

        <Box sx={{ p: { xs: 2, md: 3 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardLayout;
