// زرار القائمة في الموبايل: بيفتح ويقفل اللينكات
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// لما ندوس على أي لينك في القائمة، بنقفلها تاني
var links = menu.querySelectorAll("a");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    menu.classList.remove("open");
  });
}
