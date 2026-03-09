const toggleButton = document.getElementById("themeToggle");
const html = document.documentElement;

// kayıtlı tema varsa yükle
let savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  html.setAttribute("data-bs-theme", savedTheme);
}

toggleButton.addEventListener("click", () => {
  let currentTheme = html.getAttribute("data-bs-theme");

  if (currentTheme === "dark") {
    html.setAttribute("data-bs-theme", "light");
    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-bs-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});
