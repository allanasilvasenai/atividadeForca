let palavras = ["barulhento", "paralelepipedo", "mariposa", "relógio", "persianas", "maracuja", "cachorro", "presidio", "estrada", "cabeleireiro", "mouse", "notebook", "javascript", "guardanapo", "roberto", "daniel", "oculos", "garrafa", "acessorio", "almoxarifado"];

//sorteio: escolhe uma palavra aleatoria
let palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];

const maxTentativas = 10;
let tentativasRestantes = maxTentativas;
let palavraOculta = [];

for (let i = 0; i < palavraSecreta.length; i++) {
    palavraOculta.push("*");
}

let telaPalavra = document.querySelector("#palavra");
telaPalavra.innerHTML = palavraOculta.join(" ");

let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let campoLetra = document.querySelector("#campo-letra");
let btnEnter = document.querySelector("#btn-enter");
let statusMensagem = document.querySelector("#status");

// Partes do boneco: começam todas escondidas
let partesBoneco = document.querySelectorAll("#boneco .parte");
partesBoneco.forEach(parte => parte.style.display = "none");

btnEnter.addEventListener("click", testarLetra);

function testarLetra() {
    let letra = campoLetra.value;
    campoLetra.value = "";
    campoLetra.focus();

    if (letra == "") {
        return;
    }

    let encontrou = false;

    for (let i = 0; i < palavraSecreta.length; i++) {
        if (palavraSecreta[i] == letra) {
            palavraOculta[i] = letra;
            encontrou = true;
        }
    }

    if (encontrou) {
        telaPalavra.innerHTML = palavraOculta.join(" ");
    } else {
        tentativasRestantes--;
        telaTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML += `${letra} `;

        // mostra a próxima parte do boneco
        let erros = maxTentativas - tentativasRestantes;
        partesBoneco[erros - 1].style.display = "inline";
    }

    // Verifica vitória ou derrota
    if (tentativasRestantes == 0) {
        statusMensagem.innerHTML = `<p style="color: red;"><strong>FIM DE JOGO!</strong> A palavra era: ${palavraSecreta}</p>`;
        btnEnter.disabled = true;
        campoLetra.disabled = true;
    } else if (!palavraOculta.includes("*")) {
        statusMensagem.innerHTML = `<p style="color: green;"><strong>PARABÉNS!</strong> Você acertou a palavra ${palavraSecreta}.</p>`;
        btnEnter.disabled = true;
        campoLetra.disabled = true;
    }
}