function abrirSurpresa() {

    document.getElementById("inicio").style.display = "none";

    document.getElementById("carta").style.display = "flex";

    criarCoracao();

}


function mostrarMemorias() {

    document.getElementById("carta").style.display = "none";

    document.getElementById("memorias").style.display = "flex";

    criarCoracao();

}


function mostrarFinal() {

    document.getElementById("memorias").style.display = "none";

    document.getElementById("final").style.display = "flex";

    criarCoracao();

}


function voltarInicio() {

    document.getElementById("final").style.display = "none";

    document.getElementById("inicio").style.display = "flex";

}


/* =========================
   CORAÇÕES
========================= */

function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.classList.add("coracao-flutuante");

    coracao.innerHTML = "♥";

    coracao.style.left = Math.random() * 100 + "vw";

    coracao.style.fontSize = (15 + Math.random() * 20) + "px";

    coracao.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(coracao);

    setTimeout(() => {

        coracao.remove();

    }, 8000);

}


/* Cria corações automaticamente */

setInterval(criarCoracao, 1200);