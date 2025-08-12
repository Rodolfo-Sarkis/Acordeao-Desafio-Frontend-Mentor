const botoes = document.querySelectorAll('.botao');

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const pergunta = this.parentElement;
        const resposta = pergunta.nextElementSibling;
        const isOpen = pergunta.classList.contains('open');

        if (isOpen) {
            pergunta.classList.remove('open');
            this.src = 'images/icon-plus.svg';
            this.alt = 'botao';
            resposta.style.display = 'none';
        } else {
            pergunta.classList.add('open');
            this.src = 'images/icon-minus.svg';
            this.alt = 'botao aberto';
            resposta.style.display = 'block';
        }
    })
})