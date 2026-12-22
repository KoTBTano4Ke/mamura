const portrait = document.querySelector(".portrait");
const wrap = document.querySelector(".portrait-wrap");

if (portrait && wrap && window.matchMedia("(pointer: fine)").matches) {
  wrap.addEventListener("mousemove", (event) => {
    const rect = wrap.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    portrait.style.transform = `translate(${x * 8}px, ${y * 8}px) rotate(${x * 2}deg)`;
  });

  wrap.addEventListener("mouseleave", () => {
    portrait.style.transform = "";
  });
}
