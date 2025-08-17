let isAuthenticated = false;
function login() {
  const password = prompt("Entrez le mot de passe contributeur :");
  if (password === "priere2025") {
    isAuthenticated = true;
    alert("Connexion réussie");
  } else {
    alert("Mot de passe incorrect");
  }
}

function addComment(sectionId, commentText) {
  const commentsKey = `comments_${sectionId}`;
  const comments = JSON.parse(localStorage.getItem(commentsKey)) || [];
  comments.push(commentText);
  localStorage.setItem(commentsKey, JSON.stringify(comments));
  displayComments(sectionId);
}

function displayComments(sectionId) {
  const commentsKey = `comments_${sectionId}`;
  const comments = JSON.parse(localStorage.getItem(commentsKey)) || [];
  const container = document.getElementById(`comments-${sectionId}`);
  container.innerHTML = comments.map(c => `<div class="comment">${c}</div>`).join('');
}

function exportJSON() {
  const data = { content: document.getElementById('content').innerHTML };
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'site-data.json';
  a.click();
}

function exportPDF() {
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('content').innerHTML = `
    <section id="prieres">
      <h2>Prières</h2>
      <div id="comments-prieres" class="comment-section"></div>
      <button onclick="addComment('prieres', prompt('Votre commentaire :'))">Ajouter un commentaire</button>
    </section>
    <button onclick="login()">Connexion contributeur</button>
    <button onclick="exportJSON()">Exporter JSON</button>
    <button onclick="exportPDF()">Exporter PDF</button>
  `;
  displayComments('prieres');
});