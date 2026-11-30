export default {
  eleventyComputed: {
    schemaType: (data) => (data.isStaticPage ? "WebPage" : "BlogPosting"),
    pageScript: (data) => (data.isStaticPage ? "" : "/script/share.js")
  }
}
