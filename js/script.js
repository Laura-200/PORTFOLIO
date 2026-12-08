/* Encontrando a rosa na página */
const rosa = document.querySelector('.rosa-santa');

/* Observando quando a rosa aparece na tela */
if (rosa) {

    // Criando um observador para verificar quando um elemento aparece na tela
    const observador = new IntersectionObserver((entradas) => {

        // Percorrendo cada elemento observado para verificar sua visibilidade
        entradas.forEach((entrada) => {

            /* Verificando se a rosa está visível */
            if (entrada.isIntersecting) {

                /* Fazendo a rosa aparecer */
                rosa.classList.add('aparecer');

                /* Parando de observar depois que ela aparece */
                observador.unobserve(rosa);

            }

        });

    });

    /* Começando a observar a rosa */
    observador.observe(rosa);

}

/* Encontrando a borboleta e a foto de perfil */
const borboleta = document.querySelector('.borboleta');
const borboletaPousada = document.querySelector('.borboleta-pousada');

/* Esperando a primeira animação terminar */
if (borboleta && borboletaPousada) {

    borboleta.addEventListener('animationend', () => {

        /* Fazendo a borboleta pousada aparecer */
        borboletaPousada.classList.add('apareceu');

    });

}

/* Encontrando o botão de impressão */
const botaoImprimir = document.querySelector('#botao-imprimir');

/* Abrindo a janela de impressão do navegador */
if (botaoImprimir) {

    botaoImprimir.addEventListener('click', () => {

        /* Permitindo imprimir ou salvar o portfólio em PDF */
        window.print();

    });

}