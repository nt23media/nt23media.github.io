// forma.js - validacija kontakt forme

// proverava da li je tekstualno polje prazno
function jePrazno(vrednost) {
  return vrednost.trim() === "";
}

// jednostavna provera email formata
function jeEmailIspravan(email) {
  const obrazac = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return obrazac.test(email);
}

// prikazuje ili sakriva poruku o grešci pored polja
function prikaziGresku(idPoruke, prikazi) {
  const poruka = document.getElementById(idPoruke);
  if (!poruka) {
    return;
  }
  poruka.style.display = prikazi ? "block" : "none";
}

// proverava datum, ne sme biti u prošlosti (manipulacija datumima)
function jeDatumIspravan(datumString) {
  if (jePrazno(datumString)) {
    return false;
  }
  const delovi = datumString.split("-");
  const izabraniDatum = new Date(delovi[0], delovi[1] - 1, delovi[2]);
  const danas = new Date();
  danas.setHours(0, 0, 0, 0);
  return izabraniDatum >= danas;
}

function validirajFormu(dogadjaj) {
  dogadjaj.preventDefault();

  const ime = document.getElementById("ime").value;
  const email = document.getElementById("email").value;
  const datum = document.getElementById("datum").value;
  const usluga = document.getElementById("usluga").value;
  const slaganje = document.getElementById("slaganje").checked;

  let sveIspravno = true;

  if (jePrazno(ime)) {
    prikaziGresku("greska-ime", true);
    sveIspravno = false;
  } else {
    prikaziGresku("greska-ime", false);
  }

  if (!jeEmailIspravan(email)) {
    prikaziGresku("greska-email", true);
    sveIspravno = false;
  } else {
    prikaziGresku("greska-email", false);
  }

  if (usluga === "") {
    prikaziGresku("greska-usluga", true);
    sveIspravno = false;
  } else {
    prikaziGresku("greska-usluga", false);
  }

  if (!jeDatumIspravan(datum)) {
    prikaziGresku("greska-datum", true);
    sveIspravno = false;
  } else {
    prikaziGresku("greska-datum", false);
  }

  if (!slaganje) {
    prikaziGresku("greska-slaganje", true);
    sveIspravno = false;
  } else {
    prikaziGresku("greska-slaganje", false);
  }

  if (sveIspravno) {
    posaljiFormu();
  }
}

// prikazuje potvrdu i vraća korisnika na početnu stranu
function posaljiFormu() {
  const forma = document.getElementById("kontakt-forma");
  const poruka = document.getElementById("poruka-uspeh");

  forma.style.display = "none";
  poruka.style.display = "block";

  // dijalog prozor kao potvrda slanja
  window.alert("Hvala na poruci! Javiću se u što kraćem roku.");

  // preusmeravanje na početnu stranicu posle 3 sekunde
  setTimeout(function () {
    window.location.href = "index.html";
  }, 3000);
}

document.addEventListener("DOMContentLoaded", function () {
  const forma = document.getElementById("kontakt-forma");
  if (forma) {
    forma.addEventListener("submit", validirajFormu);
  }

  const datumPolje = document.getElementById("datum");
  if (datumPolje) {
    const danas = new Date();
    const godina = danas.getFullYear();
    const mesec = String(danas.getMonth() + 1).padStart(2, "0");
    const dan = String(danas.getDate()).padStart(2, "0");
    datumPolje.min = godina + "-" + mesec + "-" + dan;
  }
});
