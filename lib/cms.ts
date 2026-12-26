import { createCms, type CmsEntry, type EntryData } from "v0-cms"
import config from "@/v0-cms.config"

export const cms = createCms({ config })

export type HomepageCopy = EntryData<typeof config, "homepage">
export type ProjectEntry = CmsEntry<EntryData<typeof config, "projects">>
