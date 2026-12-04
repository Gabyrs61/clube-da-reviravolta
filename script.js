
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
