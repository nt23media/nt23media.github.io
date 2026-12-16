// galerija.js - lightbox prikaz, filter i dodavanje slika u galeriju

// dodatne slike koje se učitavaju na klik na dugme "Prikaži još"
const dodatneSlike = [
  { src: "img/portret2-edit.jpg", kategorija: "portret", naslov: "Portret" },
  { src: "img/apsolventsko.jpg", kategorija: "portret", naslov: "Apsolventsko veče" }
];

let slikeDodate = false;

// otvara lightbox sa uvećanom slikom, DOM manipulacija
function otvoriLightbox(src, opis) {
  const lightbox = document.getElementById("lightbox");
  const slika = document.getElementById("lightbox-slika");
  slika.src = src;
  slika.alt = opis;
  lightbox.style.display = "block";
}

function zatvoriLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "none";
}

// postavlja klik događaj na sve trenutne sličice u galeriji
function povezislikeSaLightboxom() {
  const stavke = document.querySelectorAll(".galerija-stavka img");
  for (let i = 0; i < stavke.length; i++) {
    stavke[i].addEventListener("click", function () {
      otvoriLightbox(this.src, this.alt);
    });
  }
}

// dinamički kreira nove div elemente sa slikama i dodaje ih u galeriju
function ucitajJosSlika() {
  const dugme = document.getElementById("ucitaj-dugme");
  if (!dugme) {
    return;
  }

  dugme.addEventListener("click", function () {
    const grid = document.querySelector(".galerija-grid");

    if (slikeDodate) {
      const dodateStavke = grid.querySelectorAll(".galerija-stavka.dodata-stavka");
      for (let i = 0; i < dodateStavke.length; i++) {
        dodateStavke[i].remove();
      }

      slikeDodate = false;
      dugme.textContent = "Prikaži još";
      return;
    }

    for (let i = 0; i < dodatneSlike.length; i++) {
      const podatak = dodatneSlike[i];

      const stavkaDiv = document.createElement("div");
      stavkaDiv.className = "galerija-stavka dodata-stavka";
      stavkaDiv.setAttribute("data-kategorija", podatak.kategorija);

      const slikaEl = document.createElement("img");
      slikaEl.src = podatak.src;
      slikaEl.alt = podatak.naslov;

      stavkaDiv.appendChild(slikaEl);
      grid.appendChild(stavkaDiv);
    }

    povezislikeSaLightboxom();
    slikeDodate = true;
    dugme.textContent = "Prikaži manje";
    primeniFilter();
  });
}

// primenjuje trenutno izabranu kategoriju iz padajuće liste na sve stavke
function primeniFilter() {
  const filter = document.getElementById("filter-kategorija");
  if (!filter) {
    return;
  }

  const izabrano = filter.value;
  const stavke = document.querySelectorAll(".galerija-stavka");

  for (let i = 0; i < stavke.length; i++) {
    const kategorija = stavke[i].getAttribute("data-kategorija");
    if (izabrano === "sve" || kategorija === izabrano) {
      stavke[i].style.display = "block";
    } else {
      stavke[i].style.display = "none";
    }
  }
}

// filtrira galeriju po kategoriji preko padajuće liste
function pokreniFilter() {
  const filter = document.getElementById("filter-kategorija");
  if (!filter) {
    return;
  }

  filter.addEventListener("change", primeniFilter);
}

document.addEventListener("DOMContentLoaded", function () {
  povezislikeSaLightboxom();
  ucitajJosSlika();
  pokreniFilter();

  const zatvoriDugme = document.getElementById("lightbox-zatvori");
  if (zatvoriDugme) {
    zatvoriDugme.addEventListener("click", zatvoriLightbox);
  }
});
