import { Outlet } from 'react-router-dom'
import { Layout as AntLayout } from 'antd'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

const { Content } = AntLayout

export function Layout() {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Navbar />
      <Content style={{ maxWidth: 1280, width: '100%', margin: '0 auto', padding: '16px 24px', flex: 1 }}>
        <Outlet />
      </Content>
      <Footer />
    </AntLayout>
  )
}
