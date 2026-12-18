// Année dynamique dans le footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Changement de photo de profil (prévisualisation + sauvegarde locale)
const photoUpload = document.getElementById("photoUpload");
const profileImage = document.getElementById("profileImage");

const savedPhoto = localStorage.getItem("kma_profile_photo");
if (savedPhoto && profileImage) {
  profileImage.src = savedPhoto;
}

if (photoUpload && profileImage) {
  photoUpload.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      profileImage.src = e.target.result;
      try {
        localStorage.setItem("kma_profile_photo", e.target.result);
      } catch (err) {
        console.warn("Image trop grande pour le stockage local.");
      }
    };
    reader.readAsDataURL(file);
  });
}
