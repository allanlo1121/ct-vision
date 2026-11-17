"use client"

import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
} from "react-hook-form"

import {
    Field,
    FieldError,
    FieldLabel,
} from "@workspace/ui/components/field"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@workspace/ui/components/select"

export interface SelectFieldOption {
    value: string | number | boolean
    label: string
    disabled?: boolean
}

interface SelectFieldProps<T extends FieldValues> {
    control: Control<T>
    name: FieldPath<T>
    label: string
    options: readonly SelectFieldOption[]

    id?: string
    placeholder?: string
    disabled?: boolean
    required?: boolean
    nullable?: boolean
    className?: string
}

export function FormSelectField<T extends FieldValues>({
    control,
    name,
    label,
    options,
    id,
    placeholder = "请选择",
    disabled,
    required,
    nullable = false,
    className,
}: SelectFieldProps<T>) {
    const fieldId = id ?? String(name)

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={fieldId}>
                        {label}
                    </FieldLabel>

                    <Select
                        name={field.name}
                        value={field.value == null ? "" : String(field.value)}
                        onValueChange={(value) => {
                            const option = options.find(
                                (item) => String(item.value) === value
                            )

                            const selectedValue = option?.value ?? value

                            field.onChange(
                                nullable && value === "" ? null : selectedValue
                            )
                        }}
                        disabled={disabled ?? field.disabled}
                        required={required}
                    >
                        <SelectTrigger
                            id={fieldId}
                            onBlur={field.onBlur}
                            aria-invalid={fieldState.invalid}
                            className={className}
                        >
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>

                        <SelectContent align="start">
                            {options.map((option) => (
                                <SelectItem
                                    key={String(option.value)}
                                    value={String(option.value)}
                                    disabled={option.disabled}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    )
}