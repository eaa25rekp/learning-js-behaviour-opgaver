"use strict";

const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");

getZoomBtn.addEventListener("click", function () {
  if (this.textContent == "Zoom ind") {
    getWordElem.style.fontSize = "10rem";
    this.textContent = "Zoom ud";
    getWordElem.style.color = "Pink";
    getWordElem.style.fontWeight = "bold";
  } else {
    getWordElem.style.fontSize = "2rem";
    this.textContent = "Zoom ind";
    getWordElem.style.color = "darkcyan";
    getWordElem.style.fontWeight = "normal";
  }
});
