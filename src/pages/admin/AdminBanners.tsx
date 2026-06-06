import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import dayjs, { type Dayjs } from 'dayjs'
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  DatePicker,
  Empty,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Row,
  Space,
  Statistic,
  Table,
  Tabs,
  Tag,
  Typography,
  Upload,
} from 'antd'
import type { UploadFile } from 'antd/es/upload/interface'
import {
  AppstoreOutlined,
  CheckOutlined,
  CloseOutlined,
  CloudUploadOutlined,
  DollarOutlined,
  EyeOutlined,
  LinkOutlined,
  PictureOutlined,
} from '@ant-design/icons'
import { adminBannersApi, type BannerCampaign, type BannerPlacement } from '../../api/banners'
import { BannerSizeRequirements } from '../../components/banners/BannerSizeRequirements'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { PageLoading } from '../../components/ui/Loading'
import { formatAllowedSizesLabel, resolveBannerImageUrl, validateBannerImageFile } from '../../utils/bannerImage'

const { Title, Text, Paragraph } = Typography
const { RangePicker } = DatePicker
const { Dragger } = Upload

type TabKey = 'map' | 'queue' | 'create' | 'pricing'

interface CreateFormValues {
  placement_code: string
  link_url: string
  period: [Dayjs, Dayjs]
  priority: number
}

const PLACEMENT_COLORS: Record<string, string> = {
  home_hero: '#6366f1',
  jobs_inline: '#0ea5e9',
  hackathons_top: '#f59e0b',
  student_dashboard: '#10b981',
  freelance_inline: '#ec4899',
}

function statusColor(status: string): string {
  switch (status) {
    case 'active':
      return 'success'
    case 'pending_review':
      return 'processing'
    case 'rejected':
      return 'error'
    case 'completed':
      return 'default'
    default:
      return 'warning'
  }
}

