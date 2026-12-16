// slider.js - poređenje raw i sređene fotografije pomoću range inputa

// menja koliko se sređena slika vidi preko raw slike
function primeniSlider(kontrola) {
  const vrednost = kontrola.value;
  const okvir = kontrola.closest(".slider-kartica").querySelector(".slider-okvir");
  const slikaPosle = okvir.querySelector(".slika-posle");
  const linija = okvir.querySelector(".slider-linija");

  // clip-path otkriva sređenu sliku sa leve strane do procenta vrednosti
  slikaPosle.style.clipPath = "inset(0 " + (100 - vrednost) + "% 0 0)";
  linija.style.left = vrednost + "%";
}

function pokreniSlidere() {
  const kontrole = document.querySelectorAll(".slider-kontrola");

  for (let i = 0; i < kontrole.length; i++) {
    const kontrola = kontrole[i];

    // postavi početnu vrednost na 50%
    primeniSlider(kontrola);

    kontrola.addEventListener("input", function () {
      primeniSlider(this);
    });
  }
}

document.addEventListener("DOMContentLoaded", pokreniSlidere);
