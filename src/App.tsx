import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { Layout } from './components/layout/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { StudentDashboard } from './pages/student/Dashboard'
import { BrowseJobs } from './pages/student/BrowseJobs'
import { Recommendations } from './pages/student/Recommendations'
import { JobDetail } from './pages/student/JobDetail'
import { StudentProfile } from './pages/student/Profile'
import { StudentApplications } from './pages/student/Applications'
import { StudentInvitations } from './pages/student/Invitations'
import { RecruiterDashboard } from './pages/recruiter/Dashboard'
import { MyJobs } from './pages/recruiter/MyJobs'
import { PostJob } from './pages/recruiter/PostJob'
import { EditJob } from './pages/recruiter/EditJob'
import { FindCandidates } from './pages/recruiter/FindCandidates'
import { RecruiterApplications } from './pages/recruiter/Applications'
import { CompanyProfile } from './pages/recruiter/CompanyProfile'
import { NotFound } from './pages/shared/NotFound'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />

            <Route path="student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
            <Route path="student/jobs" element={<ProtectedRoute allowedRoles={['student']}><BrowseJobs /></ProtectedRoute>} />
            <Route path="student/jobs/:id" element={<ProtectedRoute allowedRoles={['student']}><JobDetail /></ProtectedRoute>} />
            <Route path="student/recommendations" element={<ProtectedRoute allowedRoles={['student']}><Recommendations /></ProtectedRoute>} />
            <Route path="student/profile" element={<ProtectedRoute allowedRoles={['student']}><StudentProfile /></ProtectedRoute>} />
            <Route path="student/applications" element={<ProtectedRoute allowedRoles={['student']}><StudentApplications /></ProtectedRoute>} />
            <Route path="student/invitations" element={<ProtectedRoute allowedRoles={['student']}><StudentInvitations /></ProtectedRoute>} />

            <Route path="recruiter" element={<ProtectedRoute allowedRoles={['recruiter']}><RecruiterDashboard /></ProtectedRoute>} />
            <Route path="recruiter/jobs" element={<ProtectedRoute allowedRoles={['recruiter']}><MyJobs /></ProtectedRoute>} />
            <Route path="recruiter/jobs/new" element={<ProtectedRoute allowedRoles={['recruiter']}><PostJob /></ProtectedRoute>} />
            <Route path="recruiter/jobs/:id/edit" element={<ProtectedRoute allowedRoles={['recruiter']}><EditJob /></ProtectedRoute>} />
            <Route path="recruiter/jobs/:id/candidates" element={<ProtectedRoute allowedRoles={['recruiter']}><FindCandidates /></ProtectedRoute>} />
            <Route path="recruiter/applications" element={<ProtectedRoute allowedRoles={['recruiter']}><RecruiterApplications /></ProtectedRoute>} />
            <Route path="recruiter/profile" element={<ProtectedRoute allowedRoles={['recruiter']}><CompanyProfile /></ProtectedRoute>} />

            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
