import { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Button,
  Segmented,
  Avatar,
  Tag,
  Drawer,
  Space,
  Tooltip,
  Grid,
  Badge,
  Dropdown,
} from 'antd'
import {
  MenuOutlined,
  UserOutlined,
  BankOutlined,
  LogoutOutlined,
  LoginOutlined,
  UserAddOutlined,
  BellOutlined,
} from '@ant-design/icons'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { filesApi, notificationsApi } from '../../api'
import type { Notification } from '../../types'
import type { RecruiterProfileResponse } from '../../types'
import type { Locale } from '../../i18n/translations'

const { useBreakpoint } = Grid

function navLinkClass(active: boolean) {
  return [
    'whitespace-nowrap rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors',
    active
      ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
      : 'text-[var(--color-text)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-heading)]',
  ].join(' ')
}

export function Navbar() {
  const screens = useBreakpoint()
  const isMobile = !screens.md
  const { isAuthenticated, role, email, profile, logout } = useAuth()
  const { locale, setLocale, t, locales, localeLabels } = useLocale()
  const navigate = useNavigate()
  const location = useLocation()
  const isWorkspace =
    location.pathname.startsWith('/student') ||
    location.pathname.startsWith('/recruiter') ||
    location.pathname === '/messages' ||
    location.pathname.startsWith('/settings/')
  const isPublicEditorial =
    location.pathname !== '/' &&
    !isWorkspace &&
    !location.pathname.startsWith('/admin') &&
    !location.pathname.startsWith('/moderator')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [recruiterLogoUrl, setRecruiterLogoUrl] = useState<string | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)
  const [recentNotifications, setRecentNotifications] = useState<Notification[]>([])

  const cabinetPath =
    role === 'student' ? '/student'
    : role === 'recruiter' ? '/recruiter'
    : role === 'moderator' ? '/moderator'
    : role === 'admin' ? '/admin'
    : '/'

  const recruiterLogoKey =
    profile && role === 'recruiter' && 'logo_url' in profile
      ? (profile as RecruiterProfileResponse).logo_url
      : null

  useEffect(() => {
    if (!recruiterLogoKey) {
      setRecruiterLogoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return null
      })
      return
    }
    let blobUrl: string | null = null
    setRecruiterLogoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    filesApi
      .getLogoImageUrl(recruiterLogoKey)
      .then((url) => {
        blobUrl = url
        setRecruiterLogoUrl(url)
      })
      .catch(() => setRecruiterLogoUrl(null))
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl)
    }
  }, [recruiterLogoKey])

  const pollNotifications = useCallback(() => {
    if (!isAuthenticated) return
    notificationsApi
      .list()
      .then(({ data }) => {
        setUnreadCount(data.unread_count)
        setRecentNotifications(data.notifications.slice(0, 5))
      })
      .catch(() => {})
  }, [isAuthenticated])

  useEffect(() => {
    pollNotifications()
    if (!isAuthenticated) return
    const id = window.setInterval(pollNotifications, 30000)
    return () => window.clearInterval(id)
  }, [isAuthenticated, pollNotifications])

  const markAllRead = async () => {
    const unread = recentNotifications.filter((n) => !n.read_at).map((n) => n.id)
    if (unread.length === 0) return
    await notificationsApi.markRead(unread)
    pollNotifications()
  }

  const notificationMenu = {
    items: [
      ...(recentNotifications.length === 0
        ? [{ key: 'empty', label: t('notifications.empty'), disabled: true }]
        : recentNotifications.map((n) => ({
            key: n.id,
            label: (
              <div className={n.read_at ? 'opacity-60' : ''}>
                <p className="text-xs font-medium">{n.title}</p>
                <p className="text-xs text-slate-500 line-clamp-1">{n.body}</p>
              </div>
            ),
          }))),
      { type: 'divider' as const },
      { key: 'settings', label: <Link to="/notifications">{t('notifications.title')}</Link> },
      ...(unreadCount > 0 ? [{ key: 'read', label: t('notifications.markRead'), onClick: () => markAllRead() }] : []),
    ],
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
    setMobileOpen(false)
  }

  const navItems = useMemo(() => {
    const items = [
      { key: '/jobs', label: t('nav.vacancies'), to: '/jobs' },
      { key: '/freelance', label: t('nav.freelance'), to: '/freelance' },
      { key: '/hackathons', label: t('nav.hackathons'), to: '/hackathons' },
      { key: '/blog', label: t('nav.blog'), to: '/blog' },
      { key: '/career-ai', label: t('nav.careerAi'), to: '/career-ai' },
    ]
    if (isAuthenticated && role === 'student') {
      items.push({
        key: '/student/recommendations',
        label: t('nav.recommendations'),
        to: '/student/recommendations',
      })
    }
    return items
  }, [isAuthenticated, role, t])

  const isNavActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`)

  const localeSegmented = (
    <Segmented
      size="small"
      value={locale}
      onChange={(value) => setLocale(value as Locale)}
      options={locales.map((loc) => ({
        value: loc,
        label: localeLabels[loc],
        title: localeLabels[loc],
      }))}
    />
  )

  const authSection = isAuthenticated ? (
    <Space size="middle" wrap>
      <Dropdown menu={notificationMenu} trigger={['click']}>
        <Badge count={unreadCount} size="small">
          <Button type="text" icon={<BellOutlined />} aria-label={t('notifications.title')} />
        </Badge>
      </Dropdown>
      <Tooltip title={email ?? ''}>
        <Link to={cabinetPath} onClick={() => setMobileOpen(false)}>
          <Avatar
            src={role === 'recruiter' && recruiterLogoUrl ? recruiterLogoUrl : undefined}
            icon={role === 'recruiter' ? <BankOutlined /> : <UserOutlined />}
          />
        </Link>
      </Tooltip>
      <Tag>{role ? t(`roles.${role}`) : ''}</Tag>
      <Link
        to={cabinetPath}
        onClick={() => setMobileOpen(false)}
        className="text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
      >
        {t('nav.cabinet')}
      </Link>
      <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout}>
        {t('nav.logout')}
      </Button>
    </Space>
  ) : (
    <Space>
      <Link to="/login" onClick={() => setMobileOpen(false)}>
        <Button type="text" icon={<LoginOutlined />}>
          {t('nav.login')}
        </Button>
      </Link>
      <Link to="/register" onClick={() => setMobileOpen(false)}>
        <Button type="primary" icon={<UserAddOutlined />}>
          {t('nav.register')}
        </Button>
      </Link>
    </Space>
  )

  const headerClass = [
    location.pathname === '/' ? 'home-navbar' : '',
    isPublicEditorial || isWorkspace ? 'public-navbar' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const desktopNav = (
    <nav className="navbar-links hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex" aria-label="Main">
      {navItems.map((item) => (
        <Link
          key={item.key}
          to={item.to}
          className={navLinkClass(isNavActive(item.key))}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )

  return (
    <header className={`sticky top-0 z-[100] border-b border-[var(--color-border)] bg-white ${headerClass}`}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          title="Steppy Marketplace"
          className="site-logo shrink-0 text-2xl font-bold text-[var(--color-primary)]"
        >
          <span>S</span> Steppy
        </Link>

        {desktopNav}

        <div className="ml-auto flex shrink-0 items-center gap-3">
          {!isMobile && (
            <>
              {localeSegmented}
              {authSection}
            </>
          )}

          {isMobile && (
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileOpen(true)}
              aria-label={t('common.menu')}
            />
          )}
        </div>
      </div>

      <Drawer
        rootClassName="editorial-drawer"
        title="Steppy"
        placement="right"
        onClose={() => setMobileOpen(false)}
        open={mobileOpen}
        size={300}
      >
        <Space orientation="vertical" size="large" style={{ width: '100%' }}>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(isNavActive(item.key))}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {localeSegmented}
          {authSection}
        </Space>
      </Drawer>
    </header>
  )
}
