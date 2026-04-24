/** Выбрасывается, если браузер заблокировал `window.open` (часто из‑за настроек всплывающих окон). */
export class PopupBlockedError extends Error {
  constructor() {
    super('POPUP_BLOCKED')
    this.name = 'PopupBlockedError'
  }
}

/**
 * Открывает URL в новой вкладке после асинхронного запроса (blob/presigned).
 * Вызов `window.open(blobUrl)` сразу после `await` часто блокируется как popup —
 * поэтому сначала открываем пустую вкладку в том же синхронном обработчике клика.
 */
export async function openInNewTabAfter(getUrl: () => Promise<string>): Promise<void> {
  const tab = window.open('about:blank', '_blank', 'noopener,noreferrer')
  if (!tab) {
    throw new PopupBlockedError()
  }
  try {
    tab.location.href = await getUrl()
  } catch (e) {
    tab.close()
    throw e
  }
}
