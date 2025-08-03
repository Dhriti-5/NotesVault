const toggleBtn = document.getElementById("theme-toggle");
const prefersDark = localStorage.getItem("theme") === "dark";

if (prefersDark) {
  document.body.classList.add("dark-mode");
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
