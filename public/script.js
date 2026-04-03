const modal = document.getElementById("myModal");
const btn = document.getElementById("myBtn");
const closeBtn = document.querySelector(".close");

// Ouvrir la modale
btn.onclick = () => modal.style.display = "block";

// Fermer avec X
closeBtn.onclick = () => modal.style.display = "none";

// Fermer si clic à l'extérieur
window.onclick = (event) => {
  if (event.target === modal) modal.style.display = "none";
};




const modal1 = document.getElementById("myModal1");
const btn1 = document.getElementById("myBtn1");
const closeBtn1 = document.querySelector(".close1");

// Ouvrir la modale
btn1.onclick = () => modal1.style.display = "block";

// Fermer avec X
closeBtn1.onclick = () => modal1.style.display = "none";

// Fermer si clic à l'extérieur
window.onclick = (event) => {
  if (event.target === modal1) modal1.style.display = "none";
};