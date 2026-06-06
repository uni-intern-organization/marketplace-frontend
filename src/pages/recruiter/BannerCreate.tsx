import { useEffect, useState } from 'react'

import { Link, useNavigate, useSearchParams } from 'react-router-dom'

import toast from 'react-hot-toast'

import { bannersApi, type BannerPlacement } from '../../api/banners'

import { publicApi } from '../../api/client'

import { BannerSizeRequirements } from '../../components/banners/BannerSizeRequirements'

import { useLocale } from '../../contexts/LocaleContext'

import { Button } from '../../components/ui/Button'

import { Card } from '../../components/ui/Card'

import { Input } from '../../components/ui/Input'

import { Select } from '../../components/ui/Select'

import { PageLoading } from '../../components/ui/Loading'

import { formatAllowedSizesLabel, validateBannerImageFile } from '../../utils/bannerImage'



export function BannerCreatePage() {

  const { t } = useLocale()

  const navigate = useNavigate()

  const [params] = useSearchParams()

  const [placements, setPlacements] = useState<BannerPlacement[]>([])

  const [loading, setLoading] = useState(true)

  const [submitting, setSubmitting] = useState(false)

  const [uploading, setUploading] = useState(false)

  const [placement, setPlacement] = useState(params.get('placement') ?? '')

  const [linkUrl, setLinkUrl] = useState('')

  const [imageKey, setImageKey] = useState('')

  const [previewUrl, setPreviewUrl] = useState('')

  const [startsAt, setStartsAt] = useState('')

  const [endsAt, setEndsAt] = useState('')

  const [quote, setQuote] = useState<number | null>(null)

  const [rules, setRules] = useState('')



  useEffect(() => {

    bannersApi

      .listPlacements()

      .then(({ data }) => setPlacements(data.placements ?? []))

      .finally(() => setLoading(false))

    publicApi

      .get('/api/public/banner-rules')

      .then(({ data }) => {

        const v = data as { rules_text?: string }

        if (v?.rules_text) setRules(v.rules_text)

      })

      .catch(() => {})

  }, [])



  useEffect(() => {

    if (!placement || !startsAt || !endsAt) {

      setQuote(null)

      return

    }

    bannersApi

      .quote(placement, new Date(startsAt).toISOString(), new Date(endsAt).toISOString())

      .then(({ data }) => setQuote(data.amount_kzt))

      .catch(() => setQuote(null))

  }, [placement, startsAt, endsAt])



  const selected = placements.find((p) => p.code === placement)



  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {

    const file = e.target.files?.[0]

    if (!file || !selected) return



    const check = await validateBannerImageFile(file, selected)

    if (!check.ok) {

      toast.error(

        t('banners.imageSizeInvalid')

          .replace('{{actual}}', check.actual)

          .replace('{{expected}}', check.expected),

        { duration: 6000 },

      )

      e.target.value = ''

      return

    }



    setUploading(true)

    try {

      const { data } = await bannersApi.uploadBanner(file, placement)

      setImageKey(data.object_key)

      setPreviewUrl(URL.createObjectURL(file))

    } catch (err) {

      toast.error(err instanceof Error ? err.message : t('banners.uploadError'), { duration: 6000 })

      e.target.value = ''

    } finally {

      setUploading(false)

    }

  }



  const submit = async () => {

    if (!placement || !imageKey || !linkUrl || !startsAt || !endsAt) {

      toast.error(t('banners.fillAll'))

      return

    }

    setSubmitting(true)

    try {

      const { data: campaign } = await bannersApi.create({

        placement_code: placement,

        image_key: imageKey,

        link_url: linkUrl,

        starts_at: new Date(startsAt).toISOString(),

        ends_at: new Date(endsAt).toISOString(),

      })

      await bannersApi.submit(campaign.id)

      toast.success(t('banners.submitted'))

      navigate(`/recruiter/promotion/${campaign.id}`)

    } catch (e) {

      toast.error(e instanceof Error ? e.message : t('common.noResults'))

    } finally {

      setSubmitting(false)

    }

  }



  if (loading) return <PageLoading />



  return (

      <div className="mx-auto max-w-xl space-y-6">

        <Link to="/recruiter/promotion" className="text-sm text-indigo-600 hover:underline">{t('common.back')}</Link>

        <h1 className="text-2xl font-bold">{t('banners.createCampaign')}</h1>



        <Card className="space-y-4">

          <Select

            label={t('banners.placement')}

            value={placement}

            onChange={(e) => {

              setPlacement(e.target.value)

              setImageKey('')

              setPreviewUrl('')

            }}

            options={[

              { value: '', label: '—' },

              ...placements.map((p) => ({ value: p.code, label: `${p.name} (${formatAllowedSizesLabel(p)})` })),

            ]}

          />

          {selected && <BannerSizeRequirements placement={selected} />}

          <div>

            <label className="text-sm font-medium">{t('banners.uploadImage')}</label>

            <input

              type="file"

              accept="image/png,image/jpeg,image/webp"

              className="mt-1 block w-full text-sm"

              disabled={!selected || uploading}

              onChange={onFile}

            />

            {selected && (

              <p className="mt-1 text-xs text-slate-500">{formatAllowedSizesLabel(selected)}</p>

            )}

          </div>

          {previewUrl && <img src={previewUrl} alt="" className="max-h-40 rounded border" />}

          <Input label={t('banners.linkUrl')} value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="https:// или /jobs/..." />

          <Input label={t('banners.startsAt')} type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} />

          <Input label={t('banners.endsAt')} type="datetime-local" value={endsAt} onChange={(e) => setEndsAt(e.target.value)} />

          {quote != null && (

            <p className="text-lg font-bold">{t('banners.total')}: {quote.toLocaleString()} ₸</p>

          )}

          {rules && (

            <div className="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">

              <p className="font-medium">{t('banners.rulesTitle')}</p>

              <p className="mt-1">{rules}</p>

            </div>

          )}

          <Button loading={submitting} onClick={submit}>{t('banners.payAndSubmit')}</Button>

        </Card>

      </div>

  )

}

