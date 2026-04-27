import toast from 'react-hot-toast'
import type { NavigateFunction } from 'react-router-dom'

/** Один активный toast на все клики гостя — без стека из десятков уведомлений */
const GUEST_AUTH_TOAST_ID = 'marketplace-guest-auth-required'

let lastGuestToastAt = 0
const GUEST_TOAST_DEBOUNCE_MS = 1200

/**
 * Уведомление для гостя: нужен вход / регистрация (вакансии, компании, отклики).
 * Повторные клики по карточкам не плодят окна — обновляется один и тот же toast + лёгкий debounce.
 */
export function showGuestAuthRequiredToast(
  translate: (key: string) => string,
  navigate: NavigateFunction,
): void {
  const now = Date.now()
  if (now - lastGuestToastAt < GUEST_TOAST_DEBOUNCE_MS) {
    return
  }
  lastGuestToastAt = now

  toast.custom(
    (t) => (
      <div
        className="pointer-events-auto max-w-sm rounded-xl border border-indigo-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5"
        role="status"
      >
        <p className="text-sm font-semibold text-slate-900">{translate('guest.needAuthTitle')}</p>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">{translate('guest.needAuthHint')}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            onClick={() => {
              toast.dismiss(t.id)
              navigate('/register')
            }}
          >
            {translate('guest.openRegister')}
          </button>
          <button
            type="button"
            className="rounded-lg border border-indigo-600 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
            onClick={() => {
              toast.dismiss(t.id)
              navigate('/login')
            }}
          >
            {translate('guest.openLogin')}
          </button>
        </div>
      </div>
    ),
    { id: GUEST_AUTH_TOAST_ID, duration: 8000, position: 'top-center' },
  )
}
