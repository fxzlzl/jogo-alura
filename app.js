let listaSorteados = [];
let numeroLimite = 10;
let numeroSecreto = geraNum();
let tentativas = 1;

mensagemInicio();

function exibindoTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}

function geraNum(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let qtdElementos = listaSorteados.length;

    if (qtdElementos == numeroLimite) {
        
        listaSorteados = [];

    }

    if (listaSorteados.includes(numeroEscolhido)) {
        return geraNum();
    }else{
        listaSorteados.push(numeroEscolhido);
        console.log(listaSorteados);
        return numeroEscolhido;
    }
}


function mensagemInicio() {
    exibindoTexto("h1", "Jogo Bemm Bacana");
    exibindoTexto("p", "Jogo legal demais");
}
function reiniciarChute(){
    numeroSecreto = geraNum();
    limparCampo();
    tentativas = 1;

    mensagemInicio();
    document.getElementById("reiniciar").setAttribute("disabled",true);
}   

function verificarChute(){
    let chute = document.querySelector("input").value;
    
    if (chute == numeroSecreto) {
        let palavraTentativa = tentativas > 1 ? "tentativas":"tentativa";
        let mensagemVenceu = "Você descobriu o número secreto ("+numeroSecreto+") com "+tentativas+ " "+palavraTentativa;

        document.getElementById("reiniciar").removeAttribute("disabled"); 

        exibindoTexto("h1","Parabéns!")
        exibindoTexto("p",mensagemVenceu);

    }else{
        if (chute > numeroSecreto) {
            
            exibindoTexto("p","Horrivel, o número secreto é menor");
        
        }else{
            
            exibindoTexto("p","Horrivel, o número secreto é maior");
        
        }
        tentativas++;
        limparCampo();
    }

}

function limparCampo() {
    chute = document.querySelector("input");
    chute.value="";

}