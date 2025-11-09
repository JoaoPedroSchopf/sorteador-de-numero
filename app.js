function limparCampo(){
    document.getElementById('quantidade').value= '';
    document.getElementById('de').value= '';
    document.getElementById('ate').value= '';

}

limparCampo ();



function sortear(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    
    if (de >= ate){
        alert('O campo "Do número" deve ser inferior ao campo "Até o numero" ');
        return;
    }

    let intervalo= de - ate + 1 ;
    if (quantidade >= intervalo){
        alert('Digite uma quantidade menor que o intervalo entre o campos "do número" e o campo "até o número" ');
        return;
    }


    let sorteados = [];
    let numero;

    for(let i=0 ; i<quantidade; i++){
        numero= obterNumeroAleatorio(de,ate);
        
        while (sorteados.includes(numero)){
            numero= obterNumeroAleatorio(de,ate);
        }

        sorteados.push(numero);
}
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML= `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;

    alterarStatusBotao();

    
}








function obterNumeroAleatorio (min,max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;

}

function alterarStatusBotao(){
    let botao= document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else{
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');

    }
}

function reiniciar(){
    limparCampo();
    sorteados= [];
    resultado=document.getElementById('resultado');
    resultado.innerHTML= `<label class="texto__paragrafo">Números sorteados: nenhum até agora.${sorteados}</label>`;
    alterarStatusBotao();
    
}