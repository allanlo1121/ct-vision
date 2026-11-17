
"use client"

import { useId } from "react"
import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from "react-hook-form"

import { Input } from "@workspace/ui/components/input"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field"

type TextValue = string | null | undefined

interface FormTextFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPathByValue<T, TextValue>

  label: string
  placeholder?: string

  maxLength?: number
  disabled?: boolean
  required?: boolean
  readOnly?: boolean
  autoComplete?: string

  // 空输入时写入表单的值
  emptyValue?: "" | null | undefined
}

export function FormTextField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "请输入",
  maxLength,
  disabled,
  required,
  readOnly,
  autoComplete = "off",
  emptyValue = "",
}: FormTextFieldProps<T>) {
  const id = useId()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>
            {label}
          </FieldLabel>

          <Input
            {...field}
            id={id}
            type="text"
            value={field.value ?? ""}
            onChange={(e) => {
              const value = e.target.value

              field.onChange(
                value === "" ? emptyValue : value
              )
            }}
            placeholder={placeholder}
            maxLength={maxLength}
            disabled={disabled}
            required={required}
            readOnly={readOnly}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
          />

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  )
}
