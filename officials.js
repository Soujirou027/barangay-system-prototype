const committees = [
  "Committee on Health and Sanitation",
  "Committee on Peace and Order",
  "Committee on Education",
  "Committee on Infrastructure",
  "Committee on Livelihood",
  "Committee on Youth and Sports",
  "Committee on Environment"
];

const bio = document.getElementById("of-bio");
const msg = document.getElementById("of-msg");
const msgForm = document.getElementById("of-msg-form");
const msgDone = document.getElementById("of-msg-done");
let currentCard = null;

function details(card) {
  const isCaptain = card.classList.contains("captain");
  const name = card.querySelector(isCaptain ? ".captain-name" : ".kagawad-name").textContent.trim();
  const role = card.querySelector(isCaptain ? ".captain-role" : ".kagawad-role").textContent.trim();
  const index = Array.from(document.querySelectorAll(".kagawad")).indexOf(card);
  const committee = isCaptain ? "All barangay programs and institutions" : committees[index % committees.length];
  return { isCaptain, name, role, committee };
}

function openBio(card) {
  currentCard = card;
  const d = details(card);
  const avatar = document.getElementById("of-bio-avatar");
  avatar.innerHTML = "";
  avatar.appendChild(card.querySelector(".avatar").cloneNode(true));
  document.getElementById("of-bio-title").textContent = d.name;
  document.getElementById("of-bio-role").textContent = d.role;
  document.getElementById("of-bio-list").innerHTML = [
    ["Office hours", d.isCaptain ? "Mon - Sat, 9AM - 5PM" : "Mon - Fri, 9AM - 5PM"],
    ["Committee", d.committee],
    ["Contact", "info@sample-barangay.test"]
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  document.getElementById("of-bio-text").textContent = d.isCaptain
    ? `Si ${d.name} ang namumuno sa barangay at nangangasiwa sa lahat ng programa at serbisyo para sa mga residente. Sample bio lang ito para sa prototype.`
    : `Si ${d.name} ay naglilingkod bilang ${d.role} at nangangasiwa sa ${d.committee}. Sample bio lang ito para sa prototype.`;
  bio.showModal();
}

function openMessage(card) {
  currentCard = card;
  const d = details(card);
  document.getElementById("of-msg-title").textContent = `Message ${d.name}`;
  msg.showModal();
}

function resetMessage() {
  msgForm.reset();
  msgForm.hidden = false;
  msgDone.hidden = true;
}

document.addEventListener("click", (e) => {
  const button = e.target.closest(".captain .actions .btn, .kagawad .actions .btn");
  if (button) {
    const card = button.closest(".captain, .kagawad");
    if (button.classList.contains("btn-outline")) openMessage(card);
    else openBio(card);
    return;
  }

  const closer = e.target.closest("[data-close]");
  if (closer) {
    closer.closest("dialog").close();
    return;
  }

  if (e.target instanceof HTMLDialogElement) {
    const r = e.target.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) e.target.close();
  }
});

document.getElementById("of-bio-message").addEventListener("click", () => {
  bio.close();
  openMessage(currentCard);
});

msgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = details(currentCard);
  document.getElementById("of-msg-done-text").textContent = `Message sent to ${d.name} (simulated). Salamat sa pagmemensahe!`;
  msgForm.hidden = true;
  msgDone.hidden = false;
});

msg.addEventListener("close", resetMessage);