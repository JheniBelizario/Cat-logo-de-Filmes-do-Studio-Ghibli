document.getElementById("buscar").addEventListener("click", () => {
  const nome = document.getElementById("filme").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");

  if (!nome) {
    resultado.innerHTML = "Digite o nome de um filme.";
    return;
  }

  resultado.innerHTML = "Buscando...";

  fetch("https://ghibliapi.vercel.app/films")
    .then(res => {
      if (!res.ok) {
        throw new Error("Erro ao acessar a API.");
      }
      return res.json();
    })
    .then(data => {
      const filme = data.find(f => f.title.toLowerCase() === nome);

      if (!filme) {
        throw new Error("Filme não encontrado.");
      }

      resultado.innerHTML = `
        <h3>${filme.title}</h3><br>
        <img src="${filme.image}" alt="Imagem de ${filme.title}" style="max-width: 300px; border-radius: 8px;" /><br></br>
        <p><strong>Diretor:</strong> ${filme.director}</p><br>
        <p><strong>Ano de lançamento:</strong> ${filme.release_date}</p><br>
        <p><strong>Sinopse:</strong> ${filme.description}</p>
      `;
    })
    .catch(error => {
      resultado.innerHTML = "Erro: " + error.message;
    });

    const menuHamburguer = document.getElementById('menuHamburguer');
    const navMenu = document.getElementById('navMenu');

    menuHamburguer.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

});
