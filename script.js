const body = document.body;
const nav = document.querySelector("nav");
const btn = document.getElementById("modo-btn");

btn.addEventListener("click", () => {
  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    nav.classList.remove("bg-danger");
    nav.classList.add("bg-dark");
    btn.textContent = "Modo Claro";
    btn.classList.replace("btn-dark", "btn-light");
  } else {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    nav.classList.remove("bg-dark");
    nav.classList.add("bg-danger");
    btn.textContent = "Modo Oscuro";
    btn.classList.replace("btn-light", "btn-dark");
  }
});