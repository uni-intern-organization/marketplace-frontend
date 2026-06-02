export interface Notification {
  id: string
  type: string
  title: string
  body: string
  read_at?: string | null
  created_at: string
}

export interface NotificationPreference {
  notification_type: string
  channel_in_app: boolean
  channel_email: boolean
  channel_push: boolean
}

export interface Conversation {
  id: string
  student_id: string
  recruiter_id: string
  context_type: string
  context_id: string
  context_title: string
  updated_at: string
}

export interface Message {
  id: string
  sender_id: string
  body: string
  attachment_key?: string | null
  read_at?: string | null
  created_at: string
}

export interface WalletTransaction {
  id: string
  type: string
  amount_kzt: number
  description?: string
  created_at: string
}

export interface WalletMe {
  balance_kzt: number
  recent_transactions: WalletTransaction[]
}

export interface ModerationQueueItem {
  id: string
  type?: string
  title?: string
  company_name?: string
  description?: string
  status?: string
}

export interface AdminDashboard {
  active_students_30d: number
  active_recruiters: number
  active_vacancies: number
  active_freelance_tasks: number
  monthly_revenue_kzt: number
  revenue_publications: number
  revenue_subscriptions: number
  revenue_freelance_fee: number
  revenue_hackathons: number
}

export interface AdminUser {
  id: string
  email: string
  role: string
  is_blocked?: boolean
  created_at?: string
}

export interface AuditEntry {
  id: string
  actor_id?: string
  action: string
  entity_type: string
  entity_id?: string
  details?: Record<string, unknown>
  created_at: string
}

export interface Withdrawal {
  id: string
  user_id: string
  amount_kzt: number
  card_last4?: string
  status: string
  created_at: string
}

export interface ProfileCompletion {
  percent: number
  missing: string[]
}
