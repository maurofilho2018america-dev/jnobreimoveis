const dados=[
{name:'Casa Cidade Nova',preco:'R$250.000'},
{name:'Apartamento Ananindeua',preco:'R$180.000'},
{name:'Ponto Comercial Castanhal',preco:'R$500/mês'}
];
const lista=document.getElementById('imoveis');
function render(f=''){
lista.innerHTML='';
dados.filter(i=>i.name.toLowerCase().includes(f.toLowerCase()))
.forEach(i=>lista.innerHTML+=`<div class="card"><h3>${i.name}</h3><p class="preco">${i.preco}</p></div>`);
}
render();
document.getElementById('busca').oninput=e=>render(e.target.value);
