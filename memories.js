gsap.registerPlugin(ScrollTrigger);

// reveal cards
document.querySelectorAll(".card").forEach((card) => {
  gsap.to(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
    },
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1,
    ease: "power3.out"
  });
});

// glowing thread pulse
gsap.to(".thread", {
  filter: "drop-shadow(0 0 25px rgba(255,105,180,0.9))",
  repeat: -1,
  yoyo: true,
  duration: 2.5
});
