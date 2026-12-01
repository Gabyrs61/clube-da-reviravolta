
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

    // Se o encontro deste mês já passou,
    // calcula o último domingo do próximo mês.

    if (proximoEncontro <= agora) {

        proximoEncontro = calcularUltimoDomingo(
            agora.getFullYear(),
            agora.getMonth() + 1
        );

    }

    return proximoEncontro;
}


// FUNÇÃO DO CONTADOR

function atualizarContador() {

    const agora = new Date();

    const proximoEncontro = calcularProximoEncontro();

    const diferenca = proximoEncontro - agora;


    // CALCULA DIAS, HORAS, MINUTOS E SEGUNDOS

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);

    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);

    const segundos = Math.floor((diferenca / 1000) % 60);


    // ATUALIZA OS NÚMEROS NO HTML

    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent = horas;

    document.getElementById("minutos").textContent = minutos;

    document.getElementById("segundos").textContent = segundos;

}


// ATUALIZA O CONTADOR A CADA SEGUNDO

atualizarContador();

setInterval(atualizarContador, 1000);
