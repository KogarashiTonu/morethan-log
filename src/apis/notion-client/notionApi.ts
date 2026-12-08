import { NotionAPI } from "notion-client"

// Notion側の仕様変更（2025年〜）に合わせて、ブロック取得の形式を新しくしたもの
class PatchedNotionAPI extends NotionAPI {
  async getBlocks(blockIds: string[], gotOptions?: any): Promise<any> {
    const res: any = await (this as any).fetch({
      endpoint: "syncRecordValues",
      body: {
        requests: blockIds.map((id) => ({
          pointer: { table: "block", id },
          version: -1,
        })),
      },
      gotOptions,
    })
    // { value: { value: block, role } } の形を { value: block, role } にそろえる
    const blocks = res?.recordMap?.block || {}
    for (const id of Object.keys(blocks)) {
      const entry = blocks[id]
      if (entry?.value?.value) {
        blocks[id] = { ...entry, role: entry.value.role, value: entry.value.value }
      }
    }
    return { ...res, recordMap: { ...res?.recordMap, block: blocks } }
  }
}

export const createNotionAPI = () => new PatchedNotionAPI()

// ビルドログで探しやすいように、Notionのエラーを1行で出す
export const logNotionError = (where: string, error: any) => {
  const status = error?.response?.statusCode
  const url = error?.options?.url?.toString?.() || error?.response?.url
  const body = String(error?.response?.body || "").slice(0, 300)
  console.error(
    `TONU_ERROR [${where}] status=${status} url=${url} message=${error?.message} body=${body}`
  )
}
