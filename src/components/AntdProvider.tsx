import { ConfigProvider, App as AntApp } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import enUS from 'antd/locale/en_US'
import kkKZ from 'antd/locale/kk_KZ'
import { useLocale } from '../contexts/LocaleContext'
import type { Locale } from '../i18n/translations'
import { antdTheme } from '../config/antdTheme'

const antdLocales: Record<Locale, typeof ruRU> = {
  ru: ruRU,
  en: enUS,
  kk: kkKZ,
}

export function AntdProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale()

  return (
    <ConfigProvider locale={antdLocales[locale]} theme={antdTheme}>
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  )
}
