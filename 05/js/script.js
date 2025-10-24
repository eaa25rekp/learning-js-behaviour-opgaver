"use strict";

const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");

changeImgBtn.addEventListener("click", function () {
  if (this.textContent == "After") {
    getImage.src = "img/before.jpg";
    this.textContent = "Before";
  } else {
    getImage.src = "img/after.jpg";
    this.textContent = "After";
  }
});
