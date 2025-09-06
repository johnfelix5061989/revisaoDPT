document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.topic-card');
    const modals = document.querySelectorAll('.modal-container');
    const closeButtons = document.querySelectorAll('.modal-close-btn');

    // Função para abrir o modal
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            // Adiciona a classe 'active' para exibir o modal
            modal.classList.add('active'); 
            // Bloqueia o scroll do body
            document.body.style.overflow = 'hidden';
        }
    };

    // Função para fechar todos os modais
    const closeModal = () => {
        modals.forEach(modal => {
            // Remove a classe 'active' para ocultar o modal
            modal.classList.remove('active');
        });
        // Restaura o scroll do body
        document.body.style.overflow = '';
    };

    // Adicionar evento de clique para cada card
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const modalId = card.getAttribute('data-modal-target');
            openModal(modalId);
        });
    });

    // Adicionar evento de clique para os botões de fechar
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });
    
    // Adicionar evento de clique para fechar ao clicar fora do conteúdo
    modals.forEach(modal => {
        modal.addEventListener('click', (event) => {
            // Se o clique foi no container do modal (fundo), fecha o modal
            if (event.target === modal) {
                closeModal();
            }
        });
    });

    // Adicionar evento para fechar com a tecla 'Escape'
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});