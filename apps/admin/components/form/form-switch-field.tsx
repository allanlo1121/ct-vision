
"use client"

import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from "react-hook-form"

import { Switch } from "@workspace/ui/components/switch"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field"

type BooleanValue = boolean | null | undefined

interface FormSwitchFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPathByValue<T, BooleanValue>

  label: string
  description?: string
  disabled?: boolean
}

export function FormSwitchField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  disabled,
}: FormSwitchFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={fieldState.invalid}
        >
          <div className="flex flex-1 flex-col gap-1">
            <FieldLabel htmlFor={field.name}>
              {label}
            </FieldLabel>

            {description && (
              <p className="text-muted-foreground text-sm">
                {description}
              </p>
            )}
          </div>

          <Switch
            id={field.name}
            name={field.name}
            ref={field.ref}
            checked={field.value ?? false}
            onCheckedChange={field.onChange}
            onBlur={field.onBlur}
            disabled={disabled}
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
