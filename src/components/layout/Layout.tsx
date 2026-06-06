import { Outlet } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { Layout as AntLayout } from 'antd'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

const { Content } = AntLayout

export function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isWorkspace = location.pathname.startsWith('/student') || location.pathname.startsWith('/recruiter') || location.pathname === '/messages' || location.pathname.startsWith('/settings/')
  const isBackoffice = location.pathname.startsWith('/admin') || location.pathname.startsWith('/moderator')
  const isCatalogList = ['/jobs', '/freelance', '/hackathons'].includes(location.pathname)
  const publicClass = isCatalogList ? 'public-content public-content--catalog' : 'public-content'
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Navbar />
      <Content
        className={isHome ? '' : isWorkspace ? 'workspace-content' : isBackoffice ? '' : publicClass}
        style={isHome || isWorkspace ? { width: '100%', flex: 1 } : { maxWidth: 1280, width: '100%', margin: '0 auto', padding: '16px 24px', flex: 1 }}
      >
        <Outlet />
      </Content>
      {!isWorkspace && <Footer />}
    </AntLayout>
  )
}
