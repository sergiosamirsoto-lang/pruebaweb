const weddingDate = new Date("Oct 15, 2026 16:00:00").getTime();

const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours < 10 ? '0'+hours : hours;
  document.getElementById("mins").innerHTML = minutes < 10 ? '0'+minutes : minutes;
  document.getElementById("secs").innerHTML = seconds < 10 ? '0'+seconds : seconds;

  if (distance < 0) {
    clearInterval(x);
    document.querySelector(".countdown").innerHTML = "¡Hoy es el gran día!";
  }
}, 1000);
