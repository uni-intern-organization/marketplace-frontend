import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { adminApi, type AdminTransaction } from '../../api/admin'
import type { Withdrawal } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function AdminFinances() {
  const { t } = useLocale()
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([])
  const [transactions, setTransactions] = useState<AdminTransaction[]>([])
  const [escrowHeld, setEscrowHeld] = useState(0)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    Promise.all([adminApi.listWithdrawals('pending'), adminApi.listTransactions()])
      .then(([w, tx]) => {
        setWithdrawals(w.data.withdrawals ?? [])
        setTransactions(tx.data.transactions ?? [])
        setEscrowHeld(tx.data.escrow_held_kzt ?? 0)
      })
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const process = async (id: string, approve: boolean) => {
    setProcessing(id)
    try {
      await adminApi.processWithdrawal(id, approve)
      toast.success(t('admin.withdrawalProcessed'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setProcessing(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.financesTitle')}</h1>
        <Card className="border-green-100 bg-green-50/40">
          <CardHeader><CardTitle>{t('admin.escrowHeld')}</CardTitle></CardHeader>
          <p className="text-2xl font-bold">{escrowHeld.toLocaleString()} ₸</p>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t('admin.transactionsTitle')}</CardTitle></CardHeader>
          {(transactions ?? []).length === 0 ? (
            <p className="text-slate-500">{t('admin.transactionsEmpty')}</p>
          ) : (
            <ul className="divide-y text-sm">
              {transactions.map((tx) => (
                <li key={tx.id} className="flex flex-wrap justify-between gap-2 py-2">
                  <span>
                    {tx.purpose ?? tx.type ?? '—'} — {tx.description ?? '—'}
                    {tx.manually_activated && (
                      <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
                        Активировано вручную
                      </span>
                    )}
                  </span>
                  <span className="font-medium">{tx.amount_kzt.toLocaleString()} ₸</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <CardHeader><CardTitle>{t('admin.pendingWithdrawals')}</CardTitle></CardHeader>
          {(withdrawals ?? []).length === 0 ? (
            <p className="text-slate-500">{t('admin.noWithdrawals')}</p>
          ) : (
            <ul className="divide-y">
              {withdrawals.map((w) => (
                <li key={w.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">{w.amount_kzt.toLocaleString()} ₸</p>
                    <p className="text-xs text-slate-500">**** {w.card_last4} · {w.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" loading={processing === w.id} onClick={() => process(w.id, true)}>
                      {t('admin.approve')}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => process(w.id, false)}>
                      {t('admin.reject')}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </RoleLayout>
  )
}
