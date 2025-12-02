let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("#campo-busca");
let dados = [];

// Função para carregar os dados do JSON.
// Será chamada assim que o script for carregado.
async function iniciarBusca() {
  if (dados.length === 0) {
    try {
      const resposta = await fetch("data.json");
      dados = await resposta.json();
      renderizarCards(dados); // Mostra todos os cards inicialmente
    } catch (error) {
      console.error("Erro ao carregar os dados:", error);
    }
  }

  const termoBusca = campoBusca.value.toLowerCase();
  const dadosFiltrados = dados.filter(dado => 
    dado.nome.toLowerCase().includes(termoBusca) ||
    dado.descricao.toLowerCase().includes(termoBusca)
  );

  renderizarCards(dadosFiltrados);
}

// Função principal da busca, chamada pelo botão.

const renderizarCards = (dados) => {
  cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
  for (let dado of dados) {
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
    cardContainer.appendChild(article);
  }
};

// Chama a função para carregar os dados assim que a página é carregada.
carregarDados();
