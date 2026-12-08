import { NotionCompatAPI } from "notion-compat"
import { createNotionClient, logNotionError } from "./notionApi"

export const getRecordMap = async (pageId: string) => {
  const api = new NotionCompatAPI(createNotionClient() as any)
  try {
    return await api.getPage(pageId)
  } catch (error) {
    logNotionError("getRecordMap " + pageId, error)
    throw error
  }
}
