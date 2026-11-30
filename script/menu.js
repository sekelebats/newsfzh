const menu = document.getElementById("mobile-menu")
const opener = document.querySelector("[data-menu-open]")
const closer = document.querySelector("[data-menu-close]")

if (menu && opener && closer && typeof menu.showModal === "function") {
  opener.addEventListener("click", () => {
    menu.showModal()
    opener.setAttribute("aria-expanded", "true")
  })
  closer.addEventListener("click", () => menu.close())
  menu.addEventListener("close", () => {
    opener.setAttribute("aria-expanded", "false")
    opener.focus()
  })
  matchMedia("(min-width: 53.75em)").addEventListener("change", (event) => {
    if (event.matches && menu.open) menu.close()
  })
}
