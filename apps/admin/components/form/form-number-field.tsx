"use client"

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

type NumberValue = number | null | undefined

interface FormNumberFieldProps<T extends FieldValues> {
    control: Control<T>
    name: FieldPathByValue<T, NumberValue>

    label: string
    placeholder?: string

    min?: number
    max?: number
    step?: number

    disabled?: boolean
    required?: boolean

    // 空值如何处理
    emptyValue?: null | undefined
}

export function FormNumberField<T extends FieldValues>({
    control,
    name,
    label,
    placeholder = "请输入",
    min,
    max,
    step = 0.001,
    disabled,
    required,
    emptyValue = null,
}: FormNumberFieldProps<T>) {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                        {label}
                    </FieldLabel>

                    <Input
                        {...field}
                        id={field.name}
                        type="number"
                        min={min}
                        max={max}
                        step={step}
                        disabled={disabled}
                        required={required}
                        placeholder={placeholder}
                        value={field.value ?? ""}
                        onChange={(e) => {
                            const value = e.target.value

                            field.onChange(
                                value === "" ? emptyValue : Number(value)
                            )
                        }}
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