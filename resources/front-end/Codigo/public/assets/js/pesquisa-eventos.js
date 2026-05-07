// pesquisa-eventos.js - Atualizado para usar os novos componentes
/*
const searchInput = document.getElementById('pesquisa');
let cards = [];
let categoriaSelecionada = null;

// Configuração da API
let API_URL = '';
if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
} else {
    API_URL = window.location.origin;
}

function obterTermoPesquisaDaURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('q');
}

function aplicarPesquisaInicial() {
    const termoPesquisa = obterTermoPesquisaDaURL();
    if (termoPesquisa && searchInput) {
        searchInput.value = termoPesquisa;
        aplicarFiltros();
    }
}

// Carregar categorias
fetch(`${API_URL}/categorias`)
    .then(res => res.json())
    .then(data => {
        renderizarCategorias(data);
        configurarFiltrosCategoria();
    })
    .catch(error => {
        console.error('Erro ao carregar categorias:', error);
        renderizarCategoriasFallback();
    });

function renderizarCategorias(categorias) {
    const container = document.getElementById('lista-categorias');
    if (!container) return;
    
    let html = '<button type="button" class="btn btn-outline-light btn-secondary p-3 m-1 fw-bold filtro active" data-id="">TODAS</button>';
    
    categorias.forEach(categoria => {
        html += `<button type="button" class="btn btn-outline-light btn-secondary p-3 m-1 fw-bold filtro" data-id="${categoria.id}">
                    <span class="text-dark">${categoria.nome}</span>
                 </button>`;
    });
    
    container.innerHTML = html;
}

function renderizarCategoriasFallback() {
    const container = document.getElementById('lista-categorias');
    if (!container) return;
    
    const categoriasFallback = [
        { id: 1, nome: 'Música' },
        { id: 2, nome: 'Esportes' },
        { id: 3, nome: 'Arte' },
        { id: 4, nome: 'Tecnologia' },
        { id: 5, nome: 'Gastronomia' }
    ];
    
    renderizarCategorias(categoriasFallback);
    configurarFiltrosCategoria();
}

function configurarFiltrosCategoria() {
    const botoes = document.querySelectorAll(".filtro");
    botoes.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id || '';
            categoriaSelecionada = id === '' ? null : id;
            
            botoes.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            aplicarFiltros();
        });
    });
}

async function carregarEventos() {
    try {
        const resposta = await fetch(`${API_URL}/eventos`);
        if (!resposta.ok) throw new Error('Erro ao carregar eventos');
        cards = await resposta.json();
        
        // Se os cardsManager existir, atualize-o
        if (window.cardsManager) {
            window.cardsManager.todosOsEventos = cards;
            window.todosOsEventos = cards;
        }
        
        aplicarFiltros();
        aplicarPesquisaInicial();
        
    } catch (error) {
        console.error('Erro ao carregar eventos:', error);
        exibirErroCarregamento();
    }
}

function aplicarFiltros() {
    let eventosFiltrados = cards || [];
    
    // Filtrar por categoria
    if (categoriaSelecionada) {
        eventosFiltrados = eventosFiltrados.filter(ev => 
            String(ev.categoriaId) === String(categoriaSelecionada)
        );
    }
    
    // Filtrar por tag (se tagsManager estiver ativo)
    if (window.filtrosManager && window.filtrosManager.getTagIdAtiva()) {
        const tagIdAtiva = window.filtrosManager.getTagIdAtiva();
        if (tagIdAtiva) {
            eventosFiltrados = eventosFiltrados.filter(evento => {
                const tagIds = evento.tagIds || [];
                return tagIds.map(String).includes(String(tagIdAtiva));
            });
        }
    }
    
    // Filtrar por texto de pesquisa
    if (searchInput && searchInput.value.trim()) {
        const valor = searchInput.value.toLowerCase().trim();
        eventosFiltrados = eventosFiltrados.filter(ev => 
            ev.titulo?.toLowerCase().includes(valor) ||
            ev.descricao?.toLowerCase().includes(valor) ||
            ev.local?.toLowerCase().includes(valor)
        );
    }
    
    exibirEventos(eventosFiltrados);
}

function exibirEventos(data){
    const container = document.getElementById('cards');
    if (!container) return;
    
    if (data.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-search display-1 text-light"></i>
                <h3 class="mt-3 text-light">Nenhum evento encontrado</h3>
                <p class="text-light">Tente alterar os filtros ou termos de pesquisa.</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    data.forEach(dados => {
        const imagem = obterImagemEvento(dados);
        const precoTexto = dados.preco === 0 || dados.preco === '0' ? 'Gratuito' : `R$ ${parseFloat(dados.preco || 0).toFixed(2)}`;
        const dataFormatada = formatarData(dados.data);
        
        html += `
            <div class="col-12 col-md-6 col-lg-4 mb-4">
                <div class="card evento-card h-100 position-relative">
                    <div class="card-img-top position-relative" style="height: 200px; overflow: hidden;">
                        <img src="${imagem}" 
                             class="w-100 h-100" 
                             style="object-fit: cover;" 
                             alt="${dados.titulo}"
                             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcrialLCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkV2ZW50bzwvdGV4dD48L3N2Zz4='">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h3 class="card-title h5 mb-2">${dados.titulo || 'Evento sem título'}</h3>
                        <p class="card-text flex-grow-1 mb-2" style="font-size: 0.9rem; min-height: 40px;">
                            ${(dados.descricao || '').substring(0, 100)}${dados.descricao && dados.descricao.length > 100 ? '...' : ''}
                        </p>
                        
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div>
                                    <small class="text-muted d-block">
                                        <i class="bi bi-calendar-event me-1"></i>${dataFormatada}
                                    </small>
                                    <small class="text-muted">
                                        <i class="bi bi-clock me-1"></i>${dados.horaInicio || '?'}h - ${dados.horaFim || '?'}h
                                    </small>
                                </div>
                                <span class="badge ${precoTexto === 'Gratuito' ? 'bg-success' : 'bg-primary'} fs-6">
                                    ${precoTexto}
                                </span>
                            </div>
                            <small class="text-muted d-block">
                                <i class="bi bi-geo-alt me-1"></i>${dados.local || 'Local não informado'}
                            </small>
                        </div>
                        
                        <a href="../evento/evento.html?id=${dados.id}" class="stretched-link"></a>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function obterImagemEvento(evento) {
    if (evento.imagemCapa && evento.imagemCapa.trim() !== '') return evento.imagemCapa;
    if (evento.imagens && evento.imagens.length > 0 && evento.imagens[0].trim() !== '') return evento.imagens[0];
    if (evento.imagemCard && evento.imagemCard.trim() !== '') return evento.imagemCard;
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNzE0NDkxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkV2ZW50bzwvdGV4dD48L3N2Zz4=';
}

function formatarData(dataString) {
    if (!dataString) return 'Data não informada';
    try {
        const data = new Date(dataString);
        return isNaN(data.getTime()) ? dataString : data.toLocaleDateString('pt-BR');
    } catch {
        return dataString;
    }
}

function exibirErroCarregamento() {
    const container = document.getElementById('cards');
    if (!container) return;
    
    container.innerHTML = `
        <div class="col-12 text-center py-5">
            <i class="bi bi-exclamation-triangle display-1 text-warning mb-3"></i>
            <h3 class="mt-3 text-light">Erro ao carregar eventos</h3>
            <p class="text-light">Tente recarregar a página ou volte mais tarde.</p>
            <button onclick="location.reload()" class="btn btn-primary mt-3">
                <i class="bi bi-arrow-clockwise"></i> Recarregar
            </button>
        </div>
    `;
}

// Configurar pesquisa em tempo real
if (searchInput) {
    searchInput.addEventListener("input", aplicarFiltros);
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    carregarEventos();
    
    // Integrar com filtros de tags se existirem
    if (document.querySelector('.tags-wrapper')) {
        document.addEventListener('tagSelecionada', aplicarFiltros);
    }
});*/