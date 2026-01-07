const container = document.getElementById("rippleContainer");
const center = 230;

const layers = [
  { count: 6, radius: 90 },
  { count: 10, radius: 140 },
  { count: 14, radius: 190 }
];

const interpretations = [
  "Inspired", "Confused", "Motivated", "Hurt",
  "Encouraged", "Curious", "Empowered",
  "Misunderstood", "Hopeful", "Challenged",
  "Ignored", "Comforted", "Influenced"
];

const receivers = [];

// ---- CREATE RECEIVERS WITH LABELS ----
layers.forEach((layer, layerIndex) => {
  for (let i = 0; i < layer.count; i++) {
    const angle = (i / layer.count) * Math.PI * 2;
    const x = center + layer.radius * Math.cos(angle) - 8;
    const y = center + layer.radius * Math.sin(angle) - 8;

    const dot = document.createElement("div");
    dot.classList.add("receiver");
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.dataset.layer = layerIndex;

    const label = document.createElement("div");
    label.classList.add("label");
    label.innerText = interpretations[Math.floor(Math.random() * interpretations.length)];

    dot.appendChild(label);
    container.appendChild(dot);
    receivers.push(dot);
  }
});

// ---- RIPPLE EFFECT ----
function createRipple() {
  const ripple = document.createElement("div");
  ripple.classList.add("ripple");
  container.appendChild(ripple);

  receivers.forEach((r) => {
    const layer = Number(r.dataset.layer);

    setTimeout(() => {
      if (Math.random() > 0.25) {
        r.classList.add("active", "show-label");

        setTimeout(() => {
          r.classList.remove("active", "show-label");

          // change meaning next time
          r.querySelector(".label").innerText =
            interpretations[Math.floor(Math.random() * interpretations.length)];

        }, 900);
      }
    }, 500 + layer * 450);
  });

  setTimeout(() => ripple.remove(), 5500);
}

// ---- RANDOM DISAPPEAR / APPEAR ----
function fluctuateReceivers() {
  receivers.forEach(r => {
    if (Math.random() > 0.7) {
      r.style.opacity = 0;
      setTimeout(() => {
        r.style.opacity = "";
      }, 2000 + Math.random() * 2000);
    }
  });
}

// ---- INTERVALS ----
setInterval(createRipple, 1000);
setInterval(fluctuateReceivers, 2600);

createRipple();
