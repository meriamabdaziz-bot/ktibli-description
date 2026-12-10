const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

// Démonstration locale : simulation de suggestions, sans API d'IA.
document.getElementById("analyzeBtn").addEventListener("click", () => {
  const input = document.getElementById("draft").value.trim();
  const output = document.getElementById("suggestion");

  if (!input) {
    output.textContent = "Écrivez d'abord une phrase ou décrivez votre idée.";
    return;
  }

  output.textContent =
    "Suggestion de départ : " + input +
    "\n\nConseil : identifiez votre personnage principal, son objectif et l'obstacle qu'il doit dépasser. Vous pouvez ensuite organiser votre histoire en introduction, développement et conclusion. Cette proposition est un exemple automatique à vérifier et à retravailler.";
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("formMessage").textContent =
    `Merci ${name} ! Votre demande a été préparée. Dans cette version démo, elle n'est pas envoyée à un serveur.`;
  event.target.reset();
});
