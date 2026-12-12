function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

function verifierNom(champ) {
  return verifier(champ, champ.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères");
}

function verifierEmail(champ) {
  return verifier(champ, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champ.value) ? "" : "Adresse e-mail invalide");
}

function verifierMotDePasse(champ) {
  const valide = champ.value.length >= 8 && /\d/.test(champ.value);
  return verifier(champ, valide ? "" : "8 caractères minimum, dont un chiffre");
}

function verifierConfirmation(champ, motDePasse) {
  return verifier(champ, champ.value === motDePasse.value ? "" : "Les mots de passe ne correspondent pas");
}

const connexion = document.querySelector("#connexion");
const inscription = document.querySelector("#inscription");

if (connexion) {
  connexion.addEventListener("submit", function (e) {
    e.preventDefault();
    const emailOk = verifierEmail(document.querySelector("#email"));
    const mdpOk = verifierMotDePasse(document.querySelector("#password"));
    if (emailOk && mdpOk) {
      window.location.href = "dashboard.html";
    }
  });
}

if (inscription) {
  inscription.addEventListener("submit", function (e) {
    e.preventDefault();
    const motDePasse = document.querySelector("#password");
    const nomOk = verifierNom(document.querySelector("#nom"));
    const emailOk = verifierEmail(document.querySelector("#email"));
    const mdpOk = verifierMotDePasse(motDePasse);
    const confirmationOk = verifierConfirmation(document.querySelector("#confirmation"), motDePasse);
    if (nomOk && emailOk && mdpOk && confirmationOk) {
      window.location.href = "dashboard.html";
    }
  });
}

