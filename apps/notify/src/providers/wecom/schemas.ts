import { z } from "zod"

export const wecomAccessTokenResponseSchema = z.object({
  errcode: z.number().int(),
  errmsg: z.string(),
  access_token: z.string().optional(),
  expires_in: z.number().int().positive().optional(),
})




// 文本消息
export const wecomTextPayloadSchema = z.object({
  content: z.string().min(1),
})

// Markdown 消息
export const wecomMarkdownPayloadSchema = z.object({
  content: z.string().min(1),
})

// 文本卡片
export const wecomTextcardPayloadSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  url: z.url(),
  btntxt: z.string().optional(),
})

// 模板卡片跳转方式
export const wecomCardActionSchema = z.discriminatedUnion(
  "type",
  [
    z.object({
      type: z.literal(1),
      url: z.url(),
    }),
    z.object({
      type: z.literal(2),
      appid: z.string().min(1),
      pagepath: z.string().optional(),
    }),
  ]
)

// 模板卡片
// 第一版先支持盾构报警常用的文本通知型卡片
export const wecomTemplateCardPayloadSchema = z.looseObject({
  card_type: z.literal("text_notice"),

  source: z.object({
    icon_url: z.url().optional(),
    desc: z.string().optional(),
    desc_color: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
    ]).optional(),
  }).optional(),

  main_title: z.object({
    title: z.string().min(1),
    desc: z.string().optional(),
  }),

  emphasis_content: z.object({
    title: z.string(),
    desc: z.string().optional(),
  }).optional(),

  sub_title_text: z.string().optional(),

  horizontal_content_list: z.array(
    z.object({
      keyname: z.string().min(1),
      value: z.string().optional(),
    })
  ).max(6).optional(),

  card_action: wecomCardActionSchema,
})

export type WecomTextPayload =
  z.infer<typeof wecomTextPayloadSchema>

export type WecomMarkdownPayload =
  z.infer<typeof wecomMarkdownPayloadSchema>

export type WecomTextcardPayload =
  z.infer<typeof wecomTextcardPayloadSchema>

export type WecomTemplateCardPayload =
  z.infer<typeof wecomTemplateCardPayloadSchema>

export const wecomMessageTypeSchema = z.enum([
  "text",
  "markdown",
  "textcard",
  "template_card",
])

export type WecomMessageType =
  z.infer<typeof wecomMessageTypeSchema>