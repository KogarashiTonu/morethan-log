declare module "notion-compat" {
  import { ExtendedRecordMap } from "notion-types"
  export class NotionCompatAPI {
    constructor(client: any)
    getPage(pageId: string): Promise<ExtendedRecordMap>
  }
}
