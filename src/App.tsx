import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Toaster } from 'react-hot-toast'

import { LocaleProvider } from './contexts/LocaleContext'

import { AuthProvider } from './contexts/AuthContext'

import { AntdProvider } from './components/AntdProvider'

import { Layout } from './components/layout/Layout'

import { ProtectedRoute } from './components/ProtectedRoute'

import { HomePage } from './pages/HomePage'

import { LoginPage } from './pages/auth/LoginPage'

import { RegisterPage } from './pages/auth/RegisterPage'

import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'

import { ResetPasswordPage } from './pages/auth/ResetPasswordPage'

import { TwoFactorSetupPage } from './pages/auth/TwoFactorSetupPage'

import { StudentOnboarding } from './pages/student/Onboarding'

import { StudentDashboard } from './pages/student/Dashboard'

import { NotificationsPage } from './pages/shared/NotificationsPage'

import { BrowseJobs } from './pages/student/BrowseJobs'

import { Recommendations } from './pages/student/Recommendations'

import { JobDetail } from './pages/student/JobDetail'

import { StudentProfile } from './pages/student/Profile'

import { PublicPortfolio } from './pages/student/PublicPortfolio'

import { StudentApplications } from './pages/student/Applications'

import { StudentInvitations } from './pages/student/Invitations'

import { StudentWallet } from './pages/student/Wallet'

import { AiAssistant } from './pages/student/AiAssistant'

import { MyFreelance } from './pages/student/MyFreelance'

import { RecruiterLayout } from './components/layout/RecruiterLayout'

import { RecruiterDashboard } from './pages/recruiter/Dashboard'

import { MyJobs } from './pages/recruiter/MyJobs'

import { PostJobWizard } from './pages/recruiter/PostJobWizard'

import { EditJob } from './pages/recruiter/EditJob'

import { FindCandidates } from './pages/recruiter/FindCandidates'

import { CandidateProfile } from './pages/recruiter/CandidateProfile'

import { RecruiterApplications } from './pages/recruiter/Applications'

import { RecruiterInvitations } from './pages/recruiter/Invitations'

import { CompanyProfile } from './pages/recruiter/CompanyProfile'

import { RecruiterBillingPage } from './pages/recruiter/Billing'

import { BillingConfirmPage } from './pages/recruiter/BillingConfirm'

import { BillingPayPage } from './pages/recruiter/BillingPay'

import { BillingSuccessPage } from './pages/recruiter/BillingSuccess'

import { RecruiterBannersPage } from './pages/recruiter/Banners'

import { BannerCreatePage } from './pages/recruiter/BannerCreate'

import { BannerStatusPage } from './pages/recruiter/BannerStatus'

import { RecruiterAnalyticsPage } from './pages/recruiter/Analytics'

import { BlogListPage } from './pages/community/BlogListPage'

import { BlogPostPage } from './pages/community/BlogPostPage'

import { BlogEditorPage } from './pages/community/BlogEditorPage'

import { ResumeCareerAiPage } from './pages/shared/ResumeCareerAiPage'

import { MessagesPage } from './pages/shared/MessagesPage'

import { NotificationSettings } from './pages/settings/NotificationSettings'

import { ModeratorLayout } from './components/layout/ModeratorLayout'

import { ModeratorDashboard } from './pages/moderator/ModeratorDashboard'

import { ModeratorQueue } from './pages/moderator/ModeratorQueue'

import { ModeratorComplaints } from './pages/moderator/ModeratorComplaints'

import { ModeratorDisputes } from './pages/moderator/ModeratorDisputes'

import { ModeratorDisputeDetail } from './pages/moderator/ModeratorDisputeDetail'

import { ModeratorVerifications } from './pages/moderator/ModeratorVerifications'

import { AdminDashboard } from './pages/admin/AdminDashboard'

import { AdminUsers } from './pages/admin/AdminUsers'

import { AdminFinances } from './pages/admin/AdminFinances'

import { AdminAudit } from './pages/admin/AdminAudit'

import { AdminTariffs } from './pages/admin/AdminTariffs'

import { AdminVerifications } from './pages/admin/AdminVerifications'

import { AdminBannersPage } from './pages/admin/AdminBanners'

import { AdminStaffTasks } from './pages/admin/AdminStaffTasks'

