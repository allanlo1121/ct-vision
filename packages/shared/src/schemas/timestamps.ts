import { z } from "zod"

export const timestampSchema = z.iso.datetime({
  offset: true,
})

export const dateSchema = z.iso.date()

// 出生日期
export const birthDateSchema = z.iso.date().nullable().meta({
  title: "出生日期",
})



// 毫秒时长，允许 0
export const durationMsSchema = z.number().int().nonnegative()

// 毫秒间隔，必须大于 0
export const intervalMsSchema = z.number().int().positive()