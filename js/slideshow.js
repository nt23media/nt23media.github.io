// slideshow.js - automatska smena slika na početnoj stranici

const slikeSlideshow = [
  { src: "img/automobil-edit.JPG", opis: "Automobil u zalasku sunca" },
  { src: "img/portret-edit.JPG", opis: "Portret u zalasku sunca" },
  { src: "img/grad-edit.jpeg", opis: "Grad noću" }
];

let trenutniIndeks = 0;
let slideshowTajmer = null;

// menja sliku na osnovu indeksa (manipulacija slikom, menja src)
function prikaziSliku(indeks) {
  const slikaElement = document.getElementById("slideshow-slika");
  if (!slikaElement) {
    return;
  }
  slikaElement.src = slikeSlideshow[indeks].src;
  slikaElement.alt = slikeSlideshow[indeks].opis;

  const tacke = document.querySelectorAll(".slideshow-tacke span");
  for (let i = 0; i < tacke.length; i++) {
    tacke[i].classList.remove("aktivna");
  }
  if (tacke[indeks]) {
    tacke[indeks].classList.add("aktivna");
  }
}

function sledecaSlika() {
  trenutniIndeks = trenutniIndeks + 1;
  if (trenutniIndeks >= slikeSlideshow.length) {
    trenutniIndeks = 0;
  }
  prikaziSliku(trenutniIndeks);
}

function prethodnaSlika() {
  trenutniIndeks = trenutniIndeks - 1;
  if (trenutniIndeks < 0) {
    trenutniIndeks = slikeSlideshow.length - 1;
  }
  prikaziSliku(trenutniIndeks);
}

// pokreće automatsku smenu slika svake 3 sekunde (tajmer funkcija)
function pokreniSlideshow() {
  const okvir = document.getElementById("slideshow-slika");
  if (!okvir) {
    return;
  }

  // pravi male tačke ispod slike, dinamičko kreiranje elemenata
  const tackeDiv = document.querySelector(".slideshow-tacke");
  for (let i = 0; i < slikeSlideshow.length; i++) {
    const tacka = document.createElement("span");
    if (i === 0) {
      tacka.classList.add("aktivna");
    }
    tackeDiv.appendChild(tacka);
  }

  slideshowTajmer = setInterval(sledecaSlika, 3000);

  const dugmeSledece = document.getElementById("dugme-sledece");
  const dugmePrethodno = document.getElementById("dugme-prethodno");

  if (dugmeSledece) {
    dugmeSledece.addEventListener("click", function () {
      sledecaSlika();
      clearInterval(slideshowTajmer);
      slideshowTajmer = setInterval(sledecaSlika, 3000);
    });
  }

  if (dugmePrethodno) {
    dugmePrethodno.addEventListener("click", function () {
      prethodnaSlika();
      clearInterval(slideshowTajmer);
      slideshowTajmer = setInterval(sledecaSlika, 3000);
    });
  }
}

document.addEventListener("DOMContentLoaded", pokreniSlideshow);
