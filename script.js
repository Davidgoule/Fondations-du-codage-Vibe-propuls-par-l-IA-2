// Interactions de la page d'atterrissage
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("projectsBtn");

  if (btn) {
    btn.addEventListener("click", (e) => {
      const target = document.querySelector("#projets");
      if (!target) {
        e.preventDefault();
        console.log("Section projets à venir — Goulé David");
      }
    });
  }

  // Effet parallax léger sur les orbes au mouvement de la souris
  const orbs = document.querySelectorAll(".orb");
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    orbs.forEach((orb, i) => {
      const factor = i === 0 ? 1 : -1;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
});

function changeFont(type) {
  if (type === 'OpenDyslexic') {
    document.body.classList.add('font-dys');
  } else {
    document.body.classList.remove('font-dys');
  }
}

function changeSpacing(level) {
  if (level === 'wide') {
    document.body.classList.add('space-wide');
  } else {
    document.body.classList.remove('space-wide');
  }
}

function resetStyles() {
  document.body.classList.remove('font-dys', 'space-wide');
}
