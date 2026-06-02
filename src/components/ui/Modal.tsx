import { Modal as AntModal } from 'antd'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <AntModal open={isOpen} onCancel={onClose} title={title} footer={null} destroyOnHidden>
      {children}
    </AntModal>
  )
}
