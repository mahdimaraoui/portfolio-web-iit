document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("quiz-form");
  const resultBox = document.getElementById("quiz-result");
  const progressValue = document.getElementById("quiz-progress");

  const correctAnswers = {
    q1: { value: "b", text: "HTML signifie HyperText Markup Language." },
    q2: { value: "c", text: "&lt;a&gt; sert à créer un lien." },
    q3: { value: "a", text: "&lt;head&gt; contient les métadonnées." },
    q4: { value: "b", text: "CSS sert à styliser une page." },
    q5: { value: "a", text: "color change la couleur du texte." },
    q6: { value: "c", text: "On cible une classe avec .nomClasse" },
    q7: { value: "b", text: "JavaScript sert à rendre la page interactive." },
    q8: { value: "a", text: "document.getElementById() sélectionne un élément par id." },
    q9: { value: "c", text: "addEventListener() ajoute un écouteur d'événements." },
    q10: { value: "b", text: "&lt;form&gt; sert à envoyer des données." },
    q11: { value: "a", text: "&lt;main&gt; représente le contenu principal." },
    q12: { value: "c", text: "&lt;footer&gt; contient les informations de bas de page." }
  };

  function updateProgress() {
    const total = Object.keys(correctAnswers).length;
    const answered = form.querySelectorAll("input[type=radio]:checked").length;
    if (progressValue) {
      progressValue.textContent = answered;
    }
  }

  form.addEventListener("change", function () {
    updateProgress();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    let allAnswered = true;
    const correctList = [];

    Object.keys(correctAnswers).forEach(function (key) {
      const selected = form.querySelector(`input[name="${key}"]:checked`);
      if (!selected) {
        allAnswered = false;
      } else if (selected.value === correctAnswers[key].value) {
        score += 1;
      }
      correctList.push(correctAnswers[key].text);
    });

    if (!allAnswered) {
      resultBox.innerHTML = "<div class=\"notice\">Veuillez répondre à toutes les questions avant de valider.</div>";
      updateProgress();
      return;
    }

    const total = Object.keys(correctAnswers).length;
    let html = `
      <div class=\"result\">
        <strong>Votre score :</strong>
        <span class=\"score-badge\">${score} / ${total}</span>
      </div>
      <h3>Réponses correctes</h3>
      <ul class=\"correct-list\">
        ${correctList.map(function (item) { return `<li>${item}</li>`; }).join("")}
      </ul>
    `;

    resultBox.innerHTML = html;
    updateProgress();
  });

  updateProgress();
});
