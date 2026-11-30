import { DateTime } from "luxon"
import pluginRss from "@11ty/eleventy-plugin-rss"
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img"
import { execSync } from "node:child_process"
import { copyFileSync, mkdirSync, readdirSync } from "node:fs"

const OUT = "_site"
const PAGE_SIZE = 12

const FONTS = [
  { id: "newsreader", file: "newsreader.woff2", patterns: [/^newsreader-latin-opsz-normal\.woff2$/, /^newsreader-latin-wght-normal\.woff2$/] },
  { id: "newsreader", file: "newsreader-italic.woff2", patterns: [/^newsreader-latin-opsz-italic\.woff2$/, /^newsreader-latin-wght-italic\.woff2$/] },
  { id: "jetbrains-mono", file: "jetbrains-mono.woff2", patterns: [/^jetbrains-mono-latin-wght-normal\.woff2$/] }
]

const slug = (value) => {
  if (!value) return ""
  return value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/^fzh:\s*/i, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "")
}

const published = (api) =>
  api
    .getFilteredByGlob("posts/**/*.md")
    .filter((item) => !item.data.isStaticPage && !item.data.noindex)
    .reverse()

const tagsOf = (data) => [].concat(data.tags || []).filter((tag) => tag && tag !== "posts")
const categoryOf = (data) => (data.category ? [data.category] : [])

const tally = (items, pick) => {
  const counts = new Map()
  items.forEach((item) => pick(item.data).forEach((key) => counts.set(key, (counts.get(key) || 0) + 1)))
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

const paginate = (items, pick, prefix) => {
  const groups = new Map()
  items.forEach((item) =>
    pick(item.data).forEach((key) => {
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(item)
    })
  )
  const pages = []
  groups.forEach((posts, key) => {
    const base = `${prefix}${slug(key)}/`
    const href = (index) => (index === 0 ? base : `${base}${index + 1}/`)
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE))
    for (let index = 0; index < totalPages; index++) {
      pages.push({
        key,
        pageIndex: index,
        totalPages,
        thin: posts.length < 3,
        href: href(index),
        prev: index > 0 ? href(index - 1) : "",
        next: index < totalPages - 1 ? href(index + 1) : "",
        posts: posts.slice(index * PAGE_SIZE, (index + 1) * PAGE_SIZE)
      })
    }
  })
  return pages
}

const copyFonts = () => {
  mkdirSync(`${OUT}/fonts`, { recursive: true })
  FONTS.forEach(({ id, file, patterns }) => {
    const source = `node_modules/@fontsource-variable/${id}/files`
    let names = []
    try {
      names = readdirSync(source)
    } catch {}
    const match = patterns.map((pattern) => names.find((name) => pattern.test(name))).find(Boolean)
    if (match) copyFileSync(`${source}/${match}`, `${OUT}/fonts/${file}`)
    else console.warn(`Font ${file} tidak ditemukan di ${source}`)
  })
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss)

  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp"],
    widths: [640, 1024, 1500],
    failOnError: false,
    htmlOptions: {
      imgAttributes: {
        loading: "lazy",
        decoding: "async",
        sizes: "(min-width: 47em) 704px, calc(100vw - 3rem)"
      }
    }
  })

  eleventyConfig.addGlobalData("lang", "id")

  eleventyConfig.addFilter("slug", slug)

  eleventyConfig.addFilter("date", (value, format = "dd LLLL yyyy") =>
    DateTime.fromJSDate(value, { zone: "utc" }).setLocale("id").toFormat(format)
  )

  eleventyConfig.addFilter("absUrl", (url, base) => {
    if (!url) return ""
    return /^https?:\/\//.test(url) ? url : `${base}${url}`
  })

  eleventyConfig.addFilter("subarray", (items, start, end) => (items || []).slice(start, end))

  eleventyConfig.addFilter("relatedPosts", (items, url, category, limit = 5) =>
    items.filter((item) => item.data.category === category && item.url !== url).slice(0, limit)
  )

  eleventyConfig.addFilter("injectAd", (html, after, unit) => {
    const source = String(html)
    const markup = String(unit || "")
    const total = (source.match(/<\/p>/g) || []).length
    if (!markup || total < after + 2) return source
    let count = 0
    return source.replace(/<\/p>/g, (match) => (++count === after ? match + markup : match))
  })

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`)

  eleventyConfig.amendLibrary("md", (md) => {
    md.renderer.rules.table_open = () => '<div class="table-wrapper" role="region" aria-label="Tabel" tabindex="0"><table>'
    md.renderer.rules.table_close = () => "</table></div>"
  })

  eleventyConfig.addCollection("idPosts", (api) => published(api))
  eleventyConfig.addCollection("tagList", (api) => tally(published(api), tagsOf))
  eleventyConfig.addCollection("categoryList", (api) => tally(published(api), categoryOf))
  eleventyConfig.addCollection("tagPages", (api) => paginate(published(api), tagsOf, "/tag/"))
  eleventyConfig.addCollection("categoryPages", (api) => paginate(published(api), categoryOf, "/kategori/"))

  eleventyConfig.addPassthroughCopy("images")
  eleventyConfig.addPassthroughCopy("css")
  eleventyConfig.addPassthroughCopy("script")
  eleventyConfig.addPassthroughCopy("favicon.svg")
  eleventyConfig.addPassthroughCopy("_headers")

  eleventyConfig.addTransform("htmlmin", async (content, outputPath) => {
    if (process.env.ELEVENTY_RUN_MODE !== "build") return content
    if (typeof outputPath !== "string" || !outputPath.endsWith(".html")) return content
    try {
      const { minify } = await import("html-minifier-terser")
      return await minify(content, { collapseWhitespace: true, removeComments: true, useShortDoctype: true })
    } catch (error) {
      console.warn("htmlmin dilewati:", error.message)
      return content
    }
  })

  eleventyConfig.on("eleventy.after", ({ runMode }) => {
    copyFonts()
    if (runMode !== "build") return
    try {
      execSync(`npx pagefind --site ${OUT} --force-language id`, { stdio: "inherit" })
    } catch (error) {
      console.warn("Pagefind gagal, indeks pencarian tidak diperbarui:", error.message)
    }
  })

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: OUT
    },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk"
  }
}
