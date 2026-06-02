import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Layout, Row, Col, Typography, Space } from 'antd'
import { useLocale } from '../../contexts/LocaleContext'

const { Footer: AntFooter } = Layout
const { Title, Text } = Typography

const footerLinkStyle: CSSProperties = {
  color: '#1677ff',
  display: 'block',
}

export function Footer() {
  const { t } = useLocale()
  const footerSections = [
    {
      title: t('footer.vacancies'),
      links: [
        { to: '/', label: t('footer.allVacancies') },
        { to: '/jobs', label: t('footer.searchInternships') },
      ],
    },
    {
      title: t('footer.forRecruiters'),
      links: [
        { to: '/recruiter/jobs', label: t('footer.myVacancies') },
        { to: '/recruiter/jobs/new', label: t('footer.postVacancy') },
        { to: '/recruiter/applications', label: t('footer.applications') },
      ],
    },
    {
      title: t('footer.about'),
      links: [
        { to: '/', label: t('footer.main') },
        { to: '/blog', label: t('footer.blog') },
        { to: '/login', label: t('footer.login') },
        { to: '/register', label: t('footer.register') },
      ],
    },
  ]

  return (
    <AntFooter style={{ marginTop: 'auto', padding: '40px 24px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <Row gutter={[32, 32]}>
          <Col xs={24} sm={12} lg={6}>
            <Link to="/">
              <Title level={4} style={{ margin: 0, color: '#1677ff' }}>
                jumpy
              </Title>
            </Link>
            <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
              {t('footer.description')}
            </Text>
          </Col>
          {footerSections.map((section) => (
            <Col xs={24} sm={12} lg={6} key={section.title}>
              <Text strong type="secondary" style={{ textTransform: 'uppercase', fontSize: 12 }}>
                {section.title}
              </Text>
              <Space orientation="vertical" size={4} style={{ display: 'flex', marginTop: 12 }}>
                {section.links.map((link) => (
                  <Link key={link.to} to={link.to} style={footerLinkStyle}>
                    {link.label}
                  </Link>
                ))}
              </Space>
            </Col>
          ))}
        </Row>
        <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid #f0f0f0', textAlign: 'center' }}>
          <Text type="secondary">
            © {new Date().getFullYear()} jumpy. {t('footer.copyright')}
          </Text>
        </div>
      </div>
    </AntFooter>
  )
}
