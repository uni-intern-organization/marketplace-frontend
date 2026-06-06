import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import dayjs from 'dayjs'
import { Card, Col, DatePicker, Row, Statistic, Table, Tag } from 'antd'
import { adminApi, type AdminAnalytics } from '../../api/admin'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { PageLoading } from '../../components/ui/Loading'

const { RangePicker } = DatePicker

export function AdminAnalyticsPage() {
  const { t } = useLocale()
  const [data, setData] = useState<AdminAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
    dayjs().startOf('month'),
    dayjs(),
  ])

  const load = () => {
    setLoading(true)
    adminApi
      .getAnalytics(range[0].format('YYYY-MM-DD'), range[1].format('YYYY-MM-DD'))
      .then(({ data: d }) => setData(d))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  if (loading && !data) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-800">Аналитика платформы</h1>
          <div className="flex flex-wrap items-center gap-2">
            <RangePicker value={range} onChange={(v) => v && setRange(v as [dayjs.Dayjs, dayjs.Dayjs])} />
            <button
              type="button"
              className="rounded bg-indigo-600 px-4 py-2 text-sm text-white"
              onClick={load}
            >
              {t('common.find')}
            </button>
            <Link to="/admin/banners" className="text-sm text-indigo-600 hover:underline">
              Создать баннер
            </Link>
          </div>
        </div>

        {data && (
          <>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} lg={6}>
                <Card>
                  <Statistic
                    title="Новые студенты"
                    value={data.students.new_count}
                    suffix={
                      <Tag color={data.students.growth_percent >= 0 ? 'green' : 'red'}>
                        {data.students.growth_percent >= 0 ? '+' : ''}
                        {data.students.growth_percent.toFixed(1)}%
                      </Tag>
                    }
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card>
                  <Statistic
                    title="Платные работодатели"
                    value={data.paid_recruiters.current_count}
                    suffix={
                      <Tag color={data.paid_recruiters.change_percent >= 0 ? 'green' : 'red'}>
                        {data.paid_recruiters.change_percent >= 0 ? '+' : ''}
                        {data.paid_recruiters.change_percent.toFixed(1)}%
                      </Tag>
                    }
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card>
                  <Statistic title="Выручка" value={data.revenue.total_kzt} suffix="₸" />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card>
                  <Statistic title="Подписки" value={data.revenue.subscriptions_kzt} suffix="₸" />
                </Card>
              </Col>
            </Row>

            <Card title="Источники регистрации студентов">
              <Table
                size="small"
                pagination={false}
                dataSource={data.students.by_source.map((s, i) => ({ key: i, ...s }))}
                columns={[
                  { title: 'Источник', dataIndex: 'source' },
                  { title: 'Количество', dataIndex: 'count' },
                ]}
              />
            </Card>

            <Card title="Топ вакансий по откликам">
              <Table
                size="small"
                pagination={false}
                dataSource={data.top_vacancies.map((v) => ({ key: v.id, ...v }))}
                columns={[
                  { title: 'ID', dataIndex: 'id', ellipsis: true },
                  { title: 'Город', dataIndex: 'city' },
                  { title: 'Отклики', dataIndex: 'applications' },
                ]}
              />
            </Card>

            <Card title="Активность по городам">
              <Table
                size="small"
                pagination={false}
                dataSource={data.city_activity.map((c, i) => ({ key: i, ...c }))}
                columns={[
                  { title: 'Город', dataIndex: 'city' },
                  { title: 'Студенты', dataIndex: 'students' },
                  { title: 'Отклики', dataIndex: 'applications' },
                  { title: 'Вакансии', dataIndex: 'active_vacancies' },
                ]}
              />
            </Card>
          </>
        )}
      </div>
    </RoleLayout>
  )
}
