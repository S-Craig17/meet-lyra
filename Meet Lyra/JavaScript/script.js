/* -----------------------------
   Random Lyra Facts
------------------------------ */

const lyraFacts = [
  "Lyra has mastered the art of side-eye.",
  "Zoomies occur at maximum speed after 9 PM.",
  "Lyra believes all food is her food.",
  "Mini Aussie, mega attitude.",
  "Lyra can hear a treat bag from another dimension.",
  "Her job is supervision. She takes it seriously."
];

const factBtn = document.getElementById("fact-btn");
const factText = document.getElementById("fact-text");

if (factBtn) {
  factBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * lyraFacts.length);
    factText.textContent = lyraFacts[randomIndex];
  });
}

/* -----------------------------
   Like Counter (Local Storage)
------------------------------ */

const likeBtn = document.getElementById("like-btn");
const likeCount = document.getElementById("like-count");

if (likeBtn) {
  let likes = localStorage.getItem("lyraLikes") || 0;
  likeCount.textContent = likes;

  likeBtn.addEventListener("click", () => {
    likes++;
    localStorage.setItem("lyraLikes", likes);
    likeCount.textContent = likes;
  });
}

/* -----------------------------
   Gallery Lightbox
------------------------------ */

const images = document.querySelectorAll(".gallery-grid img");
const lightbox = document.createElement("div");
const lightboxImg = document.createElement("img");

lightbox.id = "lightbox";
lightbox.appendChild(lightboxImg);
document.body.appendChild(lightbox);

images.forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});
