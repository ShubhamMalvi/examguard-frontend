
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import LoginPage from "./features/auth/LoginPage";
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
          <Route path="/login" element={<LoginPage />} />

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

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
