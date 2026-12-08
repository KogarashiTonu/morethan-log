import { Client } from "@notionhq/client"

// Notionの公式APIを使う（Vercelの環境変数 NOTION_TOKEN が必要）
export const createNotionClient = () => {
  if (!process.env.NOTION_TOKEN) {
    console.error("TONU_ERROR NOTION_TOKEN が設定されていません")
  }
  return new Client({ auth: process.env.NOTION_TOKEN })
}

// ビルドログで探しやすいように、Notionのエラーを1行で出す
export const logNotionError = (where: string, error: any) => {
  console.error(
    `TONU_ERROR [${where}] status=${error?.status} code=${error?.code} message=${error?.message}`
  )
}
