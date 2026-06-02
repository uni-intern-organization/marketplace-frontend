import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { useLocale } from '../../contexts/LocaleContext'
import type { BillingPlan } from '../../types/billing'
import { billingPlanName } from '../../utils/billingTranslations'

interface CheckoutModalProps {
  open: boolean
  plan: BillingPlan | null
  onClose: () => void
  onConfirm: () => Promise<void>
}

export function CheckoutModal({ open, plan, onClose, onConfirm }: CheckoutModalProps) {
  const { t } = useLocale()
  const [loading, setLoading] = useState(false)
  const [card, setCard] = useState('4242 4242 4242 4242')

  const confirm = async () => {
    setLoading(true)
    try {
      await onConfirm()
      onClose()
    } finally {
      setLoading(false)
    }
  }

  if (!plan) return null

  return (
    <Modal isOpen={open} onClose={onClose} title={t('billing.checkoutTitle')}>
      <div className="space-y-4">
        <p className="text-sm text-slate-600">{t('billing.checkoutDemo')}</p>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="font-semibold">{billingPlanName(t, plan.id, plan.name)}</p>
          <p className="text-lg font-bold text-indigo-600">
            {plan.price_kzt === 0 ? t('billing.freePrice') : `${plan.price_kzt.toLocaleString()} ₸`}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">{t('billing.cardNumber')}</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={card}
            onChange={(e) => setCard(e.target.value)}
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>{t('common.cancel')}</Button>
          <Button loading={loading} onClick={confirm}>{t('billing.checkoutPay')}</Button>
        </div>
      </div>
    </Modal>
  )
}
