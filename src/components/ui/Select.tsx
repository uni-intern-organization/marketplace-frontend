import type { SelectHTMLAttributes, ForwardedRef } from 'react'
import { forwardRef } from 'react'
import { Select as AntSelect, Form } from 'antd'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string
  error?: string
  options: SelectOption[]
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void
}

export const Select = forwardRef(function Select(
  { label, error, options, className = '', value, onChange, onBlur, disabled, name, id }: SelectProps,
  _ref: ForwardedRef<HTMLSelectElement>
) {
  const placeholderOption = options.find((opt) => opt.value === '')
  const antOptions = options
    .filter((opt) => opt.value !== '')
    .map((opt) => ({ value: opt.value, label: opt.label }))

  const handleChange = (nextValue: string) => {
    onChange?.({
      target: { value: nextValue, name: name ?? '' },
      currentTarget: { value: nextValue, name: name ?? '' },
    } as React.ChangeEvent<HTMLSelectElement>)
  }

  return (
    <Form.Item
      label={label}
      validateStatus={error ? 'error' : undefined}
      help={error}
      className={`mb-0 w-full ${className}`}
      htmlFor={id}
    >
      <AntSelect
        id={id}
        value={value === '' || value === undefined ? undefined : String(value)}
        placeholder={placeholderOption?.label}
        options={antOptions}
        onChange={handleChange}
        onBlur={onBlur}
        disabled={disabled}
        allowClear={Boolean(placeholderOption)}
        className="editorial-select w-full"
      />
    </Form.Item>
  )
})
