import type { InputHTMLAttributes, ForwardedRef } from 'react'
import { forwardRef } from 'react'
import { Input as AntInput, Form } from 'antd'
import type { InputRef } from 'antd/es/input'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
}

export const Input = forwardRef(function Input(
  { label, error, className = '', id, ...props }: InputProps,
  ref: ForwardedRef<InputRef>
) {
  const inputId = id ?? (label ? label.replace(/\s+/g, '-').toLowerCase() : undefined)

  return (
    <Form.Item
      label={label}
      validateStatus={error ? 'error' : undefined}
      help={error}
      className={`mb-0 w-full ${className}`}
      htmlFor={inputId}
    >
      <AntInput className="editorial-input" ref={ref} id={inputId} status={error ? 'error' : undefined} aria-invalid={Boolean(error)} {...props} />
    </Form.Item>
  )
})

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const TextArea = forwardRef(function TextArea(
  { label, error, className = '', id, ...props }: TextAreaProps,
  ref: ForwardedRef<HTMLTextAreaElement>
) {
  const inputId = id ?? (label ? label.replace(/\s+/g, '-').toLowerCase() : undefined)

  return (
    <Form.Item
      label={label}
      validateStatus={error ? 'error' : undefined}
      help={error}
      className={`mb-0 w-full ${className}`}
      htmlFor={inputId}
    >
      <AntInput.TextArea
        id={inputId}
        status={error ? 'error' : undefined}
        aria-invalid={Boolean(error)}
        {...props}
        className="editorial-input"
        ref={ref as never}
      />
    </Form.Item>
  )
})
