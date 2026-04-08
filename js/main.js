document.querySelector("#røde").addEventListener("click", inforød);
document.querySelector("#grønne").addEventListener("click", infogrøn);
document.querySelector("#gule").addEventListener("click", infogul);

function inforød() {
  console.log(inforød);
  document.querySelector(".info-text > h2").textContent = "Høj risiko";
  document.querySelector(".placeholder").textContent = "Disse områder er stærkt ramt af planteinvasionen. Planterne vokser ekstremt hurtigt og kan overtage både natur og infrastruktur inden for få uger.";
  document.querySelector("#efficiency").textContent = "Effektivitet: Meget lav";
  document.querySelector("#requirement").textContent = "Krav: Øjeblikkelig indsats påkrævet";
}

function infogul() {
  document.querySelector(".info-text > h2").textContent = "Middel risiko";
  document.querySelector(".placeholder").textContent = "Områder med accelereret plantevækst. Invasionen er under kraftig udvikling og spreder sig hurtigt, men kan stadig kontrolleres med rettidig handling.";
  document.querySelector("#efficiency").textContent = "Effektivitet: Moderat";
  document.querySelector("#requirement").textContent = "Krav: Hurtig overvågning og forebyggelse";
}

function infogrøn() {
  document.querySelector(".info-text > h2").textContent = "Lav risiko";
  document.querySelector(".placeholder").textContent = "Områder med begrænset planteinvasion indtil videre. Væksten er stadig håndterbar, men kræver løbende opmærksomhed for at undgå eskalering.";
  document.querySelector("#efficiency").textContent = "Effektivitet: God";
  document.querySelector("#requirement").textContent = "Krav: Forebyggende overvågning";
}
