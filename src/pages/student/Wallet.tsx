import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { walletApi } from '../../api'
import type { WalletMe } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

interface WithdrawForm {
  amount_kzt: number
  card_last4: string
}

export function StudentWallet() {
  const { t } = useLocale()
  const [loading, setLoading] = useState(true)
  const [wallet, setWallet] = useState<WalletMe | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset } = useForm<WithdrawForm>()

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await walletApi.getMe()
      setWallet(data)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const onWithdraw = async (data: WithdrawForm) => {
    setSubmitting(true)
    try {
      await walletApi.withdraw(data.amount_kzt, data.card_last4)
      toast.success(t('wallet.withdrawSubmitted'))
      reset()
      await load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="student">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('wallet.title')}</h1>

        <Card className="border-indigo-100 bg-indigo-50/40">
          <CardHeader>
            <CardTitle>{t('wallet.balance')}</CardTitle>
          </CardHeader>
          <p className="text-3xl font-bold text-indigo-700">
            {(wallet?.balance_kzt ?? 0).toLocaleString()} ₸
          </p>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('wallet.withdraw')}</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit(onWithdraw)} className="grid gap-4 sm:grid-cols-2">
            <Input
              type="number"
              label={t('wallet.amount')}
              {...register('amount_kzt', { required: true, min: 5000, valueAsNumber: true })}
            />
            <Input
              label={t('wallet.cardLast4')}
              maxLength={4}
              {...register('card_last4', { required: true, minLength: 4, maxLength: 4 })}
            />
            <div className="sm:col-span-2">
              <p className="mb-2 text-xs text-slate-500">{t('wallet.minWithdraw')}</p>
              <Button type="submit" loading={submitting}>{t('wallet.submitWithdraw')}</Button>
            </div>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('wallet.transactions')}</CardTitle>
          </CardHeader>
          <ul className="divide-y text-sm">
            {(wallet?.recent_transactions ?? []).length === 0 ? (
              <li className="py-4 text-slate-500">{t('wallet.noTransactions')}</li>
            ) : (
              wallet?.recent_transactions.map((tx) => (
                <li key={tx.id} className="flex justify-between py-3">
                  <span>{tx.description ?? tx.type}</span>
                  <span className={tx.amount_kzt >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {tx.amount_kzt >= 0 ? '+' : ''}{tx.amount_kzt.toLocaleString()} ₸
                  </span>
                </li>
              ))
            )}
          </ul>
        </Card>
      </div>
    </RoleLayout>
  )
}
