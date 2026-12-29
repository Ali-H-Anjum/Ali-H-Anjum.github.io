// The star switches between light and dark
const root = document.documentElement;
if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark";

document.addEventListener("DOMContentLoaded", () => {
  const star = document.querySelector(".star");
  if (!star) return;
  star.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
});
