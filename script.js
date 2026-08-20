//Conectar com a API utilizando fetch

fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
    document.getElementById("imagem1").innerHTML = corpo.imagem1
    document.getElementById("nome1").innerHTML = corpo.nome1
    document.getElementById("preco1").innerHTML = corpo.preco1
    document.getElementById("descricao1").innerHTML = corpo.descricao1

    document.getElementById("imagem2").innerHTML = corpo.imagem2
    document.getElementById("nome2").innerHTML = corpo.nome2
    document.getElementById("preco2").innerHTML = corpo.preco2
    document.getElementById("descricao2").innerHTML = corpo.descricao2

    document.getElementById("imagem3").innerHTML = corpo.imagem3
    document.getElementById("nome3").innerHTML = corpo.nome3
    document.getElementById("preco3").innerHTML = corpo.preco3
    document.getElementById("descricao3").innerHTML = corpo.descricao3
})

function comprar1(){
    alert("Você comprou o Nintendo Switch 2")
}

function comprar2(){
    alert("Você comprou o Play Station 5")
}

function comprar3(){
    alert("Você comprou o Xbox Series X")
}