function atualizarRelogioDaVida() {
    const dataNascimento = new Date('2009-12-16T00:00:00');
    const agora = new Date();
    const diferencaEmMili = agora - dataNascimento;

    // Converte milissegundos para os diferentes formatos
    const segundos = Math.floor(diferencaEmMili / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);

    // Cálculos mais precisos para anos e meses
    const anos = Math.floor(dias / 365.25);
    const meses = Math.floor((dias % 365.25) / 30.44); // Média de dias por mês

    // Exibe os valores na tela
    document.getElementById('anos').textContent = anos;
    document.getElementById('meses').textContent = meses;
    document.getElementById('dias').textContent = dias;
    document.getElementById('horas').textContent = horas % 24;
    document.getElementById('minutos').textContent = minutos % 60;
    document.getElementById('segundos').textContent = segundos % 60;
}

// Chama a função a cada segundo para atualizar o relógio
setInterval(atualizarRelogioDaVida, 1000);

// Chama a função uma vez ao carregar a página para evitar o atraso inicial
atualizarRelogioDaVida();