export function AdminBannersPage() {
  const { t } = useLocale()
  const [tab, setTab] = useState<TabKey>('map')
  const [campaigns, setCampaigns] = useState<BannerCampaign[]>([])
  const [queue, setQueue] = useState<BannerCampaign[]>([])
  const [placements, setPlacements] = useState<BannerPlacement[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [uploading, setUploading] = useState(false)

  const [createImageKey, setCreateImageKey] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [priceEdits, setPriceEdits] = useState<Record<string, { week: number; month: number }>>({})
  const [savingPrice, setSavingPrice] = useState<string | null>(null)

  const [rejectModal, setRejectModal] = useState<{ open: boolean; id: string; reason: string }>({
    open: false,
    id: '',
    reason: '',
  })
  const [approveModal, setApproveModal] = useState<{ open: boolean; campaign: BannerCampaign | null }>({
    open: false,
    campaign: null,
  })

  const [form] = Form.useForm<CreateFormValues>()

  const watchedPlacement = Form.useWatch('placement_code', form)
  const selectedPlacement = useMemo(
    () => placements.find((p) => p.code === watchedPlacement),
    [placements, watchedPlacement],
  )

  const load = () => {
    setLoading(true)
    Promise.all([adminBannersApi.list(), adminBannersApi.queue()])
      .then(([all, q]) => {
        setCampaigns(all.data.campaigns ?? [])
        setPlacements(all.data.placements ?? [])
        setQueue(q.data.campaigns ?? [])
        const pe: Record<string, { week: number; month: number }> = {}
        for (const p of all.data.placements ?? []) {
          pe[p.code] = { week: p.price_week_kzt, month: p.price_month_kzt }
        }
        setPriceEdits(pe)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (placements.length && !form.getFieldValue('placement_code')) {
      form.setFieldsValue({
        placement_code: placements[0]?.code ?? 'home_hero',
        link_url: '/hackathons',
        priority: 10,
        period: [dayjs(), dayjs().add(7, 'day')],
      })
    }
  }, [placements, form])

  const review = async (
    id: string,
    action: 'approve' | 'reject',
    opts?: { reason?: string; starts_at?: string; ends_at?: string },
  ) => {
    setProcessing(id)
    try {
      const { data } = await adminBannersApi.review(id, action, opts)
      if (action === 'approve' && data.starts_at) {
        toast.success(`Баннер выйдет ${dayjs(data.starts_at).format('DD.MM.YYYY')}`)
      } else {
        toast.success(t('moderator.reviewed'))
      }
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setProcessing(null)
    }
  }

  const handleApprove = async () => {
    const c = approveModal.campaign
    if (!c) return
    await review(c.id, 'approve', { starts_at: c.starts_at, ends_at: c.ends_at })
    setApproveModal({ open: false, campaign: null })
  }

  const handleReject = async () => {
    if (!rejectModal.id) return
    await review(rejectModal.id, 'reject', { reason: rejectModal.reason.trim() || undefined })
    setRejectModal({ open: false, id: '', reason: '' })
  }

  const resetCreateForm = () => {
    form.resetFields()
    form.setFieldsValue({
      placement_code: placements[0]?.code ?? 'home_hero',
      link_url: '/hackathons',
      priority: 10,
      period: [dayjs(), dayjs().add(7, 'day')],
    })
    setCreateImageKey('')
    setPreviewUrl('')
    setFileList([])
  }

  const adminCreate = async (values: CreateFormValues) => {
    if (!createImageKey) {
      toast.error(t('banners.uploadError'))
      return
    }
    setCreating(true)
    try {
      await adminBannersApi.create({
        placement_code: values.placement_code,
        image_key: createImageKey,
        link_url: values.link_url,
        starts_at: values.period[0].toISOString(),
        ends_at: values.period[1].toISOString(),
        priority: values.priority,
      })
      toast.success(t('banners.adminCreated'))
      resetCreateForm()
      load()
      setTab('map')
    } catch {
      toast.error(t('common.noResults'))
    } finally {
      setCreating(false)
    }
  }

  const savePricing = async (code: string) => {
    const p = priceEdits[code]
    if (!p) return
    setSavingPrice(code)
    try {
      await adminBannersApi.patchPlacement(code, p.week, p.month)
      toast.success(t('admin.settingsSaved'))
    } catch {
      toast.error(t('common.noResults'))
    } finally {
      setSavingPrice(null)
    }
  }

  const handleUpload = async (file: File, placement: BannerPlacement) => {
    const check = await validateBannerImageFile(file, placement)
    if (!check.ok) {
      toast.error(
        t('banners.imageSizeInvalid')
          .replace('{{actual}}', check.actual)
          .replace('{{expected}}', check.expected),
        { duration: 6000 },
      )
      setFileList([])
      return
    }

    setUploading(true)
    try {
      const { data } = await adminBannersApi.uploadBanner(file, placement.code)
      setCreateImageKey(data.object_key)
      setPreviewUrl(URL.createObjectURL(file))
      setFileList([
        {
          uid: '-1',
          name: file.name,
          status: 'done',
          url: URL.createObjectURL(file),
        },
      ])
    } catch (e) {
      const msg = e instanceof Error ? e.message : t('banners.uploadError')
      toast.error(msg, { duration: 6000 })
      setFileList([])
    } finally {
      setUploading(false)
    }
  }

  if (loading) return <PageLoading />

  const activeListByPlacement = (code: string) =>
    campaigns.filter((c) => {
      if (c.placement_code !== code || c.status !== 'active') return false
      const now = dayjs()
      return !dayjs(c.starts_at).isAfter(now) && dayjs(c.ends_at).isAfter(now)
    })

  const scheduledByPlacement = (code: string) =>
    campaigns.find(
      (c) =>
        c.placement_code === code &&
        c.status === 'active' &&
        dayjs(c.starts_at).isAfter(dayjs()),
    )

  const previewScale = selectedPlacement
    ? Math.min(1, 320 / selectedPlacement.width, 200 / selectedPlacement.height)
    : 1

  const tabItems = [
    {
      key: 'map',
      label: (
        <Space>
          <AppstoreOutlined />
          {t('banners.tab.map')}
        </Space>
      ),
      children: (
        <Row gutter={[16, 16]}>
          {placements.map((p) => {
            const activeList = activeListByPlacement(p.code)
            const active = activeList[0]
            const scheduled = !activeList.length ? scheduledByPlacement(p.code) : undefined
            const slotCampaign = active ?? scheduled
            const accent = PLACEMENT_COLORS[p.code] ?? '#6366f1'
            return (
              <Col key={p.code} xs={24} sm={12} xl={8}>
                <Card
                  hoverable
                  style={{ borderTop: `3px solid ${accent}`, height: '100%' }}
                  styles={{ body: { display: 'flex', flexDirection: 'column', gap: 12 } }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Title level={5} style={{ margin: 0 }}>
                        {p.name}
                      </Title>
                      <Text type="secondary" className="text-xs">
                        {p.width}×{p.height} px
                      </Text>
                    </div>
                    <Tag color={activeList.length ? 'orange' : scheduled ? 'blue' : 'green'}>
                      {activeList.length > 1
                        ? `Карусель: ${activeList.length}`
                        : activeList.length
                          ? t('banners.slotBusy')
                          : scheduled
                            ? 'Запланирован'
                            : t('banners.slotFree')}
                    </Tag>
                  </div>
                  <Paragraph type="secondary" className="!mb-0 text-sm">
                    {p.description}
                  </Paragraph>
                  {slotCampaign ? (
                    <>
                      {slotCampaign.image_url && (
                        <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                          <Image
                            src={resolveBannerImageUrl(slotCampaign.image_url)}
                            alt=""
                            preview={{ cover: <EyeOutlined /> }}
                            style={{ width: '100%', maxHeight: 120, objectFit: 'cover' }}
                          />
                        </div>
                      )}
                      <Row gutter={16}>
                        <Col span={12}>
                          <Statistic title={t('banners.impressions')} value={slotCampaign.impressions} />
                        </Col>
                        <Col span={12}>
                          <Statistic title={t('banners.clicks')} value={slotCampaign.clicks} />
                        </Col>
                      </Row>
                      <Text type="secondary" className="text-xs">
                        {t('banners.period')}: {dayjs(slotCampaign.starts_at).format('DD.MM.YYYY')} —{' '}
                        {dayjs(slotCampaign.ends_at).format('DD.MM.YYYY')}
                      </Text>
                    </>
                  ) : (
                    <div
                      className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 py-8 text-slate-400"
                      style={{ minHeight: 100 }}
                    >
                      <PictureOutlined style={{ fontSize: 28 }} />
                      <Text type="secondary" className="mt-2 text-xs">
                        {t('banners.slotFree')}
                      </Text>
                    </div>
                  )}
                  <div className="mt-auto flex justify-between text-xs text-slate-500">
                    <span>
                      {t('banners.priceWeek')}: {p.price_week_kzt.toLocaleString()} ₸
                    </span>
                    <span>
                      {t('banners.priceMonth')}: {p.price_month_kzt.toLocaleString()} ₸
                    </span>
                  </div>
                </Card>
              </Col>
            )
          })}
        </Row>
      ),
    },
    {
      key: 'queue',
      label: (
        <Badge count={queue.length} size="small" offset={[6, 0]}>
          <Space>
            <CheckOutlined />
            {t('banners.tab.queue')}
          </Space>
        </Badge>
      ),
      children:
        queue.length === 0 ? (
          <Empty description={t('banners.queueEmpty')} />
        ) : (
          <Row gutter={[16, 16]}>
            {queue.map((c) => (
              <Col key={c.id} xs={24} lg={12}>
                <Card>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    {c.image_url && (
                      <div className="shrink-0 overflow-hidden rounded-lg border">
                        <Image
                          src={c.image_url}
                          alt=""
                          width={160}
                          height={100}
                          style={{ objectFit: 'cover' }}
                          preview={{ cover: <EyeOutlined /> }}
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag color="blue">{c.placement_code}</Tag>
                        <Tag color={statusColor(c.status)}>{t(`banners.status.${c.status}` as 'banners.status.active')}</Tag>
                      </div>
                      {c.recruiter_email && (
                        <Text type="secondary" className="block text-sm">
                          {c.recruiter_email}
                        </Text>
                      )}
                      {placements.find((p) => p.code === c.placement_code) && (
                        <BannerSizeRequirements placement={placements.find((p) => p.code === c.placement_code)!} />
                      )}
                      <Statistic
                        title={t('banners.total')}
                        value={c.amount_kzt}
                        suffix="₸"
                        valueStyle={{ fontSize: 18 }}
                      />
                      <Text type="secondary" className="block text-xs">
                        {t('banners.period')}: {dayjs(c.starts_at).format('DD.MM.YYYY HH:mm')} —{' '}
                        {dayjs(c.ends_at).format('DD.MM.YYYY HH:mm')}
                      </Text>
                      <a href={c.link_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm">
                        <LinkOutlined />
                        {c.link_url}
                      </a>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-4">
                    <Button
                      type="primary"
                      icon={<CheckOutlined />}
                      loading={processing === c.id}
                      onClick={() => setApproveModal({ open: true, campaign: c })}
                    >
                      {t('moderator.approve')}
                    </Button>
                    <Button
                      danger
                      icon={<CloseOutlined />}
                      disabled={processing === c.id}
                      onClick={() => setRejectModal({ open: true, id: c.id, reason: '' })}
                    >
                      {t('moderator.reject')}
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        ),
    },
    {
      key: 'create',
      label: (
        <Space>
          <CloudUploadOutlined />
          {t('banners.tab.create')}
        </Space>
      ),
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={10}>
            <Card title={t('banners.livePreview')} className="sticky top-4">
              <div className="flex flex-col items-center gap-4">
                <div
                  className="relative overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100"
                  style={{
                    width: selectedPlacement ? selectedPlacement.width * previewScale : 280,
                    height: selectedPlacement ? selectedPlacement.height * previewScale : 180,
                    transition: 'width 0.2s, height 0.2s',
                  }}
                >
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-slate-400">
                      <PictureOutlined style={{ fontSize: 32 }} />
                      <Text type="secondary" className="mt-2 text-xs">
                        {selectedPlacement
                          ? `${selectedPlacement.width}×${selectedPlacement.height}`
                          : '—'}
                      </Text>
                    </div>
                  )}
                </div>
                {selectedPlacement && (
                  <BannerSizeRequirements placement={selectedPlacement} className="w-full" />
                )}
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={14}>
            <Card title={t('banners.adminCreate')}>
              <Alert type="info" showIcon title={t('banners.adminCreateHint')} className="mb-6" />
              <Form<CreateFormValues>
                form={form}
                layout="vertical"
                requiredMark="optional"
                onFinish={adminCreate}
                initialValues={{
                  placement_code: 'home_hero',
                  link_url: '/hackathons',
                  priority: 10,
                  period: [dayjs(), dayjs().add(7, 'day')],
                }}
              >
                <Form.Item name="placement_code" hidden>
                  <Input />
                </Form.Item>
                <Form.Item label={t('banners.placement')} required>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {placements.map((p) => {
                      const selected = watchedPlacement === p.code
                      const accent = PLACEMENT_COLORS[p.code] ?? '#6366f1'
                      return (
                        <button
                          key={p.code}
                          type="button"
                          onClick={() => {
                            form.setFieldValue('placement_code', p.code)
                            if (createImageKey) {
                              setCreateImageKey('')
                              setPreviewUrl('')
                              setFileList([])
                            }
                          }}
                          className={`rounded-xl border-2 p-3 text-left transition-all ${
                            selected
                              ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full"
                              style={{ background: accent }}
                            />
                            <span className="font-medium text-sm">{p.name}</span>
                          </div>
                          <Text type="secondary" className="mt-1 block text-xs">
                            {formatAllowedSizesLabel(p)} · {p.price_week_kzt.toLocaleString()} ₸/{t('banners.priceWeek').toLowerCase()}
                          </Text>
                        </button>
                      )
                    })}
                  </div>
                </Form.Item>

                <Form.Item label={t('banners.uploadImage')} required>
                  {selectedPlacement && (
                    <BannerSizeRequirements placement={selectedPlacement} className="mb-3" />
                  )}
                  <Dragger
                    accept="image/png,image/jpeg,image/webp"
                    maxCount={1}
                    fileList={fileList}
                    disabled={!watchedPlacement || uploading}
                    showUploadList={{ showRemoveIcon: true }}
                    onRemove={() => {
                      setCreateImageKey('')
                      setPreviewUrl('')
                      setFileList([])
                    }}
                    beforeUpload={(file) => {
                      if (!selectedPlacement) {
                        toast.error(t('banners.fillAll'))
                        return Upload.LIST_IGNORE
                      }
                      void handleUpload(file, selectedPlacement)
                      return false
                    }}
                  >
                    <p className="ant-upload-drag-icon">
                      <CloudUploadOutlined />
                    </p>
                    <p className="ant-upload-text">{t('banners.uploadDragHint')}</p>
                    <p className="ant-upload-hint">
                      {selectedPlacement
                        ? formatAllowedSizesLabel(selectedPlacement)
                        : 'PNG, JPG, JPEG, WEBP · max 10 MB'}
                    </p>
                  </Dragger>
                </Form.Item>

                <Form.Item
                  name="link_url"
                  label={t('banners.linkUrl')}
                  rules={[{ required: true, message: t('banners.fillAll') }]}
                >
                  <Input prefix={<LinkOutlined />} placeholder="https:// или /hackathons" />
                </Form.Item>

                <Form.Item
                  name="period"
                  label={t('banners.period')}
                  rules={[{ required: true, message: t('banners.fillAll') }]}
                >
                  <RangePicker
                    showTime={{ format: 'HH:mm' }}
                    format="DD.MM.YYYY HH:mm"
                    className="w-full"
                    disabledDate={(current) => current && current < dayjs().startOf('day')}
                  />
                </Form.Item>

                <Form.Item name="priority" label="Priority">
                  <InputNumber min={0} max={100} className="w-full" />
                </Form.Item>

                <Form.Item className="mb-0">
                  <Space>
                    <Button type="primary" htmlType="submit" loading={creating} disabled={!createImageKey}>
                      {t('banners.publishPlatform')}
                    </Button>
                    <Button onClick={resetCreateForm}>{t('common.cancel')}</Button>
                  </Space>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>
      ),
    },
    {
      key: 'pricing',
      label: (
        <Space>
          <DollarOutlined />
          {t('banners.tab.pricing')}
        </Space>
      ),
      children: (
        <Card>
          <Table
            rowKey="code"
            pagination={false}
            dataSource={placements}
            columns={[
              {
                title: t('banners.placement'),
                dataIndex: 'name',
                render: (name: string, row: BannerPlacement) => (
                  <div>
                    <Text strong>{name}</Text>
                    <br />
                    <Text type="secondary" className="text-xs">
                      {row.code} · {row.width}×{row.height}
                    </Text>
                  </div>
                ),
              },
              {
                title: t('banners.priceWeek'),
                width: 180,
                render: (_: unknown, row: BannerPlacement) => (
                  <InputNumber
                    min={0}
                    step={1000}
                    formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                    value={priceEdits[row.code]?.week ?? row.price_week_kzt}
                    onChange={(v) =>
                      setPriceEdits((prev) => ({
                        ...prev,
                        [row.code]: { ...prev[row.code], week: Number(v ?? 0) },
                      }))
                    }
                    addonAfter="₸"
                    className="w-full"
                  />
                ),
              },
              {
                title: t('banners.priceMonth'),
                width: 180,
                render: (_: unknown, row: BannerPlacement) => (
                  <InputNumber
                    min={0}
                    step={1000}
                    formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                    value={priceEdits[row.code]?.month ?? row.price_month_kzt}
                    onChange={(v) =>
                      setPriceEdits((prev) => ({
                        ...prev,
                        [row.code]: { ...prev[row.code], month: Number(v ?? 0) },
                      }))
                    }
                    addonAfter="₸"
                    className="w-full"
                  />
                ),
              },
              {
                title: '',
                width: 120,
                render: (_: unknown, row: BannerPlacement) => (
                  <Button
                    type="primary"
                    size="small"
                    loading={savingPrice === row.code}
                    onClick={() => savePricing(row.code)}
                  >
                    {t('common.save')}
                  </Button>
                ),
              },
            ]}
          />
        </Card>
      ),
    },
  ]

  return (
    <RoleLayout role="admin">
      <div className="space-y-4">
        <div>
          <Title level={2} style={{ marginBottom: 4 }}>
            {t('banners.adminTitle')}
          </Title>
          <Text type="secondary">{t('banners.adminSubtitle')}</Text>
        </div>

        <Tabs activeKey={tab} onChange={(k) => setTab(k as TabKey)} items={tabItems} size="large" />

        <Modal
          title="Одобрить баннер"
          open={approveModal.open}
          onCancel={() => setApproveModal({ open: false, campaign: null })}
          onOk={handleApprove}
          okText={t('moderator.approve')}
          okButtonProps={{ loading: processing === approveModal.campaign?.id }}
          cancelText={t('common.cancel')}
        >
          {approveModal.campaign && (
            <div className="space-y-2 text-sm">
              <p>
                <strong>Период:</strong>{' '}
                {dayjs(approveModal.campaign.starts_at).format('DD.MM.YYYY')} —{' '}
                {dayjs(approveModal.campaign.ends_at).format('DD.MM.YYYY')}
              </p>
              <p>
                <strong>Ссылка:</strong> {approveModal.campaign.link_url}
              </p>
              <p className="text-slate-500">
                Если дата начала прошла, система автоматически сдвинет показ на ближайший свободный слот.
              </p>
            </div>
          )}
        </Modal>

        <Modal
          title={t('banners.rejectModalTitle')}
          open={rejectModal.open}
          onCancel={() => setRejectModal({ open: false, id: '', reason: '' })}
          onOk={handleReject}
          okText={t('moderator.reject')}
          okButtonProps={{ danger: true, loading: processing === rejectModal.id }}
          cancelText={t('common.cancel')}
        >
          <Input.TextArea
            rows={4}
            value={rejectModal.reason}
            onChange={(e) => setRejectModal((prev) => ({ ...prev, reason: e.target.value }))}
            placeholder={t('banners.rejectReason')}
          />
        </Modal>
      </div>
    </RoleLayout>
  )
}
