import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { hackathonsApi } from '../../api'
import type { Hackathon } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'

export function RecruiterHackathons() {
  const { t } = useLocale()
  const [list, setList] = useState<Hackathon[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    hackathonsApi
      .listMine()
      .then(({ data }) => setList(data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoading />

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{t('hackathons.myEvents')}</h1>
        <Link to="/recruiter/hackathons/new"><Button>{t('hackathons.create')}</Button></Link>
      </div>
      <ul className="mt-6 space-y-3">
        {list.map((h) => (
          <li key={h.id} className="border rounded p-4">
            <p className="font-semibold">{h.title}</p>
            <p className="text-sm text-slate-500">{h.status} · {h.registration_count ?? 0} {t('hackathons.participants')}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
