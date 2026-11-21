"use client"

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"

interface DateTimeFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label: string
  id?: string
  type?: "date" | "datetime-local"
  nullable?: boolean
  disabled?: boolean
  required?: boolean
  min?: string
  max?: string
  step?: number
}

export function FormDateTimeField<T extends FieldValues>({
  control,
  name,
  label,
  id,
  type = "date",
  nullable = false,
  disabled,
  required,
  min,
  max,
  step,
}: DateTimeFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const fieldId = id ?? String(name)

        return (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={fieldId}>
              {label}
            </FieldLabel>

            <Input
              ref={field.ref}
              id={fieldId}
              name={field.name}
              type={type}
              value={field.value ?? ""}
              onChange={(e) => {
                const value = e.currentTarget.value
                field.onChange(nullable ? value || null : value)
              }}
              onBlur={field.onBlur}
              disabled={disabled ?? field.disabled}
              required={required}
              min={min}
              max={max}
              step={step}
              aria-invalid={fieldState.invalid}
            />

            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
          </Field>
        )
      }}
    />
  )
}