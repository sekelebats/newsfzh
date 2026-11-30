const units = document.querySelectorAll("ins.adsbygoogle")

if (units.length) {
  const client = units[0].dataset.adClient
  const queue = (window.adsbygoogle = window.adsbygoogle || [])
  units.forEach(() => queue.push({}))
  const events = ["pointerdown", "keydown", "scroll", "touchstart"]
  let started = false
  const start = () => {
    if (started) return
    started = true
    events.forEach((name) => removeEventListener(name, start))
    const script = document.createElement("script")
    script.async = true
    script.crossOrigin = "anonymous"
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
    document.head.append(script)
  }
  events.forEach((name) => addEventListener(name, start, { once: true, passive: true }))
  addEventListener("load", () => setTimeout(start, 6000), { once: true })
}
