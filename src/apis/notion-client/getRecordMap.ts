import { createNotionAPI, logNotionError } from "./notionApi"

export const getRecordMap = async (pageId: string) => {
  const api = createNotionAPI()
  try {
    return await api.getPage(pageId)
  } catch (error) {
    logNotionError("getRecordMap " + pageId, error)
    throw error
  }
}
