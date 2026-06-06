import { Alert } from 'antd'
import { InfoCircleOutlined } from '@ant-design/icons'
import type { BannerPlacement } from '../../api/banners'
import { useLocale } from '../../contexts/LocaleContext'
import { formatAllowedSizesLabel } from '../../utils/bannerImage'

interface BannerSizeRequirementsProps {
  placement: Pick<BannerPlacement, 'code' | 'width' | 'height' | 'name' | 'description'>
  className?: string
}

export function BannerSizeRequirements({ placement, className = '' }: BannerSizeRequirementsProps) {
  const { t } = useLocale()
  const sizesLabel = formatAllowedSizesLabel(placement)

  return (
    <Alert
      type="info"
      showIcon
      icon={<InfoCircleOutlined />}
      className={className}
      title={t('banners.imageRequirementsTitle')}
      description={
        <ul className="mb-0 mt-1 list-disc space-y-1 pl-4 text-sm">
          <li>
            <strong>{t('banners.requiredSize')}:</strong> {sizesLabel}
          </li>
          <li>{t('banners.imageFormatsHint')}</li>
          <li>{t('banners.imageToleranceHint')}</li>
          {placement.description ? <li>{placement.description}</li> : null}
        </ul>
      }
    />
  )
}
