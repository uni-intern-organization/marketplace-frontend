import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { LocaleProvider } from './contexts/LocaleContext'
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
import { CandidateProfile } from './pages/recruiter/CandidateProfile'
import { RecruiterApplications } from './pages/recruiter/Applications'
import { RecruiterInvitations } from './pages/recruiter/Invitations'
import { CompanyProfile } from './pages/recruiter/CompanyProfile'
import { BlogListPage } from './pages/community/BlogListPage'
import { BlogPostPage } from './pages/community/BlogPostPage'
import { BlogEditorPage } from './pages/community/BlogEditorPage'
import { ResumeCareerAiPage } from './pages/shared/ResumeCareerAiPage'
import { CareerChatPage } from './pages/shared/CareerChatPage'
import { NotFound } from './pages/shared/NotFound'

export default function App() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          {/* Layout без path — иначе в RR7 дочерний path="*" может не срабатывать для неизвестных URL */}
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />

            <Route path="blog" element={<BlogListPage />} />
            <Route
              path="blog/new"
              element={
                <ProtectedRoute allowedRoles={['student', 'recruiter']}>
                  <BlogEditorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="blog/:slug/edit"
              element={
                <ProtectedRoute allowedRoles={['student', 'recruiter']}>
                  <BlogEditorPage />
                </ProtectedRoute>
              }
            />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="career-ai" element={<ResumeCareerAiPage />} />
            <Route
              path="career-chat"
              element={
                <ProtectedRoute>
                  <CareerChatPage />
                </ProtectedRoute>
              }
            />
            <Route path="jobs" element={<BrowseJobs />} />
            <Route path="jobs/:id" element={<JobDetail />} />
            <Route path="reviews" element={<Navigate to="/" replace />} />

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
            <Route path="recruiter/candidates/:studentId" element={<ProtectedRoute allowedRoles={['recruiter']}><CandidateProfile /></ProtectedRoute>} />
            <Route path="recruiter/applications" element={<ProtectedRoute allowedRoles={['recruiter']}><RecruiterApplications /></ProtectedRoute>} />
            <Route path="recruiter/invitations" element={<ProtectedRoute allowedRoles={['recruiter']}><RecruiterInvitations /></ProtectedRoute>} />
            <Route path="recruiter/profile" element={<ProtectedRoute allowedRoles={['recruiter']}><CompanyProfile /></ProtectedRoute>} />

            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LocaleProvider>
  )
}
