// Coloque este array no topo do seu arquivo 'script.js'
const listaDePizzas = [
{
"id": 1,
"nome": "Margherita Clássica",
"ingredientes": "Molho de tomate, mussarela fresca, manjericão e azeite.",
"preco": "R$ 45,00",
"imagem": "pngtree-classic-margherita-pizza-with-fresh-toppings-png-image_14574112.png"
},
{
"id": 2,
"nome": "Calabresa Picante",
"ingredientes": "Molho de tomate, mussarela, calabresa, pimenta e cebola roxa.",
"preco": "R$ 48,00",
"imagem": "47150477-picante-calabresa-pizza-com-salsicha-tomate-molho-e-mozzarella-queijo-isolado-em-branco-foto.png"

},
{
"id": 3,
"nome": "Quatro Queijos",
"ingredientes": "Molho de tomate, mussarela, provolone, parmesão e gorgonzola.",
"preco": "R$ 52,00",
"imagem": "quatro-queijos.png"
},
{
"id": 4,
"nome": "Frango com Catupiry",
"ingredientes": "Molho de tomate, mussarela, frango desfiado e catupiry original.",
"preco": "R$ 50,00",
"imagem": "669add50807bboir2a.png"
},
{
"id": 5,
"nome": "Portuguesa Completa",
"ingredientes": "Molho, mussarela, presunto, ovo, cebola, pimentão e azeitonas.",
"preco": "R$ 53,00",
"imagem": "portuguesa.png"
},
{
"id": 6,
"nome": "Vegana (Nova!)",
"ingredientes": "Molho de tomate, queijo vegano, brócolis, milho, ervilha e pimentão.",
"preco": "R$ 55,00",
"imagem": "pizza-marguerita-fundo-branco-688aa2a8d8535.png"
}
];
// Gerar os cards dinamicamente
const container = document.getElementById('pizza-menu');

listaDePizzas.forEach(pizza => {
  const card = document.createElement('div');
  card.className = 'col-lg-4 col-md-6 col-sm-12';
  card.innerHTML = `
    <div class="card h-100">
      <img src="${pizza.imagem}" class="card-img-top" alt="${pizza.nome}">
      <div class="card-body text-center">
        <h5 class="card-title">${pizza.nome}</h5>
        <p class="card-text">${pizza.ingredientes}</p>
        <p class="fw-bold text-danger">${pizza.preco}</p>
      </div>
    </div>
  `;
  container.appendChild(card);
});
