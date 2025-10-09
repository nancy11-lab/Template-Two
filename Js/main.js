let toggleBtn = document.querySelector("nav .toggle-menu");
let ulContainer = document.querySelector("nav ul");
let myLinks = document.querySelectorAll("nav ul li a");
// myMenu.onclick = function(){
//     myLu.style.cssText = `
//     display: flex;
//     flex-direction: column;
//     position: absolute;
//     top:100%;
//     left: 0px;
//     width: 100%;
//     background-color: rgb(0 0 0 / 50%);
//     `
// }
// myMenu.onclick = function(){
//    myLu.className= "showUl";
//     myLu.classList.add("showUl");
// }
toggleBtn.onclick = function (e) {
  e.stopPropagation();
  ulContainer.classList.toggle("showUl");
};

document.addEventListener("click", (e) => {
  if (e.target !== toggleBtn && e.target !== ulContainer) {
    if (ulContainer.classList.contains("showUl")) {
      ulContainer.classList.toggle("showUl");
    }
  }
});

myLinks.forEach((link) => {
  link.onclick = function (e) {
    e.preventDefault();

    document.getElementById(`${e.target.dataset.section}`).scrollIntoView({
      behavior: "smooth",
    });
  };
});

/*-------------- Create Image Slider-------------------------- -----*/
const baseUrl = window.location.hostname.includes("github.io") ? "/Template-Two/" : "./"

let landing = document.querySelector(".landing");
console.log(landing);
let arrayOfImages = [
  `${baseUrl}images/landing.jpg`,
  `${baseUrl}images/subscribe.jpg`,
  `${baseUrl}images/stats.png`,
];

let currentSlide = 1;

let slideCount = arrayOfImages.length; //3

let prevBtn = document.querySelector(".landing #prev");
let nextBtn = document.querySelector(".landing #next");

let bullets = document.querySelectorAll(".landing .bullets li");

prevBtn.addEventListener("click", previousImg);
nextBtn.addEventListener("click", nextImg);

theChecker();

bullets.forEach((li) => {
  li.onclick = function () {
    currentSlide = parseInt(this.dataset.index);
    theChecker();
  };
});

function previousImg() {
  console.log("prev");
  if (prevBtn.classList.contains("disabled")) {
    return false;
  } else {
    currentSlide--;
    theChecker();
  }
}

function nextImg() {
  console.log("next");

  if (nextBtn.classList.contains("disabled")) {
    return false;
  } else {
    currentSlide++;
    theChecker();
  }
}

function theChecker() {
  landing.style.backgroundImage = `url(${arrayOfImages[currentSlide - 1]})`;

  bullets.forEach((li) => {
    li.classList.remove("active");
  });

  bullets[currentSlide - 1].classList.add("active");

  if (currentSlide == 1) {
    prevBtn.classList.add("disabled");
  } else {
    prevBtn.classList.remove("disabled");
  }

  if (currentSlide == slideCount) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.classList.remove("disabled");
  }
}

/*---------------------------------------*/
/*------------------ Display scroll-to-top ----------------------------*/
window.scrollBy(500, 200);
let btnScroll = document.querySelector(".scroll-to-top");
window.onscroll = function () {
  if (window.scrollY >= 1500) {
    // console.log(window.scrollY);
    btnScroll.style.display = "block";
  } else {
    btnScroll.style.display = "none";
  }
};
btnScroll.onclick = function () {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
};

/*--------------------------------------------------------------------- */
// Our Skills
let ourSkills = document.querySelector(".skills");
let myprogress = document.querySelectorAll(".skills .prog span");
console.log(myprogress);

window.addEventListener("scroll", (e) => {
  //console.log(ourSkills.offsetTop);

  if (window.scrollY >= ourSkills.offsetTop) {
    //console.log('reached');
    myprogress.forEach((span) => {
      span.style.width = `${span.dataset.progress}`;
      span.classList.add("show-progress");
    });
  }
});
/************************************************** */
// Start Stats
let stats = document.querySelector(".stats");
let allStatsNumber = document.querySelectorAll(".stats .number");
//console.log(allStatsNumber)
let started = false;

window.addEventListener("scroll", (e) => {
  if (window.scrollY >= stats.offsetTop + 20) {
    // trigger countDownFromToTarget one time
    if (!started) {
      allStatsNumber.forEach((el) => {
        countDownFromToTarget(el);
      });
    }
    started = true;

    // trigger fun more times every reached to (stats.offsetTop + 20)
    // allStatsNumber.forEach((el) => {
    //   countDownFromToTarget(el);
    // });

  }
});

function countDownFromToTarget(numEle) {
  let count = 0;

  let goal = parseFloat(numEle.dataset.stats);

  let countInterval = setInterval(() => {
    if (count < goal) {
      count++;
      numEle.innerHTML = count;
    } else {
      clearInterval(countInterval);
    }
  }, 2000 / goal);
}
