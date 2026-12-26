const btn = document.getElementById("themeBtn");
btn.addEventListener("click", function() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Mode Clair";
  } else {
    btn.textContent = "🌙 Mode Sombre";
  }
});