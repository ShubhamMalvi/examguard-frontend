import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import HomePage from "./features/home/HomePage";
import LoginPage from "./features/auth/LoginPage";
import ForgotPasswordPage from "./features/auth/ForgotPasswordPage";
import ResetPasswordPage from "./features/auth/ResetPasswordPage";

import DashboardPage from "./features/dashboard/DashboardPage";
import InstitutionsPage from "./features/institutions/InstitutionsPage";
import UsersPage from "./features/users/UsersPage";
import SubjectsPage from "./features/subjects/SubjectsPage";
import QuestionsPage from "./features/questions/QuestionsPage";
import ExamsPage from "./features/exams/ExamsPage";
import ResultsPage from "./features/results/ResultsPage";
import ExamPage from "./features/attempts/ExamPage";
import AdminProctoringPage from "./features/proctoring/AdminProctoringPage";

import DashboardLayout from "./components/layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/forgot-password"
            element={<ForgotPasswordPage />}
          />
          <Route
            path="/reset-password"
            element={<ResetPasswordPage />}
          />

          {/* Protected pages */}
          <Route element={<ProtectedRoute />}>
            <Route path="/exam/:assignmentId" element={<ExamPage />} />

            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/institutions" element={<InstitutionsPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/subjects" element={<SubjectsPage />} />
              <Route path="/questions" element={<QuestionsPage />} />
              <Route path="/exams" element={<ExamsPage />} />
              <Route path="/results" element={<ResultsPage />} />

              <Route
                path="/proctoring"
                element={<AdminProctoringPage />}
              />
            </Route>
          </Route>

          {/* Unknown URLs */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;