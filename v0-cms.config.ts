import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    homepage: defineCollection({
      label: "Homepage",
      titleField: "title",
      schema: z.object({
        title: fields.text(),
        eyebrow: fields.text(),
        headline: fields.text(),
        intro: fields.textarea(),
        location: fields.text(),
        aside: fields.textarea(),
        note: fields.textarea(),
      }),
    }),
    projects: defineCollection({
      label: "Projects & places",
      titleField: "title",
      sortBy: "order",
      sortOrder: "asc",
      schema: z.object({
        title: fields.text(),
        kind: fields.text(),
        description: fields.textarea(),
        url: fields.url(),
        order: z.number(),
      }),
    }),
  },
})
