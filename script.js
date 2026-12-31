
// DESCOBRE O ÚLTIMO DOMINGO DE UM MÊS

function calcularUltimoDomingo(ano, mes) {

    const ultimoDia = new Date(ano, mes + 1, 0);

    const diaDoEncontro = ultimoDia.getDate() - ultimoDia.getDay();

    return new Date(ano, mes, diaDoEncontro, 15, 0, 0);
}


// DESCOBRE AUTOMATICAMENTE O PRÓXIMO ENCONTRO

function calcularProximoEncontro() {

    const agora = new Date();

    let proximoEncontro = calcularUltimoDomingo(
        agora.getFullYear(),
        agora.getMonth()
    );

    if (proximoEncontro <= agora) {

        proximoEncontro = calcularUltimoDomingo(
            agora.getFullYear(),
            agora.getMonth() + 1
        );

    }

    return proximoEncontro;
}


// FUNÇÃO DO CONTADOR REGRESSIVO

function atualizarContador() {

    const agora = new Date();

    const proximoEncontro = calcularProximoEncontro();

    const diferenca = proximoEncontro - agora;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);

    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);

    const segundos = Math.floor((diferenca / 1000) % 60);


    // ATUALIZA OS NÚMEROS NO HTML

    const elementoDias = document.getElementById("dias");
    const elementoHoras = document.getElementById("horas");
    const elementoMinutos = document.getElementById("minutos");
    const elementoSegundos = document.getElementById("segundos");

    if (!elementoDias || !elementoHoras || !elementoMinutos || !elementoSegundos) {
        return;
    }

    elementoDias.textContent = String(dias).padStart(2, "0");
    elementoHoras.textContent = String(horas).padStart(2, "0");
    elementoMinutos.textContent = String(minutos).padStart(2, "0");
    elementoSegundos.textContent = String(segundos).padStart(2, "0");

}


// ATUALIZA O CONTADOR A CADA SEGUNDO

atualizarContador();

setInterval(atualizarContador, 1000);


// ANIMAÇÃO DOS NÚMEROS DO CLUBE

const contadores = document.querySelectorAll(".numero-contador");

const animarContadores = () => {

    contadores.forEach(contador => {

        const valorFinal = Number(contador.textContent);
        const duracao = 800;
        const inicio = performance.now();

        function atualizarNumero(tempoAtual) {

            const progresso = Math.min((tempoAtual - inicio) / duracao, 1);

            const valorAtual = Math.floor(progresso * valorFinal);

            contador.textContent = valorAtual;

            if (progresso < 1) {
                requestAnimationFrame(atualizarNumero);
            } else {
                contador.textContent = valorFinal;
            }

        }

        requestAnimationFrame(atualizarNumero);

    });

};


// OBSERVA QUANDO A SEÇÃO APARECE NA TELA

const secaoNumeros = document.querySelector("#numeros");

if (secaoNumeros) {

    const observarNumeros = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                animarContadores();

                observarNumeros.disconnect();

            }

        });

    });

    observarNumeros.observe(secaoNumeros);

}



// CARROSSEL DAS MEDIADORAS

const slidesMediadoras = document.querySelectorAll(".slide-mediadora");

const botaoAnterior = document.getElementById("anterior-mediadora");
const botaoProximo = document.getElementById("proxima-mediadora");

const contadorMediadora = document.getElementById("contador-mediadora");

let slideAtual = 0;

function mostrarSlide(indice) {

    slidesMediadoras.forEach((slide) => {
        slide.classList.remove("ativo");
    });

    slidesMediadoras[indice].classList.add("ativo");

    contadorMediadora.textContent =
        `0${indice + 1} / 0${slidesMediadoras.length}`;
}

botaoProximo.addEventListener("click", () => {

    slideAtual++;

    if (slideAtual >= slidesMediadoras.length) {
        slideAtual = 0;
    }

    mostrarSlide(slideAtual);

});

botaoAnterior.addEventListener("click", () => {

    slideAtual--;

    if (slideAtual < 0) {
        slideAtual = slidesMediadoras.length - 1;
    }

    mostrarSlide(slideAtual);

});


// CARROSSEL DOS DOSSIÊS LITERÁRIOS

const slidesLivros = document.querySelectorAll(".slide-livro");

const botaoAnteriorLivro = document.getElementById("anterior-livro");
const botaoProximoLivro = document.getElementById("proximo-livro");

const contadorLivro = document.getElementById("contador-livro");

let livroAtual = 0;

function mostrarLivro(indice) {

    slidesLivros.forEach((slide) => {
        slide.classList.remove("ativo");
    });

    slidesLivros[indice].classList.add("ativo");

    contadorLivro.textContent =
        `0${indice + 1} / 0${slidesLivros.length}`;
}

