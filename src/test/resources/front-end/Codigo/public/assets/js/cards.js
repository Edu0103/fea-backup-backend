// cards.js - Responsável por criar e renderizar os cards de eventos (compatível)
/*
class CardsManager {
    constructor(opcoes = {}) {
        this.containerId = opcoes.containerId || 'cards';
        this.container = document.getElementById(this.containerId);
        this.limitarCards = opcoes.limitarCards !== undefined ? opcoes.limitarCards : true;
        this.maxCards = opcoes.maxCards || 6;
        
        this.API_URL = this.getApiUrl();
        this.todosOsEventos = [];
        window.todosOsEventos = this.todosOsEventos;
        
        // Expor globalmente
        window.cardsManager = this;
    }
    
    getApiUrl() {
        if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            return 'https://dificuldades-de-acesso-a-cultura.onrender.com';
        }
        return window.location.origin;
    }
    
    async init() {
        try {
            await this.carregarEventos();
            this.renderizar(this.todosOsEventos);
            
            // Escutar eventos de filtro
            document.addEventListener('tagSelecionada', (e) => {
                this.aplicarFiltroTag(e.detail.nomeTag, e.detail.tagId);
            });
            
        } catch (error) {
            console.error('Erro ao inicializar cards:', error);
            await this.usarEventosFallback();
        }
    }
    
    async carregarEventos() {
        const resposta = await fetch(`${this.API_URL}/eventos`);
        if (!resposta.ok) throw new Error('Erro ao buscar eventos');
        this.todosOsEventos = await resposta.json();
        window.todosOsEventos = this.todosOsEventos;
    }
    
    async usarEventosFallback() {
        console.warn('Usando eventos fallback');
        this.todosOsEventos = [
            {
                id: 1,
                titulo: 'Nerd Fest 2026',
                descricao: '3 dias de imersão no universo nerd, com palestras, workshops e cosplay.',
                local: 'Arena Show',
                data: '2026-05-15',
                horaInicio: '10',
                horaFim: '17',
                preco: 30,
                tagIds: [1],
                imagemCapa: 'https://picsum.photos/400/200?random=1'
            }
        ];
        window.todosOsEventos = this.todosOsEventos;
        this.renderizar(this.todosOsEventos);
    }
    
    renderizar(eventos, container = this.container) {
        if (!container) {
            console.error('Container não encontrado:', this.containerId);
            return;
        }
        
        // Limitar quantidade se necessário
        let eventosParaRenderizar = eventos;
        if (this.limitarCards && eventos.length > this.maxCards) {
            eventosParaRenderizar = eventos.slice(0, this.maxCards);
        }
        
        container.innerHTML = this.criarHTML(eventosParaRenderizar);
        
        // Adicionar link de "ver todos" se limitado
        if (this.limitarCards && eventos.length > this.maxCards) {
            this.adicionarBotaoVerTodos(container, eventos.length);
        }
    }
    
    criarHTML(eventos) {
        if (!eventos || eventos.length === 0) {
            return `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-calendar-x display-1 text-white mb-3"></i>
                    <p class="text-white fs-4">Nenhum evento encontrado</p>
                </div>
            `;
        }
        
        return eventos.map(evento => this.criarCardHTML(evento)).join('');
    }
    
    criarCardHTML(evento) {
        const imagem = this.getImagemEvento(evento);
        const precoTexto = evento.preco === 0 || evento.preco === '0' ? 'Gratuito' : `R$ ${parseFloat(evento.preco || 0).toFixed(2)}`;
        const tagsHTML = this.criarTagsHTML(evento);
        const dataFormatada = this.formatarData(evento.data);
        
        return `
            <div class="col-12 col-md-6 col-lg-4 mb-4">
                <div class="card evento-card h-100 position-relative">
                    <div class="card-img-top position-relative" style="height: 200px; overflow: hidden;">
                        <img src="${imagem}" 
                             class="w-100 h-100" 
                             style="object-fit: cover;" 
                             alt="${evento.titulo}"
                             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkV2ZW50bzwvdGV4dD48L3N2Zz4='">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h3 class="card-title h5 mb-2">${evento.titulo || 'Evento sem título'}</h3>
                        <p class="card-text flex-grow-1 mb-2" style="font-size: 0.9rem; min-height: 40px;">
                            ${(evento.descricao || '').substring(0, 100)}${evento.descricao && evento.descricao.length > 100 ? '...' : ''}
                        </p>
                        
                        <div class="card-tags mb-3">
                            ${tagsHTML || '<span class="text-muted" style="font-size: 0.8rem;">Sem tags</span>'}
                        </div>
                        
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div>
                                    <small class="text-muted d-block">
                                        <i class="bi bi-calendar-event me-1"></i>${dataFormatada}
                                    </small>
                                    <small class="text-muted">
                                        <i class="bi bi-clock me-1"></i>${evento.horaInicio || '?'}h - ${evento.horaFim || '?'}h
                                    </small>
                                </div>
                                <span class="badge ${precoTexto === 'Gratuito' ? 'bg-success' : 'bg-primary'} fs-6">
                                    ${precoTexto}
                                </span>
                            </div>
                            <small class="text-muted d-block">
                                <i class="bi bi-geo-alt me-1"></i>${evento.local || 'Local não informado'}
                            </small>
                        </div>
                        
                        <a href="../evento/evento.html?id=${evento.id}" class="stretched-link"></a>
                    </div>
                </div>
            </div>
        `;
    }
    
    getImagemEvento(evento) {
    let imagem = '';
    
    // Verifica todas as fontes possíveis de imagem
    const possiveisImagens = [
        evento.imagemCapa,
        evento.imagemCard,
        ...(evento.imagens || []),
        evento.banner,
        evento.foto
    ].filter(img => img && img.trim() !== '');
    
    // Pega a primeira imagem válida
    imagem = possiveisImagens[0];
    
    // Se não tem imagem, retorna placeholder
    if (!imagem) {
        return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkV2ZW50bzwvdGV4dD48L3N2Zz4=';
    }
    
    // Normaliza a string
    imagem = imagem.trim();
    
    // Se já é uma URL completa ou data URL, retorna como está
    if (imagem.startsWith('http') || imagem.startsWith('data:')) {
        return imagem;
    }
    
    // Se começa com /, é caminho absoluto do site
    if (imagem.startsWith('/')) {
        return imagem;
    }
    
    // Remove prefixos comuns
    const prefixosParaRemover = [
        './assets/images/',
        './assets/',
        'assets/images/',
        'assets/',
        'images/',
        '../',
        './'
    ];
    
    for (const prefixo of prefixosParaRemover) {
        if (imagem.startsWith(prefixo)) {
            imagem = imagem.substring(prefixo.length);
            break;
        }
    }
    
    // Agora constrói o caminho correto (2 níveis acima de modulos/index/)
    return `../../assets/images/${imagem}`;
}
    
    criarTagsHTML(evento) {
        const tagIds = evento.tagIds || [];
        return tagIds.map(tagId => {
            const tag = window.obterTagPorId ? window.obterTagPorId(tagId) : null;
            return tag ? `<span class="badge bg-secondary me-1 mb-1" style="font-size: 0.7em;">${tag.nome}</span>` : '';
        }).filter(Boolean).join('');
    }
    
    formatarData(dataString) {
        if (!dataString) return 'Data não informada';
        try {
            const data = new Date(dataString);
            return isNaN(data.getTime()) ? dataString : data.toLocaleDateString('pt-BR');
        } catch {
            return dataString;
        }
    }
    
    adicionarBotaoVerTodos(container, totalEventos) {
        const verTodosHTML = `
            <div class="col-12 text-center mt-4">
                <a href="../pesquisa-eventos/pesquisa-eventos.html" class="btn btn-primary btn-lg">
                    Ver todos os ${totalEventos} eventos <i class="bi bi-arrow-right"></i>
                </a>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', verTodosHTML);
    }
    
    aplicarFiltroTag(nomeTag, tagId) {
        let eventosFiltrados;
        
        if (nomeTag === 'Todos' || !tagId) {
            eventosFiltrados = this.todosOsEventos;
        } else {
            eventosFiltrados = this.todosOsEventos.filter(evento => {
                const tagIds = evento.tagIds || [];
                return tagIds.map(String).includes(String(tagId));
            });
        }
        
        this.renderizar(eventosFiltrados);
    }
    
    // Métodos públicos
    filtrarPorTexto(texto) {
        const termo = texto.toLowerCase().trim();
        if (!termo) return this.renderizar(this.todosOsEventos);
        
        const filtrados = this.todosOsEventos.filter(evento =>
            evento.titulo?.toLowerCase().includes(termo) ||
            evento.descricao?.toLowerCase().includes(termo) ||
            evento.local?.toLowerCase().includes(termo)
        );
        
        this.renderizar(filtrados);
    }
    
    filtrarPorCategoria(categoriaId) {
        if (!categoriaId) return this.renderizar(this.todosOsEventos);
        
        const filtrados = this.todosOsEventos.filter(evento =>
            String(evento.categoriaId) === String(categoriaId)
        );
        
        this.renderizar(filtrados);
    }
}

// Inicialização para página principal
document.addEventListener('DOMContentLoaded', () => {
    // Só inicializar na página principal (não na página de pesquisa)
    if (document.getElementById('cards') && !window.location.pathname.includes('pesquisa-eventos')) {
        const cardsManager = new CardsManager({
            containerId: 'cards',
            limitarCards: true,
            maxCards: 6
        });
        cardsManager.init();
    }
});

// Funções auxiliares globais
window.obterTagPorId = function(id) {
    return window.todasAsTags ? window.todasAsTags.find(tag => String(tag.id) === String(id)) : null;
};*/