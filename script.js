// --------- CREATE BLURRED BACKGROUND IMAGES ----------
const bgContainer = document.getElementById("bgContainer");

// change image if you want
const imgSrc = "theimage.jpg";
const imgSrc1="image1.jpg";
const imgSrc2="image2.jpg";
const imgSrc3="image3.jpg";
const imgSrc4="image4.jpg";
const imgSrc5="image5.jpg";
const imgSrc6="image6.jpg";

for (let i = 0; i < 70; i++) {
  const img = document.createElement("img");
  img.src= [imgSrc, imgSrc1, imgSrc2, imgSrc3, imgSrc4, imgSrc5, imgSrc6][Math.floor(Math.random() * 7)];
  img.className = "bg-img";

  img.style.top = Math.random() * 100 + "%";
  img.style.left = Math.random() * 100 + "%";
  img.style.animationDuration = 8 + Math.random() * 10 + "s";

  bgContainer.appendChild(img);
}

// -------- COUNTDOWN ----------
const newYear = new Date("January 1, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = newYear - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// BUTTON ACTION
document.querySelector(".enter-btn").addEventListener("click", () => {
  gsap.to(".center-box", {
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    onComplete: () => {
      window.location.href = "memories.html"; // next page later
    }
  });
});
