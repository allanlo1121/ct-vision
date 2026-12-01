import type { JSONType, JSONObject } from "@workspace/shared"

export function renderNotificationTemplate(
  template: JSONObject,
  variables: JSONObject
): JSONObject {
  return Object.fromEntries(
    Object.entries(template).map(([key, value]) => [
      key,
      renderValue(value, variables),
    ])
  )
}

function renderValue(value: JSONType, variables: JSONObject): JSONType {
  if (typeof value === "string") {
    return value.replace(
      /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g,
      (_, key: string) => {
        const v = variables[key]
        return v === null || v === undefined ? "" : String(v)
      }
    )
  }

  if (Array.isArray(value)) {
    return value.map((item) => renderValue(item, variables))
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [
        key,
        renderValue(val, variables),
      ])
    )
  }

  return value
}