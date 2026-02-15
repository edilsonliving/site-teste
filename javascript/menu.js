let btnMenu = document.querySelector("#btn-menu");
let menu = document.querySelector("#menu-mobile");
let btnFecharMenu = document.querySelector("#fechar-menu");

btnMenu.addEventListener("click", () => {
  menu.classList.add("abrir-menu");
});

btnFecharMenu.addEventListener("click", () => {
  menu.classList.remove("abrir-menu");
});

const btnTopo = document.getElementById("btnTopo");

btnTopo.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
