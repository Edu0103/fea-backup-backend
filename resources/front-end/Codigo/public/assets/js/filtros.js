// filtros.js - Responsável pelo carrossel de tags/filtros (modular)
/*
class FiltrosManager {
    constructor() {
        this.tagsWrapper = document.querySelector('.tags-wrapper'); 
        this.tagsScroller = document.querySelector('.tags-scroller');
        this.prevTagButton = document.querySelector('.scroll-button.prev-tag');
        this.nextTagButton = document.querySelector('.scroll-button.next-tag');
        
        this.API_URL = this.getApiUrl();
        this.todasAsTags = [];
        this.tagAtiva = 'Todos';
        
        // Expor globalmente
        window.todasAsTags = this.todasAsTags;
        window.filtrosManager = this;
    }
    
    getApiUrl() {
        
        if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            return 'https://dificuldades-de-acesso-a-cultura.onrender.com';
        }
        return window.location.origin;
    }
    
    async init() {
        try {
            await this.carregarTags();
            this.renderizarTags();
            this.configurarScrollTags();
            this.configurarEventosTags();
            
            // Dispara evento customizado quando as tags estiverem carregadas
            document.dispatchEvent(new CustomEvent('tagsCarregadas', { 
                detail: { tags: this.todasAsTags } 
            }));
            
        } catch (error) {
            console.error('Erro ao inicializar filtros:', error);
            await this.usarTagsFallback();
        }
    }
    
    async carregarTags() {
        const resposta = await fetch(`${this.API_URL}/tags`);
        if (!resposta.ok) throw new Error('Erro ao buscar tags');
        this.todasAsTags = await resposta.json();
        window.todasAsTags = this.todasAsTags; // Atualiza global
    }
    
    async usarTagsFallback() {
        console.warn('Usando tags fallback');
        this.todasAsTags = [
            { id: 1, nome: 'Música' },
            { id: 2, nome: 'Esportes' },
            { id: 3, nome: 'Arte' },
            { id: 4, nome: 'Tecnologia' },
            { id: 5, nome: 'Gastronomia' },
            { id: 6, nome: 'Educação' }
        ];
        window.todasAsTags = this.todasAsTags;
        this.renderizarTags();
        this.configurarScrollTags();
        this.configurarEventosTags();
    }
    
    renderizarTags() {
        if (!this.tagsWrapper || !this.todasAsTags.length) {
            console.warn('Não foi possível renderizar tags');
            return;
        }
        
        this.tagsWrapper.innerHTML = '';
        
        // Botão "Todos"
        this.criarBotaoTag('Todos', 'TODOS', true);
        
        // Botões para cada tag
        this.todasAsTags.forEach(tag => {
            this.criarBotaoTag(tag.nome, tag.nome.toUpperCase(), false, tag.id);
        });
    }
    
    criarBotaoTag(nomeTag, texto, ativo = false, tagId = null) {
        const button = document.createElement('button');
        button.className = `tag-button ${ativo ? 'active' : ''}`;
        button.setAttribute('data-tag', nomeTag);
        if (tagId) button.setAttribute('data-tag-id', tagId);
        button.textContent = texto;
        button.addEventListener('click', () => this.filtrarPorTag(nomeTag, tagId));
        this.tagsWrapper.appendChild(button);
    }
    
    filtrarPorTag(nomeTag, tagId = null) {
        this.tagAtiva = nomeTag;
        
        // Atualizar UI
        this.tagsWrapper.querySelectorAll('.tag-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const clickedButton = this.tagsWrapper.querySelector(`[data-tag="${nomeTag}"]`);
        if (clickedButton) clickedButton.classList.add('active');
        
        // Disparar evento para outros componentes
        const event = new CustomEvent('tagSelecionada', { 
            detail: { nomeTag, tagId } 
        });
        document.dispatchEvent(event);
        
        // Para compatibilidade com código legado
        if (typeof window.onTagSelecionada === 'function') {
            window.onTagSelecionada(nomeTag, tagId);
        }
    }
    
    configurarScrollTags() {
        if (!this.tagsScroller || !this.prevTagButton || !this.nextTagButton) return;
        
        const scrollAmount = 300;
        
        this.nextTagButton.addEventListener('click', () => {
            this.tagsScroller.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
        
        this.prevTagButton.addEventListener('click', () => {
            this.tagsScroller.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        this.atualizarBotoesScroll();
        this.tagsScroller.addEventListener('scroll', () => this.atualizarBotoesScroll());
        window.addEventListener('resize', () => this.atualizarBotoesScroll());
    }
    
    atualizarBotoesScroll() {
        if (!this.tagsScroller || !this.prevTagButton || !this.nextTagButton) return;
        
        const maxScrollLeft = this.tagsScroller.scrollWidth - this.tagsScroller.clientWidth;
        this.prevTagButton.style.visibility = this.tagsScroller.scrollLeft > 0 ? 'visible' : 'hidden';
        this.nextTagButton.style.visibility = this.tagsScroller.scrollLeft < maxScrollLeft ? 'visible' : 'hidden';
    }
    
    configurarEventosTags() {
        // Já configurado nos botões individualmente
    }
    
    // Métodos públicos
    getTagAtiva() {
        return this.tagAtiva;
    }
    
    getTagIdAtiva() {
        const button = this.tagsWrapper.querySelector('.tag-button.active');
        return button ? button.dataset.tagId : null;
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Só inicializar se existirem os elementos do carrossel
    if (document.querySelector('.tags-wrapper')) {
        const filtrosManager = new FiltrosManager();
        filtrosManager.init();
    }
});*/