// script.js
document.addEventListener('DOMContentLoaded', () => {
    const botoes = document.querySelectorAll('.btn-proximo');

    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            const proximoPasso = botao.getAttribute('data-proximo');
            
            // Esconde todos os passos
            document.querySelectorAll('.passo').forEach(passo => {
                passo.classList.remove('ativo');
            });
            
            // Mostra o próximo passo
            const proximoElemento = document.getElementById(`passo-${proximoPasso}`);
            if (proximoElemento) {
                proximoElemento.classList.add('ativo');
            }
        });
    });
});