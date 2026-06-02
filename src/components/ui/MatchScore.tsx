import { Progress, Space, Typography } from 'antd'

interface MatchScoreProps {
  score: number
  max?: number
  showLabel?: boolean
}

export function MatchScore({ score, max = 40, showLabel = true }: MatchScoreProps) {
  const percent = Math.min(100, Math.round((score / max) * 100))
  const strokeColor = percent >= 80 ? '#52c41a' : percent >= 50 ? '#faad14' : '#8c8c8c'

  return (
    <Space align="center" size="small">
      <Progress
        type="circle"
        percent={percent}
        size={48}
        strokeColor={strokeColor}
        format={(p) => <Typography.Text strong style={{ fontSize: 12 }}>{p}%</Typography.Text>}
      />
      {showLabel && (
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          совпадение
        </Typography.Text>
      )}
    </Space>
  )
}
