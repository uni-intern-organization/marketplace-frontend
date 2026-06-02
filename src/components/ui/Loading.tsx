import { Flex, Spin } from 'antd'

export function LoadingSpinner({ className = '' }: { className?: string }) {
  return <Spin className={className} />
}

export function PageLoading() {
  return (
    <Flex align="center" justify="center" style={{ minHeight: '40vh' }}>
      <Spin size="large" />
    </Flex>
  )
}
