const button = document.getElementById("share-btn")

if (button && (navigator.share || navigator.clipboard)) {
  button.hidden = false
  button.addEventListener("click", async () => {
    const data = { title: document.title, url: button.dataset.url }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {}
      return
    }
    try {
      await navigator.clipboard.writeText(data.url)
      const label = button.textContent
      button.textContent = "Tautan disalin"
      setTimeout(() => {
        button.textContent = label
      }, 2000)
    } catch {}
  })
}
