"use strict";

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.innerHTML = "<strong>BILKA!</strong>"
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {

//     if (this.textContent == "Hvem ka"){
//         this.innerHTML = "<strong>BILKA!</strong>";
//     }
//     else {
//         this.innerHTML = "Hvem ka";
//      }
// });

const getWordElem = document.getElementById("word");
const getWordElem2 = document.getElementById("word2");

getWordElem.addEventListener("click", function () {
  if (this.textContent == "Maybe she's born with it") {
    this.innerHTML = "<strong>Maybe it's Maybeline</strong>";
  } else {
    this.innerHTML = "Maybe she's born with it";
  }
});

getWordElem2.addEventListener("click", function () {
  if (this.textContent == "Hvem ka") {
    this.innerHTML = "<strong>Bilka</strong>";
  } else {
    this.innerHTML = "Hvem ka";
  }
});
