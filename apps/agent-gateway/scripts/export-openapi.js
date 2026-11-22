import "dotenv/config"
import { mkdir, writeFile } from "node:fs/promises"
import { buildApp } from "../src/app.js"
import { join } from "node:path"

async function main() {
  const app = await buildApp()

  try {
    await app.ready()

    // 1. 获取全部 OpenAPI
    const openapi = app.swagger()

    // 2. 根据路径前缀拆分
    const configs = [
      {
        name: "tbm-query",
        prefix: "/api/agent/tbm/",
        title: "TBM 数据查询",
      },
      {
        name: "broadcast",
        prefix: "/api/agent/broadcast/",
        title: "TBM 智能播报",
      },
    ]

    // 3. 分别导出
    for (const config of configs) {
      const paths = Object.fromEntries(
        Object.entries(openapi.paths ?? {}).filter(([path]) =>
          path.startsWith(config.prefix)
        )
      )

      if (Object.keys(paths).length === 0) {
        throw new Error(`No OpenAPI paths found for ${config.prefix}`)
      }

      const document = {
        ...openapi,

        info: {
          ...openapi.info,
          title: config.title,
        },

        paths,
      }

      const outputDir = "generated"

      // 确保目录存在
      await mkdir(outputDir, { recursive: true })

      const filename = join(outputDir, `openapi-${config.name}.json`)

      await writeFile(filename, JSON.stringify(document, null, 2), "utf8")

      console.log(`OpenAPI exported: ${filename}`)
    }
  } finally {
    await app.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
