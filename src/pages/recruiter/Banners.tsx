import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { bannersApi, type BannerCampaign, type BannerPlacement } from '../../api/banners'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'

function statusLabel(status: string, t: (k: string) => string): string {
  const key = `banners.status.${status}`
  const v = t(key)
  return v !== key ? v : status
}

export function RecruiterBannersPage() {
  const { t } = useLocale()
  const [placements, setPlacements] = useState<BannerPlacement[]>([])
  const [campaigns, setCampaigns] = useState<BannerCampaign[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    Promise.all([bannersApi.listPlacements(), bannersApi.listMine()])
      .then(([p, m]) => {
        setPlacements(p.data.placements ?? [])
        setCampaigns(m.data.campaigns ?? [])
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <PageLoading />

  return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{t('banners.promotionTitle')}</h1>
            <p className="mt-1 text-sm text-slate-600">{t('banners.promotionSubtitle')}</p>
          </div>
          <Link to="/recruiter/promotion/new">
            <Button>{t('banners.createCampaign')}</Button>
          </Link>
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold">{t('banners.placementsMap')}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {placements.map((p) => (
              <Card key={p.code} className="space-y-2">
                <p className="font-semibold">{p.name}</p>
                <p className="text-xs text-slate-500">{p.description}</p>
                <p className="text-sm">{p.width}×{p.height} px</p>
                <p className="text-sm font-medium">
                  {t('banners.priceWeek')}: {p.price_week_kzt.toLocaleString()} ₸ · {t('banners.priceMonth')}: {p.price_month_kzt.toLocaleString()} ₸
                </p>
                <p className={`text-sm ${p.is_free ? 'text-green-700' : 'text-amber-700'}`}>
                  {p.is_free ? t('banners.slotFree') : `${t('banners.slotBusy')}${p.occupied_until ? ` — ${new Date(p.occupied_until).toLocaleDateString()}` : ''}`}
                </p>
                <Link to={`/recruiter/promotion/new?placement=${p.code}`}>
                  <Button size="sm" variant="outline">{t('banners.applySlot')}</Button>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold">{t('banners.historyTitle')}</h2>
          {campaigns.length === 0 ? (
            <p className="text-slate-500">{t('banners.historyEmpty')}</p>
          ) : (
            <ul className="space-y-3">
              {campaigns.map((c) => (
                <li key={c.id}>
                  <Card className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {c.image_url && (
                        <img src={c.image_url} alt="" className="h-16 w-24 rounded object-cover" />
                      )}
                      <div>
                        <p className="font-medium">{c.placement_code}</p>
                        <p className="text-sm text-slate-500">
                          {statusLabel(c.status, t)} · {new Date(c.starts_at).toLocaleDateString()} — {new Date(c.ends_at).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-slate-400">
                          {t('banners.impressions')}: {c.impressions} · {t('banners.clicks')}: {c.clicks} · {c.amount_kzt.toLocaleString()} ₸
                        </p>
                      </div>
                    </div>
                    <Link to={`/recruiter/promotion/${c.id}`}>
                      <Button size="sm" variant="outline">{t('banners.viewCampaign')}</Button>
                    </Link>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
  )
}