import { AdminSettings } from './pages/admin/AdminSettings'

import { AdminAnalyticsPage } from './pages/admin/AdminAnalytics'

import { ReviewsPage } from './pages/ReviewsPage'

import { NotFound } from './pages/shared/NotFound'

import { BrowseFreelance } from './pages/freelance/BrowseFreelance'

import { FreelanceDetail } from './pages/freelance/FreelanceDetail'

import { PostFreelanceTask } from './pages/freelance/PostFreelanceTask'

import { RecruiterFreelance } from './pages/freelance/RecruiterFreelance'

import { FreelanceTaskManage } from './pages/freelance/FreelanceTaskManage'

import { BrowseHackathons } from './pages/hackathons/BrowseHackathons'

import { HackathonDetail } from './pages/hackathons/HackathonDetail'

import { PostHackathon } from './pages/hackathons/PostHackathon'

import { RecruiterHackathons } from './pages/hackathons/RecruiterHackathons'

import { HackathonWorkspace } from './pages/hackathons/HackathonWorkspace'

import { HackathonTeam } from './pages/hackathons/HackathonTeam'

import { HackathonJudging } from './pages/hackathons/HackathonJudging'



export default function App() {

  return (

    <LocaleProvider>

      <AntdProvider>

      <AuthProvider>

        <BrowserRouter>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { borderRadius: '8px', fontSize: '14px' },
            success: { style: { borderLeft: '4px solid #10B981' } },
            error: { duration: 6000, style: { borderLeft: '4px solid #EF4444' } },
          }}
        />

        <Routes>

          <Route path="/" element={<Layout />}>

            <Route index element={<HomePage />} />

            <Route path="login" element={<LoginPage />} />

            <Route path="register" element={<RegisterPage />} />

            <Route path="forgot-password" element={<ForgotPasswordPage />} />

            <Route path="reset-password" element={<ResetPasswordPage />} />

            <Route path="auth/2fa" element={<TwoFactorSetupPage />} />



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

            <Route path="jobs" element={<BrowseJobs />} />

            <Route path="jobs/:id" element={<JobDetail />} />

            <Route path="freelance" element={<BrowseFreelance />} />

            <Route path="freelance/:id" element={<FreelanceDetail />} />

            <Route path="hackathons" element={<BrowseHackathons />} />

            <Route path="hackathons/:id" element={<HackathonDetail />} />

            <Route path="reviews" element={<ReviewsPage />} />

            <Route path="students/:id" element={<PublicPortfolio />} />
            <Route path="u/:username" element={<PublicPortfolio />} />
            <Route path="notifications" element={
              <ProtectedRoute allowedRoles={['student', 'recruiter', 'moderator', 'admin']}>
                <NotificationsPage />
              </ProtectedRoute>
            } />



            <Route path="messages" element={

              <ProtectedRoute allowedRoles={['student', 'recruiter']}>

                <MessagesPage />

              </ProtectedRoute>

            } />

            <Route path="settings/notifications" element={

              <ProtectedRoute allowedRoles={['student', 'recruiter', 'moderator', 'admin']}>

                <NotificationSettings />

              </ProtectedRoute>

            } />



            <Route path="student/onboarding" element={<ProtectedRoute allowedRoles={['student']}><StudentOnboarding /></ProtectedRoute>} />
            <Route path="student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />

            <Route path="student/jobs" element={<ProtectedRoute allowedRoles={['student']}><BrowseJobs /></ProtectedRoute>} />

            <Route path="student/jobs/:id" element={<ProtectedRoute allowedRoles={['student']}><JobDetail /></ProtectedRoute>} />

            <Route path="student/recommendations" element={<ProtectedRoute allowedRoles={['student']}><Recommendations /></ProtectedRoute>} />

            <Route path="student/profile" element={<ProtectedRoute allowedRoles={['student']}><StudentProfile /></ProtectedRoute>} />

            <Route path="student/applications" element={<ProtectedRoute allowedRoles={['student']}><StudentApplications /></ProtectedRoute>} />

            <Route path="student/invitations" element={<ProtectedRoute allowedRoles={['student']}><StudentInvitations /></ProtectedRoute>} />

            <Route path="student/freelance" element={<ProtectedRoute allowedRoles={['student']}><BrowseFreelance /></ProtectedRoute>} />

            <Route path="student/my-freelance" element={<ProtectedRoute allowedRoles={['student']}><MyFreelance /></ProtectedRoute>} />

            <Route path="student/wallet" element={<ProtectedRoute allowedRoles={['student']}><StudentWallet /></ProtectedRoute>} />

            <Route path="student/ai" element={<ProtectedRoute allowedRoles={['student']}><AiAssistant /></ProtectedRoute>} />



            <Route
              path="recruiter"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<RecruiterDashboard />} />
              <Route path="jobs" element={<MyJobs />} />
              <Route path="jobs/new" element={<PostJobWizard />} />
              <Route path="jobs/:id/edit" element={<EditJob />} />
              <Route path="jobs/:id/candidates" element={<FindCandidates />} />
              <Route path="candidates/:studentId" element={<CandidateProfile />} />
              <Route path="applications" element={<RecruiterApplications />} />
              <Route path="invitations" element={<RecruiterInvitations />} />
              <Route path="profile" element={<CompanyProfile />} />
              <Route path="billing" element={<RecruiterBillingPage />} />
              <Route path="billing/confirm" element={<BillingConfirmPage />} />
              <Route path="billing/pay" element={<BillingPayPage />} />
              <Route path="billing/success" element={<BillingSuccessPage />} />
              <Route path="analytics" element={<RecruiterAnalyticsPage />} />
              <Route path="promotion" element={<RecruiterBannersPage />} />
              <Route path="promotion/new" element={<BannerCreatePage />} />
              <Route path="promotion/:id" element={<BannerStatusPage />} />
              <Route path="freelance" element={<RecruiterFreelance />} />
              <Route path="freelance/new" element={<PostFreelanceTask />} />
              <Route path="freelance/:id" element={<FreelanceTaskManage />} />
              <Route path="hackathons" element={<RecruiterHackathons />} />
              <Route path="hackathons/new" element={<PostHackathon />} />
              <Route path="hackathons/:id/judging" element={<HackathonJudging />} />
            </Route>



            <Route path="hackathons/:id/workspace" element={

              <ProtectedRoute allowedRoles={['student']}>

                <HackathonWorkspace />

              </ProtectedRoute>

            } />

            <Route path="hackathons/:id/team" element={

              <ProtectedRoute allowedRoles={['student']}>

                <HackathonTeam />

              </ProtectedRoute>

            } />



            <Route path="moderator" element={<ProtectedRoute allowedRoles={['moderator', 'admin']}><ModeratorLayout /></ProtectedRoute>}>
              <Route index element={<ModeratorDashboard />} />
              <Route path="queue" element={<ModeratorQueue />} />
              <Route path="complaints" element={<ModeratorComplaints />} />
              <Route path="disputes" element={<ModeratorDisputes />} />
              <Route path="disputes/:id" element={<ModeratorDisputeDetail />} />
              <Route path="verifications" element={<ModeratorVerifications />} />
            </Route>



            <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />

            <Route path="admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />

            <Route path="admin/finances" element={<ProtectedRoute allowedRoles={['admin']}><AdminFinances /></ProtectedRoute>} />

            <Route path="admin/audit" element={<ProtectedRoute allowedRoles={['admin']}><AdminAudit /></ProtectedRoute>} />

            <Route path="admin/tariffs" element={<ProtectedRoute allowedRoles={['admin']}><AdminTariffs /></ProtectedRoute>} />

            <Route path="admin/verifications" element={<ProtectedRoute allowedRoles={['admin']}><AdminVerifications /></ProtectedRoute>} />

            <Route path="admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><AdminAnalyticsPage /></ProtectedRoute>} />

            <Route path="admin/banners" element={<ProtectedRoute allowedRoles={['admin']}><AdminBannersPage /></ProtectedRoute>} />

            <Route path="admin/staff-tasks" element={<ProtectedRoute allowedRoles={['admin']}><AdminStaffTasks /></ProtectedRoute>} />

            <Route path="admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSettings /></ProtectedRoute>} />

            <Route path="404" element={<NotFound />} />

            <Route path="*" element={<NotFound />} />

          </Route>

        </Routes>

        </BrowserRouter>

      </AuthProvider>

      </AntdProvider>

    </LocaleProvider>

  )

}

