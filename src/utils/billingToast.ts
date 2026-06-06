import toast from 'react-hot-toast'
import type { NavigateFunction } from 'react-router-dom'
import type { ApiError } from '../api/client'

type TFn = (key: string) => string

export function showBillingUpsellToast(t: TFn, navigate: NavigateFunction, err: ApiError) {
  const code = err.code ?? ''
  switch (code) {
    case 'verification_required':
      toast.error(t('billing.verificationRequired'), { duration: 6000 })
      navigate('/recruiter/profile')
      return
    case 'subscription_required':
      toast.error(t('billing.subscriptionRequired'), { duration: 5000 })
      navigate('/recruiter/billing?tab=compare')
      return
    case 'plan_limit_reached':
      toast.error(t('billing.planLimitReached'), { duration: 5000 })
      navigate('/recruiter/billing?tab=compare')
      return
    default:
      toast.error(err.message || t('common.noResults'))
  }
}
