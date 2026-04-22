let bolas = [
    {
        id: 0,
        nome: "Bola de basquete",
        preco: 23.99,
        quantidade: 7,
    },

    {
        id: 1,
        nome: "Bola de futebol americano",
        preco: 20.39,
        quantidade: 12,
    },
    
    {
        id: 2,
        nome: "Bola de vôlei",
        preco: 18.49,
        quantidade:5,
    },

    {
        id: 3,
        nome: "Bola de futebol",
        preco: 25.99,
        quantidade: 3,
    },
]

console.log(bolas)

let carrinho = {
    itens: [],
    total: 0,
} 

function Bolasdisponivel (id, quantidade ) {
    const indexBolas = bolas.find(b => b.id === id)

    if(bolas === undefined){     
    console.error("Item nao indentificado")
    return;
}
{
    if(bolas.quantidade <= 0)
        console.log("sem estoque dessa bola")
    return;
}

}

function adicionarBolas (id, quantidade) {
    const indexBolas = bolas.findindex(b => b.id === id)
    if(itemnocarrinho.findindex(bolas)){
     itemnocarrinho.quantidade += qtdDesejada;
     return;
} else {carrinho.push({
    id: [indexBolas].id,
    nome: [indexBolas].nome,
    preco: [indexBolas].preco,
    quantidade: quantidade,
});
}



bolas[indexBolas].estoque -= quantidade;
carrinho.total += bolas [indexBolas].preco * quantidade;

}


function removerBolas (id, quantidade) {
const indexBolas = bolas.findindex(b => b.id === id )
 
    if(!bolas){
        console.error("Produto Fora do Carrinho");
        return;
    }

    itemnocarrinho.quantidade -= qtdDesejada
    Produtonoestoque.quantidade += qtdDesejada


    if(itemnocarrinho.quantidade <= 0) {
      carrinho.indexOf(itemnocarrinho)
     .splice(itemnocarrinho)
    }


}