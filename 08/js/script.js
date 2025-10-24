"use strict";

// const getWordElem = document.getElementById("word");

//getWordElem.addEventListener("click", function () {
// this.classList.add("bounce");
//setTimeout(() => this.classList.remove("bounce"), 600);
//});

const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function () {
  this.classList.add("shake");
  setTimeout(() => this.classList.remove("shake"), 400);
});

const getWordElem2 = document.getElementById("letter");

getWordElem2.addEventListener("click", function () {
  this.classList.add("spin");
  setTimeout(() => this.classList.remove("spin"), 600);
});

// const getWordElem = document.getElementById("word");

//getWordElem.addEventListener("click", function () {
//this.classList.add("spin");
//setTimeout(() => this.classList.remove("spin"), 600);
//});

// const getWordElem = document.getElementById("word");

//getWordElem.addEventListener("click", function () {
//  this.classList.add("fade");
//  setTimeout(() => this.classList.remove("fade"), 1000);
//});
