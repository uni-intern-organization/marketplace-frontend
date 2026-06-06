import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  Briefcase,
  Laptop,
  Trophy,
  MessageSquare,
  User,
  Search,
  Wallet,
  Sparkles,
  Settings,
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  ChevronDown,
  ChevronRight,
  Megaphone,
  Lock,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import type { Role } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { billingApi } from '../../api'
import { Avatar } from '../ui/Avatar'

const SIDEBAR_KEY = 'steppy-sidebar-collapsed'

interface NavItem {
  key: string
  label: string
  icon: React.ReactNode
  children?: { key: string; label: string }[]
  locked?: boolean
  badge?: number
}

interface SidebarProps {
  role: Role
  collapsed: boolean
}

export function Sidebar({ role, collapsed }: SidebarProps) {
  const { pathname } = useLocation()
  const { t } = useLocale()
  const { profile, email } = useAuth()
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [canSearch, setCanSearch] = useState(true)
  const [unreadMessages] = useState(0)

  useEffect(() => {
    if (role === 'recruiter') {
      billingApi.getMe().then(({ data }) => setCanSearch(data.is_pro || data.plan === 'business' || data.plan === 'corporate')).catch(() => {})
    }
  }, [role])

  const studentName = profile && 'full_name' in profile ? profile.full_name : email
  const companyName = profile && 'company_name' in profile ? profile.company_name : email

  const studentItems: NavItem[] = [
    { key: '/student', label: t('sidebar.dashboard'), icon: <Home className="h-5 w-5" /> },
    {
      key: 'jobs-group',
      label: t('nav.vacancies'),
      icon: <Briefcase className="h-5 w-5" />,
      children: [
        { key: '/student/jobs', label: t('sidebar.search') || 'Поиск' },
        { key: '/student/applications', label: t('sidebar.applications') },
      ],
    },
    {
      key: 'freelance-group',
      label: t('nav.freelance'),
      icon: <Laptop className="h-5 w-5" />,
      children: [
        { key: '/student/freelance', label: t('sidebar.search') || 'Поиск задач' },
        { key: '/student/my-freelance', label: t('sidebar.myFreelance') },
      ],
    },
    {
      key: 'hack-group',
      label: t('nav.hackathons'),
      icon: <Trophy className="h-5 w-5" />,
      children: [
        { key: '/hackathons', label: t('hackathons.all') || 'Все хакатоны' },
        { key: '/student/my-freelance', label: t('hackathons.my') || 'Мои участия' },
      ],
    },
    { key: '/student/profile', label: t('sidebar.profile'), icon: <User className="h-5 w-5" /> },
    { key: '/messages', label: t('sidebar.messages'), icon: <MessageSquare className="h-5 w-5" />, badge: unreadMessages },
    { key: '/student/wallet', label: t('sidebar.wallet'), icon: <Wallet className="h-5 w-5" /> },
    { key: '/student/ai', label: t('sidebar.aiAssistant'), icon: <Sparkles className="h-5 w-5" /> },
    { key: '/settings/notifications', label: t('sidebar.notifications'), icon: <Settings className="h-5 w-5" /> },
  ]

  const recruiterItems: NavItem[] = [
    { key: '/recruiter', label: t('sidebar.dashboard'), icon: <LayoutDashboard className="h-5 w-5" /> },
    {
      key: 'hire-group',
      label: t('recruiter.hiring') || 'Найм',
      icon: <Briefcase className="h-5 w-5" />,
      children: [
        { key: '/recruiter/jobs', label: t('nav.myVacancies') },
        { key: '/recruiter/jobs/new', label: t('nav.postJob') },
        { key: '/recruiter/applications', label: t('nav.applications') },
        { key: '/recruiter/candidates', label: t('nav.findCandidates'), ...(canSearch ? {} : { locked: true as const }) },
      ],
    },
    {
      key: 'tasks-group',
      label: t('recruiter.tasks') || 'Задачи',
      icon: <Laptop className="h-5 w-5" />,
      children: [
        { key: '/recruiter/freelance', label: t('sidebar.myFreelance') || 'Мои задачи' },
        { key: '/recruiter/freelance/new', label: t('freelance.create') || 'Создать задачу' },
      ],
    },
    {
      key: 'events-group',
      label: t('recruiter.events') || 'Мероприятия',
      icon: <Trophy className="h-5 w-5" />,
      children: [
        { key: '/recruiter/hackathons', label: t('hackathons.my') || 'Мои хакатоны' },
        { key: '/recruiter/hackathons/new', label: t('hackathons.create') || 'Создать хакатон' },
      ],
    },
    { key: '/recruiter/analytics', label: t('billing.analyticsTitle'), icon: <BarChart3 className="h-5 w-5" /> },
    { key: '/recruiter/promotion', label: t('sidebar.promotion'), icon: <Megaphone className="h-5 w-5" /> },
    { key: '/recruiter/billing', label: t('sidebar.billing'), icon: <CreditCard className="h-5 w-5" /> },
    { key: '/messages', label: t('sidebar.messages'), icon: <MessageSquare className="h-5 w-5" /> },
    { key: '/recruiter/profile', label: t('sidebar.companyProfile'), icon: <Users className="h-5 w-5" /> },
    { key: '/settings/notifications', label: t('sidebar.notifications'), icon: <Settings className="h-5 w-5" /> },
  ]

  const items = role === 'student' ? studentItems : role === 'recruiter' ? recruiterItems : []

  const isActive = (key: string) => pathname === key || (key !== '/student' && key !== '/recruiter' && pathname.startsWith(key + '/'))

  const toggleGroup = (key: string) => setExpanded((p) => ({ ...p, [key]: !p[key] }))

  return (
    <aside
      className="workspace-sidebar hidden shrink-0 flex-col border-r border-[var(--color-border)] bg-white md:flex"
      style={{ width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)' }}
    >
      <div className={`flex items-center gap-3 border-b border-[var(--color-border)] p-4 ${collapsed ? 'justify-center' : ''}`}>
        <Avatar name={role === 'student' ? studentName ?? undefined : companyName ?? undefined} size="md" />
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--color-heading)]">{studentName || companyName}</p>
            <p className="truncate text-xs text-[var(--color-text-muted)]">{role === 'student' ? t('roles.student') : t('roles.recruiter')}</p>
          </div>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        {items.map((item) => {
          if (item.children) {
            const open = expanded[item.key] ?? item.children.some((c) => isActive(c.key))
            return (
              <div key={item.key} className="mb-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(item.key)}
                  title={collapsed ? item.label : undefined}
                  className={`flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)] ${collapsed ? 'justify-center' : ''}`}
                >
                  {item.icon}
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </>
                  )}
                </button>
                {open && !collapsed && (
                  <div className="ml-4 border-l border-[var(--color-border)] pl-2">
                    {item.children.map((child) => {
                      const locked = 'locked' in child && child.locked
                      const href = child.key === '/recruiter/candidates' ? '/recruiter/jobs' : child.key
                      return locked ? (
                        <div
                          key={child.key}
                          className="flex items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-muted)]"
                          title={t('billing.subscriptionRequired') || 'Доступно в Бизнес-подписке'}
                        >
                          <Lock className="h-3.5 w-3.5" />
                          {child.label}
                        </div>
                      ) : (
                        <Link
                          key={child.key}
                          to={href}
                          className={`block rounded-[var(--radius-sm)] px-3 py-2 text-sm ${
                            isActive(child.key) ? 'bg-[var(--color-primary-light)] font-semibold text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-bg)]'
                          }`}
                        >
                          {child.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          }
          return (
            <Link
              key={item.key}
              to={item.key}
              title={collapsed ? item.label : undefined}
              className={`mb-1 flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(item.key) ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-bg)]'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              {item.icon}
              {!collapsed && <span className="flex-1">{item.label}</span>}
              {!collapsed && item.badge ? (
                <span className="rounded-full bg-[var(--color-error)] px-1.5 text-xs text-white">{item.badge}</span>
              ) : null}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(SIDEBAR_KEY) === 'true')
  const toggle = () => {
    setCollapsed((c) => {
      localStorage.setItem(SIDEBAR_KEY, String(!c))
      return !c
    })
  }
  return { collapsed, toggle }
}

export function MobileTabBar({ role }: { role: Role }) {
  const { pathname } = useLocation()
  const { t } = useLocale()
  const tabs =
    role === 'student'
      ? [
          { key: '/student', label: t('sidebar.dashboard'), icon: Home },
          { key: '/student/jobs', label: t('search.title') || 'Поиск', icon: Search },
          { key: '/student/my-freelance', label: t('nav.freelance'), icon: Laptop },
          { key: '/messages', label: t('sidebar.messages'), icon: MessageSquare },
          { key: '/student/profile', label: t('sidebar.profile'), icon: User },
        ]
      : [
          { key: '/recruiter', label: t('sidebar.dashboard'), icon: LayoutDashboard },
          { key: '/recruiter/jobs', label: t('nav.vacancies'), icon: Briefcase },
          { key: '/recruiter/freelance', label: t('nav.freelance'), icon: Laptop },
          { key: '/messages', label: t('sidebar.messages'), icon: MessageSquare },
          { key: '/recruiter/profile', label: t('sidebar.companyProfile'), icon: User },
        ]

  return (
    <nav
      className="workspace-mobile-nav fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--color-border)] bg-white md:hidden"
      style={{ height: 'var(--tab-bar-height)' }}
      aria-label="Mobile navigation"
    >
      {tabs.map(({ key, label, icon: Icon }) => {
        const active = pathname === key || pathname.startsWith(key + '/')
        return (
          <Link
            key={key}
            to={key}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] ${
              active ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'
            }`}
          >
            <Icon className="h-6 w-6" aria-hidden />
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
