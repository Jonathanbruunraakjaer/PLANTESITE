const form = document.querySelector("form");

function handleSubmit(event) {
  // 1. forhindr standardopførslen
  event.preventDefault();
  // 2. nustil formular
  form.reset();
}

form.addEventListener("submit", handleSubmit);
function cancelPopup(event) {
  // 1. forhindr standardopførslen
  event.preventDefault();
  form.querySelector(":user-invalid").focus();
}

form.addEventListener("invalid", cancelPopup, true);

const outputfirstname = document.querySelector("#firstname_output");
const outputlastname = document.querySelector("#lastname_output");
const outputalder = document.querySelector("#alder_output");
const outputtel = document.querySelector("#tel_output");
const outputland = document.querySelector("#land_output");
const outputrisiko = document.querySelector("#risiko_output");
const outputtool = document.querySelector("#tool_output");
const outputcomment = document.querySelector("#comment_output");

function handleSubmit(event) {
  event.preventDefault();
  // 1. saml formularens værdier i FormData
  const formData = new FormData(form);
  formData.getAll("tool");

  // 2. vis værdierne i de rigtige output-felter
  outputfirstname.textContent = formData.get("firstname");
  outputlastname.textContent = formData.get("lastname");
  outputalder.textContent = formData.get("alder");
  outputtel.textContent = formData.get("tel");
  outputland.textContent = formData.get("land");
  outputrisiko.textContent = formData.get("risiko");
  outputtool.textContent = formData.getAll("tool").join(", ");
  outputcomment.textContent = formData.get("comment");
  form.reset();
}

form.addEventListener("submit", handleSubmit);
