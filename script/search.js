const query = new URLSearchParams(location.search).get("q")?.trim() || ""
const status = document.getElementById("search-status")
const results = document.getElementById("search-results")

document.querySelectorAll('input[name="q"]').forEach((input) => {
  input.value = query
})

const row = (item, index) => {
  const link = document.createElement("a")
  link.href = item.url
  const title = document.createElement("span")
  title.className = "headline"
  title.textContent = item.meta?.title || item.url
  const number = document.createElement("span")
  number.className = "num"
  number.textContent = String(index + 1).padStart(2, "0")
  link.append(title, number)
  return link
}

const run = async () => {
  if (!query) {
    status.textContent = "Ketik kata kunci untuk mencari."
    return
  }
  status.textContent = "Mencari..."
  try {
    const pagefind = await import("/pagefind/pagefind.js")
    await pagefind.init()
    const search = await pagefind.search(query)
    if (!search.results.length) {
      status.textContent = `Tidak ada hasil untuk "${query}".`
      results.replaceChildren()
      return
    }
    status.textContent = `${search.results.length} hasil untuk "${query}"`
    const items = await Promise.all(search.results.map((result) => result.data()))
    results.replaceChildren(...items.map(row))
  } catch {
    status.textContent = "Pencarian belum siap. Coba lagi setelah situs selesai dibangun."
  }
}

run()
