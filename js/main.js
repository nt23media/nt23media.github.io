// main.js - opšte funkcije koje se koriste na svim stranicama

// upisuje trenutnu godinu u footer, koristi Date objekat
function postaviGodinu() {
  const godinaElement = document.getElementById("godina");
  if (godinaElement) {
    const danas = new Date();
    godinaElement.textContent = danas.getFullYear();
  }
}

// otvara/zatvara meni na malim ekranima
function pokreniMeni() {
  const dugme = document.getElementById("meni-dugme");
  const nav = document.getElementById("glavna-navigacija");

  if (dugme && nav) {
    dugme.addEventListener("click", function () {
      nav.classList.toggle("otvoren");
    });
  }
}

// označava aktivnu stranicu u navigaciji
function oznaciAktivnuStranicu() {
  let trenutnaStranica = window.location.pathname.split("/").pop();
  if (trenutnaStranica === "") {
    trenutnaStranica = "index.html";
  }
  const linkovi = document.querySelectorAll("nav a");

  for (let i = 0; i < linkovi.length; i++) {
    const href = linkovi[i].getAttribute("href");
    if (href === trenutnaStranica) {
      linkovi[i].classList.add("aktivan");
    }
  }
}

// otvara instagram profil u novom prozoru (manipulacija prozorom)
function otvoriInstagram() {
  const instaLinkovi = document.querySelectorAll(".instagram-link");

  for (let i = 0; i < instaLinkovi.length; i++) {
    instaLinkovi[i].addEventListener("click", function (dogadjaj) {
      dogadjaj.preventDefault();
      const url = this.getAttribute("href");
      window.open(url, "_blank", "width=500,height=700");
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  postaviGodinu();
  pokreniMeni();
  oznaciAktivnuStranicu();
  otvoriInstagram();
});
