const slides =
document.querySelectorAll(".slide");

const buttons =
document.querySelectorAll(".next-btn");

let currentSlide = 0;

/* NEXT SLIDE */

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    slides[currentSlide]
    .classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
      currentSlide = 0;
    }

    slides[currentSlide]
    .classList.add("active");

    showLovePopup();

  });

});

/* PASSWORD */

function checkPassword(){

  const input =
  document.getElementById(
    "passwordInput"
  ).value;

  // GANTI PASSWORD DI SINI
  const password = "24052025";

  if(input === password){

    document.getElementById(
      "passwordScreen"
    ).style.display = "none";

  }else{

    alert("tanggalnya salah 😭");

  }

}

/* LOVE POPUP */

function showLovePopup(){

  const popup =
  document.getElementById(
    "lovePopup"
  );

  popup.classList.add("show");

  setTimeout(() => {

    popup.classList.remove("show");

  },2000);

}

/* TIMER */

// GANTI TANGGAL JADIAN
const startDate =
new Date("2025-05-24T00:00:00");

function updateTimer(){

  const now = new Date();

  const diff = now - startDate;

  const days =
  Math.floor(
    diff / (1000*60*60*24)
  );

  const hours =
  Math.floor(
    diff / (1000*60*60)
  );

  const minutes =
  Math.floor(
    diff / (1000*60)
  );

  document.getElementById(
    "timer"
  ).innerHTML = `

    ${days} hari 💚 <br>
    ${hours} jam 💚 <br>
    ${minutes} menit

  `;

}

setInterval(updateTimer,1000);

updateTimer();