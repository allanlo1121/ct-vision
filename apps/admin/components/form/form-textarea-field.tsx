
"use client"

import { useId } from "react"
import {
    Controller,
    type Control,
    type FieldPathByValue,
    type FieldValues,
} from "react-hook-form"

import {
    Field,
    FieldError,
    FieldLabel,
} from "@workspace/ui/components/field"

import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from "@workspace/ui/components/input-group"

type TextValue = string | null | undefined

interface FormTextareaFieldProps<T extends FieldValues> {
    control: Control<T>
    name: FieldPathByValue<T, TextValue>

    label: string
    placeholder?: string

    rows?: number
    maxLength?: number
    showCount?: boolean

    disabled?: boolean
    required?: boolean
    readOnly?: boolean

    emptyValue?: "" | null | undefined
    className?: string
}

export function FormTextareaField<T extends FieldValues>({
    control,
    name,
    label,
    placeholder = "请输入描述（选填）",
    rows = 4,
    maxLength = 500,
    showCount = true,
    disabled,
    required,
    readOnly,
    emptyValue = "",
    className = "min-h-24 resize-none",
}: FormTextareaFieldProps<T>) {
    const id = useId()

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const value = field.value ?? ""

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={id}>
                            {label}
                        </FieldLabel>

                        <InputGroup>
                            <InputGroupTextarea
                                {...field}
                                id={id}
                                value={value}
                                onChange={(e) => {
                                    const nextValue = e.target.value

                                    field.onChange(
                                        nextValue === ""
                                            ? emptyValue
                                            : nextValue
                                    )
                                }}
                                rows={rows}
                                maxLength={maxLength}
                                className={className}
                                placeholder={placeholder}
                                disabled={disabled}
                                required={required}
                                readOnly={readOnly}
                                aria-invalid={fieldState.invalid}
                            />

                            {showCount && (
                                <InputGroupAddon align="block-end">
                                    <InputGroupText className="tabular-nums">
                                        {value.length}/{maxLength}
                                    </InputGroupText>
                                </InputGroupAddon>
                            )}
                        </InputGroup>

                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )
            }}
        />
    )
}