botaoProximoLivro.addEventListener("click", () => {

    livroAtual++;

    if (livroAtual >= slidesLivros.length) {
        livroAtual = 0;
    }

    mostrarLivro(livroAtual);

});

botaoAnteriorLivro.addEventListener("click", () => {

    livroAtual--;

    if (livroAtual < 0) {
        livroAtual = slidesLivros.length - 1;
    }

    mostrarLivro(livroAtual);

});


// CARROSSEL DO ARQUIVO DE LEITURAS

const slidesResenhas = document.querySelectorAll(".slide-resenha");
const botaoAnteriorResenha = document.getElementById("anterior-resenha");
const botaoProximaResenha = document.getElementById("proxima-resenha");
const contadorResenha = document.getElementById("contador-resenha");

let resenhaAtual = 0;

function mostrarResenha(indice) {
    slidesResenhas.forEach((slide) => {
        slide.classList.remove("ativo");
    });

    slidesResenhas[indice].classList.add("ativo");

    contadorResenha.textContent =
        `${String(indice + 1).padStart(2, "0")} / ${String(slidesResenhas.length).padStart(2, "0")}`;
}

botaoProximaResenha.addEventListener("click", () => {
    resenhaAtual++;

    if (resenhaAtual >= slidesResenhas.length) {
        resenhaAtual = 0;
    }

    mostrarResenha(resenhaAtual);
});

botaoAnteriorResenha.addEventListener("click", () => {
    resenhaAtual--;

    if (resenhaAtual < 0) {
        resenhaAtual = slidesResenhas.length - 1;
    }

    mostrarResenha(resenhaAtual);
});



// CARROSSEL DE DEPOIMENTOS

const depoimentos = [
    {
        texto: "Os encontros são maravilhosos, dá para perceber o cuidado e carinho. Estou amando ser parte disso ❤️",
        autor: "— Leitora Eilyn"
    },
    {
        texto: "O clube parece um abraço, é muito bom compartilhar os surtos das reviravoltas com as amigas e amigos que sentem o mesmo que a gente. E as mediadoras são surreais! É cuidado e dedicação em cada detalhe, da divulgação ao acolhimento, dos encontros aos brindes. Animada para as próximas leituras.",
        autor: "— Leitora Raquel"
    },
    {
        texto: "Que alegria fazer parte desse clube! ❤️ Cada encontro, cada leitura e cada troca tornam tudo ainda mais especial. Feliz demais por fazer parte dessa turma maravilhosa! 📚❤️",
        autor: "— Leitora Daiane"
    },
    {
        texto: "Um clube que me fez enxergar os livros de suspense de outra maneira!",
        autor: "— Leitora do Clube"
    }

    // Novos depoimentos podem ser adicionados aqui!
];

   
const botaoAnteriorDepoimento = document.getElementById("anterior");
const botaoProximoDepoimento = document.getElementById("proximo");
const containerDepoimentos = document.querySelector(".depoimentos-container");
const indicadores = document.getElementById("indicadores");

let paginaAtual = 0;

function mostrarDepoimentos() {

    const inicio = paginaAtual * 2;
    const depoimentosAtuais = depoimentos.slice(inicio, inicio + 2);

    containerDepoimentos.innerHTML = "";

    depoimentosAtuais.forEach(depoimento => {

        const cartao = document.createElement("div");
        cartao.classList.add("depoimento");

        cartao.innerHTML = `
            <p>"${depoimento.texto}"</p>
            <span>${depoimento.autor}</span>
        `;

        containerDepoimentos.appendChild(cartao);

    });

    atualizarIndicadores();
}

function atualizarIndicadores() {

    indicadores.innerHTML = "";

    const totalPaginas = Math.ceil(depoimentos.length / 2);

    for (let i = 0; i < totalPaginas; i++) {

        const bolinha = document.createElement("span");

        bolinha.classList.add("indicador-depoimento");

        if (i === paginaAtual) {
            bolinha.classList.add("ativo");
        }

        bolinha.addEventListener("click", () => {
            paginaAtual = i;
            mostrarDepoimentos();
        });

        indicadores.appendChild(bolinha);
    }
}

botaoProximoDepoimento.addEventListener("click", () => {

    const totalPaginas = Math.ceil(depoimentos.length / 2);

    paginaAtual = (paginaAtual + 1) % totalPaginas;

    mostrarDepoimentos();

});

botaoAnteriorDepoimento.addEventListener("click", () => {

    const totalPaginas = Math.ceil(depoimentos.length / 2);

    paginaAtual = (paginaAtual - 1 + totalPaginas) % totalPaginas;

    mostrarDepoimentos();

});

mostrarDepoimentos();
