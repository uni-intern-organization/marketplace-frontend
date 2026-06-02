import toast from 'react-hot-toast'
import type { NavigateFunction } from 'react-router-dom'
import { ApiError } from '../api/client'

export function isBillingLimitError(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.code === 'subscription_required' || error.code === 'plan_limit_reached')
  )
}

export function showBillingUpsellToast(
  t: (key: string) => string,
  navigate: NavigateFunction,
  error?: unknown,
) {
  const isLimit = error instanceof ApiError && error.code === 'plan_limit_reached'
  const message = isLimit ? t('billing.limitReached') : t('billing.proRequired')
  toast.error(
    <span>
      {message}{' '}
      <button
        type="button"
        className="ml-1 font-semibold underline"
        onClick={() => {
          toast.dismiss()
          navigate('/recruiter/billing')
        }}
      >
        {t('billing.upgradeCta')}
      </button>
    </span>,
    { duration: 6000 },
  )
}
