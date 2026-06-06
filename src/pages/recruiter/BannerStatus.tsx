import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { bannersApi, type BannerCampaign } from '../../api/banners'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function BannerStatusPage() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [campaign, setCampaign] = useState<BannerCampaign | null>(null)
  const [loading, setLoading] = useState(true)
  const [extendDate, setExtendDate] = useState('')
  const [extending, setExtending] = useState(false)

  useEffect(() => {
    if (!id) return
    bannersApi
      .get(id)
      .then(({ data }) => setCampaign(data))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [id, t])

  const extend = async () => {
    if (!id || !extendDate) return
    setExtending(true)
    try {
      const { data } = await bannersApi.extend(id, new Date(extendDate).toISOString())
      toast.success(t('banners.extendCreated'))
      window.location.href = `/recruiter/promotion/${data.id}`
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setExtending(false)
    }
  }

  if (loading) return <PageLoading />
  if (!campaign) return <p>{t('common.noResults')}</p>

  return (
      <div className="mx-auto max-w-xl space-y-6">
        <Link to="/recruiter/promotion" className="text-sm text-indigo-600 hover:underline">{t('common.back')}</Link>
        <h1 className="text-2xl font-bold">{t('banners.campaignStatus')}</h1>

        <Card className="space-y-3">
          {campaign.image_url && (
            <img src={campaign.image_url} alt="" className="w-full max-h-48 rounded object-contain" />
          )}
          <p><span className="text-slate-500">{t('banners.placement')}:</span> {campaign.placement_code}</p>
          <p><span className="text-slate-500">{t('common.status')}:</span> {campaign.status}</p>
          <p><span className="text-slate-500">{t('banners.period')}:</span> {new Date(campaign.starts_at).toLocaleString()} — {new Date(campaign.ends_at).toLocaleString()}</p>
          <p><span className="text-slate-500">{t('banners.impressions')}:</span> {campaign.impressions}</p>
          <p><span className="text-slate-500">{t('banners.clicks')}:</span> {campaign.clicks}</p>
          <p><span className="text-slate-500">{t('banners.total')}:</span> {campaign.amount_kzt.toLocaleString()} ₸</p>
          {campaign.reject_reason && (
            <p className="text-red-600">{t('banners.rejectReason')}: {campaign.reject_reason}</p>
          )}
        </Card>

        {(campaign.status === 'active' || campaign.status === 'completed') && (
          <Card className="space-y-3">
            <h2 className="font-semibold">{t('banners.extendTitle')}</h2>
            <Input label={t('banners.endsAt')} type="datetime-local" value={extendDate} onChange={(e) => setExtendDate(e.target.value)} />
            <Button loading={extending} onClick={extend}>{t('banners.extend')}</Button>
          </Card>
        )}
      </div>
  )
}
