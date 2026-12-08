import { CONFIG } from "site.config"
import { TPosts } from "src/types"
import { createNotionClient, logNotionError } from "./notionApi"

const plainText = (richText: any[] = []) =>
  richText.map((t) => t?.plain_text || "").join("")

// 記事データベース（名前／日付／注目記事）を、ブログの記事の形に変換する
const toPost = (page: any) => {
  const props = page.properties || {}
  let title = ""
  let date: any = undefined
  const tags: string[] = []
  for (const [name, prop] of Object.entries<any>(props)) {
    if (prop.type === "title") title = plainText(prop.title)
    if (prop.type === "date" && !date && prop.date?.start) {
      date = { start_date: prop.date.start }
    }
    if (prop.type === "multi_select") {
      tags.push(...prop.multi_select.map((s: any) => s.name))
    }
    if (name === "注目記事" && prop.type === "checkbox" && prop.checkbox) {
      ;(page as any)._pinned = true
    }
  }
  return {
    id: page.id,
    slug: page.id.replace(/-/g, ""),
    title,
    date: date || { start_date: page.created_time?.slice(0, 10) },
    type: ["Post"],
    status: ["Public"],
    tags,
    createdTime: new Date(page.created_time).toString(),
    fullWidth: false,
    pinned: Boolean((page as any)._pinned),
  }
}

// 同じビルド中は1分間、取得結果を使い回す（Notion APIの呼び出し回数を減らす）
let cache: { at: number; posts: TPosts } | null = null

export const getPosts = async () => {
  if (cache && Date.now() - cache.at < 60 * 1000) return cache.posts
  const posts = await fetchPosts()
  if (posts.length) cache = { at: Date.now(), posts }
  return posts
}

const fetchPosts = async () => {
  const notion = createNotionClient()
  const databaseId = CONFIG.notionConfig.pageId as string
  const pages: any[] = []
  try {
    let cursor: string | undefined = undefined
    do {
      const res: any = await notion.databases.query({
        database_id: databaseId,
        start_cursor: cursor,
        page_size: 100,
      })
      pages.push(...res.results)
      cursor = res.has_more ? res.next_cursor : undefined
    } while (cursor)
  } catch (error) {
    logNotionError("getPosts", error)
    return [] as TPosts
  }

  const data: any[] = pages.filter((p) => !p.archived).map(toPost)

  // 日付の新しい順に並べる
  data.sort((a, b) => {
    const dateA: any = new Date(a?.date?.start_date || a.createdTime)
    const dateB: any = new Date(b?.date?.start_date || b.createdTime)
    return dateB - dateA
  })

  return data as TPosts
}
