function openCard(el) {
  const cards = document.querySelectorAll(".valor-tag");

  cards.forEach(card => {
    const desc = card.querySelector(".desc");

    if (card !== el) {
      desc.style.maxHeight = "0";
      desc.style.opacity = "0";
      card.style.transform = "scale(1)";
    }
  });

  const current = el.querySelector(".desc");

  if (current.style.maxHeight && current.style.maxHeight !== "0px") {
    current.style.maxHeight = "0";
    current.style.opacity = "0";
    el.style.transform = "scale(1)";
  } else {
    current.style.maxHeight = current.scrollHeight + "px";
    current.style.opacity = "1"; // ← aquí estaba el error
    el.style.transform = "scale(1.05)";
  }
}