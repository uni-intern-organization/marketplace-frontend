import { Layout, Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import type { Role } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { AppShell } from './AppShell'

const { Sider, Content } = Layout

interface SidebarItem {
  key: string
  label: string
}

function getAdminSidebarItems(role: Role, t: (key: string) => string): SidebarItem[] {
  if (role === 'moderator') {
    return [
      { key: '/moderator', label: t('sidebar.dashboard') },
      { key: '/moderator/queue', label: t('sidebar.moderationQueue') },
      { key: '/moderator/complaints', label: t('moderator.complaintsTitle') },
      { key: '/moderator/disputes', label: t('sidebar.disputes') },
      { key: '/moderator/verifications', label: t('moderator.verificationsTitle') },
    ]
  }
  return [
    { key: '/admin', label: t('sidebar.dashboard') },
    { key: '/admin/analytics', label: 'Аналитика' },
    { key: '/admin/users', label: t('sidebar.users') },
    { key: '/admin/finances', label: t('sidebar.finances') },
    { key: '/admin/banners', label: 'Баннеры' },
    { key: '/admin/tariffs', label: t('admin.tariffsTitle') },
    { key: '/admin/verifications', label: t('admin.verificationsTitle') },
    { key: '/admin/staff-tasks', label: t('admin.staffTasksTitle') },
    { key: '/admin/audit', label: t('sidebar.audit') },
  ]
}

interface RoleLayoutProps {
  role: Role
  children: React.ReactNode
}

export function RoleLayout({ role, children }: RoleLayoutProps) {
  const location = useLocation()
  const { t } = useLocale()

  if (role === 'student' || role === 'recruiter') {
    return <AppShell role={role}>{children}</AppShell>
  }

  const items = getAdminSidebarItems(role, t)
  const selectedKey =
    items.find((item) => location.pathname === item.key || location.pathname.startsWith(item.key + '/'))?.key ??
    items[0]?.key

  return (
    <Layout style={{ background: 'transparent', minHeight: 'auto' }}>
      <Sider width={240} breakpoint="lg" collapsedWidth={0} style={{ background: '#fff', borderRadius: 8, border: '1px solid #f0f0f0' }}>
        <Menu
          mode="inline"
          selectedKeys={selectedKey ? [selectedKey] : []}
          style={{ border: 'none', paddingTop: 8 }}
          items={items.map((item) => ({
            key: item.key,
            label: <Link to={item.key}>{item.label}</Link>,
          }))}
        />
      </Sider>
      <Content style={{ paddingLeft: 24, minWidth: 0 }}>{children}</Content>
    </Layout>
  )
}
