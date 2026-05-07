// Configuração da API
/*let API_URL = '';


if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
} else {
    API_URL = window.location.origin;
}

function obterIdEventoDaURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function carregarEvento() {
    const eventoId = obterIdEventoDaURL();
    
    if (!eventoId) {
        alert('Evento não encontrado!');
        window.location.href = 'index.html';
        return;
    }

    try {
        const responseEvento = await fetch(`${API_URL}/eventos/${eventoId}`);
        if (!responseEvento.ok) throw new Error('Evento não encontrado');
        
        const evento = await responseEvento.json();
        
        const responseCategorias = await fetch(`${API_URL}/categorias`);
        const categorias = await responseCategorias.json();
        
        const responseTags = await fetch(`${API_URL}/tags`);
        const tags = await responseTags.json();
        
        preencherPaginaEvento(evento, categorias, tags);
        
    } catch (error) {
        console.error('Erro ao carregar evento:', error);
        alert('Erro ao carregar evento!');
        window.location.href = 'index.html';
    }
}

function formatarDescricao(descricao) {
    if (!descricao) return 'Descrição não disponível';
    
    // Converte quebras de linha (\n) para <br>
    // Também converte múltiplas quebras de linha para múltiplos <br>
    let formatted = descricao
        .replace(/\r\n/g, '<br>')  // Windows
        .replace(/\n/g, '<br>')    // Unix/Linux/Mac
        .replace(/\r/g, '<br>');   // Mac antigo
    
    // Adiciona parágrafos para múltiplas quebras de linha
    formatted = formatted.replace(/(<br>\s*){3,}/g, '</p><p>');
    
    // Envolve em parágrafo se não estiver já
    if (!formatted.startsWith('<p>') && !formatted.includes('</p>')) {
        formatted = `<p>${formatted}</p>`;
    }
    
    return formatted;
}

async function preencherPaginaEvento(evento, categorias, tags) {
    // Preencher informações básicas
    document.getElementById('evento-titulo').textContent = evento.titulo || 'Título não informado';

    const descricaoElement = document.getElementById('evento-descricao');
    if (evento.descricao) {
        // Formata a descrição com quebras de linha e links
        let descricaoFormatada = formatarDescricao(evento.descricao);
        descricaoFormatada = formatarLinks(descricaoFormatada);
        descricaoElement.innerHTML = descricaoFormatada;
    } else {
        descricaoElement.textContent = 'Descrição não disponível';
    }
    
    document.getElementById('evento-data').textContent = formatarData(evento.data);
    document.getElementById('evento-horario').textContent = formatarHorario(evento.horaInicio, evento.horaFim);
    document.getElementById('evento-local').textContent = evento.local || 'Local não informado';
    
    const categoria = categorias.find(cat => cat.id == evento.categoriaId);
    document.getElementById('evento-categoria').textContent = categoria ? categoria.nome : 'Categoria não informada';
    
    const precoElement = document.getElementById('evento-preco');
    if (evento.preco === 0 || evento.preco === null) {
        precoElement.textContent = "Gratuito";
        precoElement.classList.add('gratuito');
    } else {
        precoElement.textContent = `R$ ${evento.preco.toFixed(2)}`;
        precoElement.classList.remove('gratuito');
    }
    
    // CORREÇÃO AQUI: Usar imagemCapa em vez de imagemCard
    const imagemElement = document.getElementById('evento-imagem');
    if (evento.imagemCapa) {
        // Verifica se é base64 ou URL
        if (evento.imagemCapa.startsWith('data:') || evento.imagemCapa.startsWith('http')) {
            imagemElement.src = evento.imagemCapa;
        } else {
            // Se não começar com data: ou http, assume que é um caminho relativo
            imagemElement.src = `../../${evento.imagemCapa}`;
        }
        imagemElement.alt = evento.titulo;
        
        // Adiciona tratamento de erro para a imagem
        imagemElement.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBkbyBFdmVudG88L3RleHQ+PC9zdmc+';
            this.alt = 'Imagem do evento não carregada';
        };
    } else if (evento.imagens && evento.imagens.length > 0) {
        // Fallback para a primeira imagem da galeria
        const primeiraImagem = evento.imagens[0];
        if (primeiraImagem && primeiraImagem.trim() !== '') {
            if (primeiraImagem.startsWith('data:') || primeiraImagem.startsWith('http')) {
                imagemElement.src = primeiraImagem;
            } else {
                imagemElement.src = `../../${primeiraImagem}`;
            }
            imagemElement.alt = evento.titulo;
            
            imagemElement.onerror = function() {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBkbyBFdmVudG88L3RleHQ+PC9zdmc+';
                this.alt = 'Imagem do evento não carregada';
            };
        } else {
            imagemElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlNlbSBJbWFnZW08L3RleHQ+PC9zdmc+';
            imagemElement.alt = 'Imagem do evento não disponível';
        }
    } else {
        imagemElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlNlbSBJbWFnZW08L3RleHQ+PC9zdmc+';
        imagemElement.alt = 'Imagem do evento não disponível';
    }

    await carregarInformacoesCriador(evento);
    await carregarInformacoesCriadorOtimizado(evento);
    
    // Preencher tags
    const tagsContainer = document.getElementById('evento-tags');
    tagsContainer.innerHTML = '';
    
    if (evento.tagIds && evento.tagIds.length > 0) {
        evento.tagIds.forEach(tagId => {
            const tag = tags.find(t => t.id == tagId);
            if (tag) {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = tag.nome;
                tagsContainer.appendChild(tagElement);
            }
        });
    } else {
        tagsContainer.innerHTML = '<span class="tag">Sem tags</span>';
    }
    
    // Preencher galeria - CORREÇÃO AQUI: Verificar múltiplos arrays de imagens
    const galeriaContainer = document.getElementById('evento-galeria');
    galeriaContainer.innerHTML = '';
    
    // Juntar todas as imagens disponíveis: banners + galeria
    let todasImagens = [];
    
    // Adicionar banners se existirem
    if (evento.banners && evento.banners.length > 0) {
        todasImagens = todasImagens.concat(evento.banners);
    }
    
    // Adicionar imagens da galeria se existirem
    if (evento.imagens && evento.imagens.length > 0) {
        todasImagens = todasImagens.concat(evento.imagens);
    }
    
    // Remover duplicatas e valores vazios
    todasImagens = todasImagens.filter((img, index, self) => 
        img && img.trim() !== '' && self.indexOf(img) === index
    );
    
    if (todasImagens.length > 0) {
        todasImagens.forEach((imagemUrl, index) => {
            const imgElement = document.createElement('img');
            imgElement.className = 'galeria-imagem';
            
            // Verificar se é base64 ou URL
            if (imagemUrl.startsWith('data:') || imagemUrl.startsWith('http')) {
                imgElement.src = imagemUrl;
            } else {
                // Se não começar com data: ou http, assume que é um caminho relativo
                imgElement.src = `../../${imagemUrl}`;
            }
            
            imgElement.alt = `Imagem ${index + 1} do evento ${evento.titulo}`;
            
            // Adicionar tratamento de erro
            imgElement.onerror = function() {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iI0ZGRkZGRiIgdGV4tC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbTwvdGV4dD48L3N2Zz4=';
                this.alt = 'Imagem não carregada';
            };
            
            imgElement.onclick = () => abrirImagemModal(imagemUrl);
            galeriaContainer.appendChild(imgElement);
        });
    } else {
        galeriaContainer.innerHTML = '<p>Nenhuma imagem adicional disponível</p>';
    }
    
    // Verificar se usuário é criador do evento
    const ehCriador = await verificarSeECriador(evento);
    if (ehCriador) {
        mostrarBotoesCriador();
    }
    
    // Configurar botões de ação
    configurarBotoesAcao(evento);
}

function formatarData(dataString) {
    if (!dataString) return 'Data não informada';
    
    try {
        const data = new Date(dataString);
        if (isNaN(data.getTime())) {
            return dataString;
        }
        return data.toLocaleDateString('pt-BR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        return dataString;
    }
}

function formatarHorario(horaInicio, horaFim) {
    if (!horaInicio && !horaFim) return 'Horário não informado';
    
    const inicio = horaInicio ? `${horaInicio.toString().padStart(2, '0')}:00` : '--:--';
    const fim = horaFim ? `${horaFim.toString().padStart(2, '0')}:00` : '--:--';
    
    return `${inicio} - ${fim}`;
}

function configurarBotoesAcao(evento) {
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    const btnFavorito = document.querySelector('.btn-favorito');
    const btnCompartilhar = document.querySelector('.btn-compartilhar');
    
    btnCompartilhar.addEventListener('click', () => compartilharEvento(evento));
    
    if (usuarioCorrente && usuarioCorrente.id) {
        btnFavorito.addEventListener('click', () => toggleFavorito(evento));
        btnFavorito.disabled = false;
        btnFavorito.title = "Favoritar evento";
        
        verificarFavorito(evento.id).then(ehFavorito => {
            atualizarBotaoFavorito(btnFavorito, ehFavorito);
        });
    } else {
        btnFavorito.disabled = true;
        btnFavorito.title = "Faça login para favoritar eventos";
        btnFavorito.style.opacity = "0.6";
        btnFavorito.style.cursor = "not-allowed";
        
        btnFavorito.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Você precisa estar logado para favoritar eventos!');
            window.location.href = '../login/login.html';
        });
    }
}

async function verificarFavorito(eventoId) {
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    
    if (!usuarioCorrente) {
        return false;
    }
    
    try {
        const response = await fetch(`${API_URL}/favoritos`);
        const favoritos = await response.json();
        
        return favoritos.some(f => 
            f.usuarioId == usuarioCorrente.id && f.eventoId == eventoId.toString()
        );
    } catch (error) {
        console.error('Erro ao verificar favorito:', error);
        return false;
    }
}

async function toggleFavorito(evento) {
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    
    if (!usuarioCorrente) {
        alert('Você precisa estar logado para favoritar eventos!');
        window.location.href = '../login/login.html';
        return;
    }
    
    try {
        const responseFavoritos = await fetch(`${API_URL}/favoritos`);
        const favoritos = await responseFavoritos.json();
        
        const favoritoExistente = favoritos.find(f => 
            f.usuarioId == usuarioCorrente.id && f.eventoId == evento.id
        );
        
        const btnFavorito = document.querySelector('.btn-favorito');
        
        if (favoritoExistente) {
            await fetch(`${API_URL}/favoritos/${favoritoExistente.id}`, {
                method: 'DELETE'
            });
            atualizarBotaoFavorito(btnFavorito, false);
            alert('Evento removido dos favoritos!');
        } else {
            const novoFavorito = {
                id: Date.now().toString(),
                usuarioId: usuarioCorrente.id.toString(),
                eventoId: evento.id.toString()
            };
            
            await fetch(`${API_URL}/favoritos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(novoFavorito)
            });
            
            atualizarBotaoFavorito(btnFavorito, true);
            alert('Evento adicionado aos favoritos!');
        }
    } catch (error) {
        console.error('Erro ao favoritar evento:', error);
        alert('Erro ao favoritar evento!');
    }
}

function atualizarBotaoFavorito(botao, ehFavorito) {
    const icon = botao.querySelector('i');
    const text = botao.querySelector('span') || document.createElement('span');
    
    if (ehFavorito) {
        icon.className = 'bi bi-heart-fill';
        text.textContent = ' Favoritado';
        botao.style.backgroundColor = '#e74c3c';
    } else {
        icon.className = 'bi bi-heart';
        text.textContent = ' Favoritar';
        botao.style.backgroundColor = '';
    }
    
    if (!botao.contains(text)) {
        botao.appendChild(text);
    }
}

function compartilharEvento(evento) {
    const url = window.location.href;
    const texto = `Confira este evento: ${evento.titulo}`;
    
    if (navigator.share) {
        navigator.share({
            title: evento.titulo,
            text: texto,
            url: url
        });
    } else {
        navigator.clipboard.writeText(`${texto} - ${url}`).then(() => {
            alert('Link do evento copiado para a área de transferência!');
        }).catch(() => {
            const tempInput = document.createElement('input');
            tempInput.value = `${texto} - ${url}`;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            alert('Link do evento copiado para a área de transferência!');
        });
    }
}

function abrirImagemModal(src) {
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.zIndex = '1000';
    
    const img = document.createElement('img');
    
    // Verificar se é base64 ou URL
    if (src.startsWith('data:') || src.startsWith('http')) {
        img.src = src;
    } else {
        img.src = `../../${src}`;
    }
    
    img.style.maxWidth = '90%';
    img.style.maxHeight = '90%';
    img.style.objectFit = 'contain';
    
    // Adicionar tratamento de erro
    img.onerror = function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuw6NvIGRpc3BvbsOtdmVsPC90ZXh0Pjwvc3ZnPg==';
        this.alt = 'Imagem não disponível';
    };
    
    modal.appendChild(img);
    modal.onclick = () => document.body.removeChild(modal);
    
    document.body.appendChild(modal);
}

document.addEventListener('DOMContentLoaded', async function() {
    await carregarEvento();
});

async function verificarSeECriador(evento) {
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    
    if (!usuarioCorrente) {
        return false;
    }
    
    try {
        const responsePerfis = await fetch(`${API_URL}/perfis`);
        const perfis = await responsePerfis.json();
        
        const perfilUsuario = perfis.find(p => p.usuarioId == usuarioCorrente.id);
        
        if (!perfilUsuario) {
            return false;
        }
        
        return evento.perfilId == perfilUsuario.id;
    } catch (error) {
        console.error('Erro ao verificar criador:', error);
        return false;
    }
}

function mostrarBotoesCriador() {
    const botoesCriador = document.getElementById('botoes-criador');
    botoesCriador.style.display = 'flex';
    
    document.getElementById('btn-editar').addEventListener('click', redirecionarEdicao);
    document.getElementById('btn-excluir').addEventListener('click', mostrarModalExclusao);
    
    document.getElementById('btn-confirmar-exclusao').addEventListener('click', excluirEvento);
    document.getElementById('btn-cancelar-exclusao').addEventListener('click', fecharModalExclusao);
    
    document.getElementById('modal-exclusao').addEventListener('click', function(e) {
        if (e.target === this) {
            fecharModalExclusao();
        }
    });
}

function redirecionarEdicao() {
    const eventoId = obterIdEventoDaURL();
    window.location.href = `../eventos/evento.html?id=${eventoId}`;
}

function mostrarModalExclusao() {
    document.getElementById('modal-exclusao').style.display = 'flex';
}

function fecharModalExclusao() {
    document.getElementById('modal-exclusao').style.display = 'none';
}

async function excluirEvento() {
    const eventoId = obterIdEventoDaURL();
    
    try {
        const response = await fetch(`${API_URL}/eventos/${eventoId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Evento excluído com sucesso!');
            window.location.href = '../perfil/perfil.html';
        } else {
            throw new Error('Erro ao excluir evento');
        }
    } catch (error) {
        console.error('Erro ao excluir evento:', error);
        alert('Erro ao excluir evento!');
    } finally {
        fecharModalExclusao();
    }
}

const centralLatLong = [-43.9397233, -19.9332786];
let map;

async function carregaMapa(){
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    response = await fetch(`${API_URL}/eventos/${id}`);
    const dados = await response.json();
    const latlong = await buscaCordenada(dados.local);
    
    const estrutura = {
        descricao: dados.titulo,
        endereco: dados.local,
        latlong: latlong,
        cor: "red"
    }
    montarMapa(estrutura);
}

async function buscaCordenada(endereco){
    const query = encodeURIComponent(endereco);
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=pk.eyJ1Ijoia2Fpcm8tdmlhbmEiLCJhIjoiY21pM3Fpd2l5MXN2ejJscTJrbGlwYTJxNSJ9.3YrHg97jY7WqDZmKZOY2Rg`;

    try {
        const result = await fetch(url);
        const dados = await result.json();
        
        if (dados.features && dados.features.length > 0) {
            return dados.features[0].center;
        } else {
            console.warn('Endereço não encontrado:', endereco);
            return centralLatLong;
        }
    } catch (error) {
        console.error('Erro ao buscar coordenadas:', error);
        return centralLatLong;
    }
}

window.onload = () => {
    carregaMapa();
}

function montarMapa(dadosLocais) {
   mapboxgl.accessToken = 'pk.eyJ1Ijoia2Fpcm8tdmlhbmEiLCJhIjoiY21pM3Fpd2l5MXN2ejJscTJrbGlwYTJxNSJ9.3YrHg97jY7WqDZmKZOY2Rg';
   
   const container = document.getElementById('map');
   if (!container) return;
   
   map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v12',
      center: dadosLocais.latlong,
      zoom: 15
   });

   // Adicionar controles de navegação
   map.addControl(new mapboxgl.NavigationControl());
   
   // Adicionar marcador
   const marker = new mapboxgl.Marker({ color: dadosLocais.cor })
      .setLngLat(dadosLocais.latlong)
      .addTo(map);
      
   // Adicionar popup
   const popup = new mapboxgl.Popup({ offset: 25 })
      .setHTML(`<h3>${dadosLocais.descricao}</h3><p>${dadosLocais.endereco}</p>`);
      
   marker.setPopup(popup);
}

// Função auxiliar para debug
function logEventoData(evento) {
    console.log('Dados do evento recebidos:');
    console.log('Título:', evento.titulo);
    console.log('Imagem Capa:', evento.imagemCapa);
    console.log('Tipo imagemCapa:', typeof evento.imagemCapa);
    console.log('Imagens array:', evento.imagens);
    console.log('Banners array:', evento.banners);
    console.log('Evento completo:', evento);
}

// Adicionar tratamento de erro global para imagens
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.error('Erro ao carregar imagem:', e.target.src);
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTczNDZGIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuw6NvIGNhcnJlZ2FkYTwvdGV4dD48L3N2Zz4=';
        e.target.alt = 'Imagem não carregada';
    }
}, true);

async function carregarInformacoesCriador(evento) {
    const criadorInfoElement = document.getElementById('criador-info');
    const criadorAvatarElement = document.getElementById('criador-avatar');
    const criadorAvatarPlaceholder = document.getElementById('criador-avatar-placeholder');
    const criadorNomeElement = document.getElementById('criador-nome');
    const criadorStatusElement = document.querySelector('.criador-status');
    const btnPerfilCriador = document.getElementById('btn-perfil-criador');
    
    // Estado inicial
    criadorNomeElement.textContent = 'Carregando...';
    criadorAvatarElement.style.display = 'none';
    criadorAvatarPlaceholder.style.display = 'flex';
    criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-hourglass-split"></i>';
    
    if (!evento.perfilId) {
        mostrarCriadorDesconhecido();
        return;
    }
    
    try {
        // Busca o perfil do criador
        const responsePerfis = await fetch(`${API_URL}/perfis`);
        if (!responsePerfis.ok) throw new Error('Erro ao buscar perfis');
        const perfis = await responsePerfis.json();
        
        const perfilCriador = perfis.find(p => p.id == evento.perfilId);
        
        if (!perfilCriador) {
            throw new Error('Perfil do criador não encontrado');
        }
        
        // Busca o usuário associado ao perfil
        const responseUsuarios = await fetch(`${API_URL}/usuarios`);
        if (!responseUsuarios.ok) throw new Error('Erro ao buscar usuários');
        const usuarios = await responseUsuarios.json();
        
        const usuarioCriador = usuarios.find(u => u.id == perfilCriador.usuarioId);
        
        // Processa informações do criador
        processarInformacoesCriador(perfilCriador, usuarioCriador, evento.perfilId);
        
    } catch (error) {
        console.error('Erro ao carregar informações do criador:', error);
        mostrarErroCriador();
    }
    
    function mostrarCriadorDesconhecido() {
        criadorInfoElement.classList.add('desconhecido');
        criadorNomeElement.textContent = 'Criador não disponível';
        criadorStatusElement.textContent = 'Informações indisponíveis';
        
        criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-person-x"></i>';
        criadorAvatarPlaceholder.style.display = 'flex';
        criadorAvatarElement.style.display = 'none';
        
        btnPerfilCriador.disabled = true;
        btnPerfilCriador.style.cursor = 'not-allowed';
        btnPerfilCriador.title = 'Informações do criador não disponíveis';
        
        btnPerfilCriador.onclick = (e) => {
            e.preventDefault();
            alert('Este evento não possui informações do criador disponíveis.');
        };
    }
    
    function mostrarErroCriador() {
        criadorInfoElement.classList.add('desconhecido');
        criadorNomeElement.textContent = 'Erro ao carregar';
        criadorStatusElement.textContent = 'Tente novamente';
        
        criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-exclamation-triangle"></i>';
        criadorAvatarPlaceholder.style.display = 'flex';
        criadorAvatarElement.style.display = 'none';
        
        btnPerfilCriador.disabled = true;
        btnPerfilCriador.style.cursor = 'not-allowed';
        btnPerfilCriador.title = 'Erro ao carregar informações';
        
        btnPerfilCriador.onclick = (e) => {
            e.preventDefault();
            alert('Não foi possível carregar as informações do criador. Tente recarregar a página.');
        };
    }
    
    function processarInformacoesCriador(perfilCriador, usuarioCriador, perfilId) {
        // Determina o nome do criador
        let nomeCriador = 'Criador do evento';
        let iniciais = 'C';
        
        if (perfilCriador.nome && perfilCriador.nome.trim() !== '') {
            nomeCriador = perfilCriador.nome;
            iniciais = obterIniciais(perfilCriador.nome);
        } else if (usuarioCriador && usuarioCriador.nome) {
            nomeCriador = usuarioCriador.nome;
            iniciais = obterIniciais(usuarioCriador.nome);
        }
        
        criadorNomeElement.textContent = nomeCriador;
        
        // Atualiza status
        if (perfilCriador.tipo) {
            criadorStatusElement.textContent = `${perfilCriador.tipo} • Ver perfil →`;
        } else {
            criadorStatusElement.textContent = 'Organizador • Ver perfil →';
        }
        
        // CORREÇÃO AQUI: Usa fotoDePerfil em vez de fotoPerfil
        configurarAvatar(perfilCriador, iniciais, nomeCriador);
        
        // Configura o botão do perfil
        configurarBotaoPerfil(perfilId, nomeCriador);
        
        // Remove classe "desconhecido" se existir
        criadorInfoElement.classList.remove('desconhecido');
    }
    
    function obterIniciais(nome) {
        return nome
            .split(' ')
            .filter(palavra => palavra.length > 0)
            .slice(0, 2)
            .map(palavra => palavra[0].toUpperCase())
            .join('');
    }
    
    function configurarAvatar(perfilCriador, iniciais, nomeCriador) {
        // Prepara placeholder com iniciais
        criadorAvatarPlaceholder.textContent = iniciais;
        criadorAvatarPlaceholder.className = 'criador-avatar-placeholder iniciais';
        criadorAvatarPlaceholder.style.display = 'flex';
        
        // CORREÇÃO AQUI: Usa fotoDePerfil
        if (perfilCriador.fotoDePerfil && 
            perfilCriador.fotoDePerfil.trim() !== '' && 
            perfilCriador.fotoDePerfil !== 'null' && 
            perfilCriador.fotoDePerfil !== 'undefined') {
            
            // Limpa a URL antes de usar
            const urlLimpa = limparUrlImagem(perfilCriador.fotoDePerfil);
            
            if (urlLimpa && isValidImageUrl(urlLimpa)) {
                // Tenta carregar a imagem da URL limpa
                carregarImagemAvatar(urlLimpa, nomeCriador, iniciais);
            } else {
                console.warn('URL de avatar inválida após limpeza:', perfilCriador.fotoDePerfil);
                // Mantém o placeholder
            }
        } else {
            // Sem foto, mostra apenas placeholder
            criadorAvatarElement.style.display = 'none';
        }
    }
    
    function carregarImagemAvatar(urlFoto, nomeCriador, iniciais) {
        // Validação rigorosa da URL
        if (!isValidImageUrl(urlFoto)) {
            console.warn('URL de imagem inválida para avatar:', urlFoto);
            mostrarPlaceholderComIniciais(iniciais);
            return;
        }
        
        // Limpa event listeners anteriores
        criadorAvatarElement.onload = null;
        criadorAvatarElement.onerror = null;
        
        // Adiciona classe de loading
        criadorAvatarElement.classList.add('loading');
        
        // Define a URL da imagem
        criadorAvatarElement.src = urlFoto;
        criadorAvatarElement.alt = `Foto de perfil de ${nomeCriador}`;
        criadorAvatarElement.style.display = 'block';
        
        // Timeout de segurança
        const timeoutId = setTimeout(() => {
            if (criadorAvatarElement.classList.contains('loading')) {
                console.warn('Timeout ao carregar avatar:', urlFoto);
                mostrarPlaceholderComIniciais(iniciais);
            }
        }, 5000);
        
        // Quando a imagem carregar com sucesso
        criadorAvatarElement.onload = function() {
            clearTimeout(timeoutId);
            this.classList.remove('loading');
            this.classList.add('loaded');
            criadorAvatarPlaceholder.style.display = 'none';
            console.log(`Avatar carregado com sucesso: ${urlFoto}`);
        };
        
        // Se houver erro ao carregar a imagem
        criadorAvatarElement.onerror = function() {
            clearTimeout(timeoutId);
            console.error(`Erro ao carregar avatar: ${urlFoto}`);
            mostrarPlaceholderComIniciais(iniciais);
        };
        
        function mostrarPlaceholderComIniciais(iniciais) {
            criadorAvatarElement.style.display = 'none';
            criadorAvatarPlaceholder.textContent = iniciais;
            criadorAvatarPlaceholder.style.display = 'flex';
            criadorAvatarPlaceholder.className = 'criador-avatar-placeholder iniciais';
            criadorAvatarElement.classList.remove('loading');
            document.querySelector('.criador-avatar').classList.add('falha');
        }
    }
    
    function configurarBotaoPerfil(perfilId, nomeCriador) {
        // Remove event listener anterior para evitar duplicação
        const novoBtn = btnPerfilCriador.cloneNode(true);
        btnPerfilCriador.parentNode.replaceChild(novoBtn, btnPerfilCriador);
        
        const novoBtnPerfilCriador = document.getElementById('btn-perfil-criador');
        
        // Configura o clique
        novoBtnPerfilCriador.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = `../perfil/perfil.html?idPerfil=${perfilId}`;
        });
        
        // Adiciona tooltip
        novoBtnPerfilCriador.title = `Ver perfil completo de ${nomeCriador}`;
        
        // Habilita o botão
        novoBtnPerfilCriador.disabled = false;
        novoBtnPerfilCriador.style.cursor = 'pointer';
    }
}

// Função melhorada para verificar URLs de imagem
function isValidImageUrl(url) {
    if (!url || typeof url !== 'string') {
        console.log('URL inválida: não é string ou é nula', url);
        return false;
    }
    
    // Remove espaços em branco
    url = url.trim();
    
    // Verifica se não está vazia ou é valores especiais
    if (url === '' || url === 'null' || url === 'undefined' || url === 'NaN') {
        console.log('URL vazia ou valor especial:', url);
        return false;
    }
    
    // Verifica se é uma URL da página atual (evita loops)
    if (url.includes('evento.html?id=') || 
        url.includes('modulos/evento/evento.html') ||
        url.includes(window.location.pathname)) {
        console.warn('URL parece ser uma página, não uma imagem:', url);
        return false;
    }
    
    try {
        // Tenta criar um objeto URL
        const urlObj = new URL(url);
        
        // Verifica se é um protocolo válido para imagens
        const validProtocols = ['http:', 'https:', 'data:'];
        if (!validProtocols.includes(urlObj.protocol)) {
            console.log('Protocolo não suportado:', urlObj.protocol);
            return false;
        }
        
        // Verifica extensões de imagem comuns
        const pathname = urlObj.pathname.toLowerCase();
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.tiff', '.ico'];
        const hasImageExtension = imageExtensions.some(ext => pathname.endsWith(ext));
        
        // Verifica MIME types para data URLs
        if (url.startsWith('data:image/')) {
            return true;
        }
        
        // Se não tem extensão de imagem, pode ainda ser uma imagem (API que retorna imagem)
        // Nesse caso, confiamos que é uma imagem
        return true;
        
    } catch (error) {
        // Se não for uma URL válida, pode ser um caminho relativo
        console.log('Não é uma URL absoluta, verificando como caminho relativo:', url);
        
        // Verifica se parece ser um caminho de arquivo de imagem
        const lowerUrl = url.toLowerCase();
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.tiff', '.ico'];
        const hasImageExtension = imageExtensions.some(ext => lowerUrl.endsWith(ext));
        
        // Verifica se não contém "evento.html" ou outros arquivos HTML
        if (lowerUrl.includes('.html') || lowerUrl.includes('.htm')) {
            console.warn('Caminho parece ser HTML, não imagem:', url);
            return false;
        }
        
        return hasImageExtension;
    }
}

async function carregarInformacoesCriadorOtimizado(evento) {
    const criadorInfoElement = document.getElementById('criador-info');
    const criadorAvatarElement = document.getElementById('criador-avatar');
    const criadorAvatarPlaceholder = document.getElementById('criador-avatar-placeholder');
    const criadorNomeElement = document.getElementById('criador-nome');
    const criadorStatusElement = document.querySelector('.criador-status');
    const btnPerfilCriador = document.getElementById('btn-perfil-criador');
    
    // Estado inicial otimizado
    criadorNomeElement.textContent = '...';
    criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-person"></i>';
    
    if (!evento.perfilId) {
        mostrarCriadorDesconhecidoOtimizado();
        return;
    }
    
    try {
        // Faz as duas requisições em paralelo
        const [responsePerfis, responseUsuarios] = await Promise.all([
            fetch(`${API_URL}/perfis`),
            fetch(`${API_URL}/usuarios`)
        ]);
        
        if (!responsePerfis.ok || !responseUsuarios.ok) {
            throw new Error('Erro ao buscar dados');
        }
        
        const [perfis, usuarios] = await Promise.all([
            responsePerfis.json(),
            responseUsuarios.json()
        ]);
        
        const perfilCriador = perfis.find(p => p.id == evento.perfilId);
        
        if (!perfilCriador) {
            throw new Error('Perfil não encontrado');
        }
        
        const usuarioCriador = usuarios.find(u => u.id == perfilCriador.usuarioId);
        
        // Atualiza nome imediatamente
        const nomeCriador = perfilCriador.nome || 
                           (usuarioCriador ? usuarioCriador.nome : 'Criador do evento');
        criadorNomeElement.textContent = nomeCriador;
        
        // Gera iniciais para placeholder
        const iniciais = nomeCriador
            .split(' ')
            .filter(palavra => palavra.length > 0)
            .slice(0, 2)
            .map(palavra => palavra[0].toUpperCase())
            .join('');
        
        // Atualiza placeholder com iniciais
        criadorAvatarPlaceholder.textContent = iniciais;
        criadorAvatarPlaceholder.className = 'criador-avatar-placeholder iniciais';
        
        // Atualiza status
        criadorStatusElement.textContent = perfilCriador.tipo ? 
            `${perfilCriador.tipo} • Ver perfil →` : 'Organizador • Ver perfil →';
        
        // Configura o botão
        btnPerfilCriador.onclick = (e) => {
            e.preventDefault();
            window.location.href = `../perfil/perfil.html?idPerfil=${evento.perfilId}`;
        };
        btnPerfilCriador.title = `Ver perfil de ${nomeCriador}`;
        
        // Tenta carregar a imagem da URL (se existir e for válida)
        if (perfilCriador.fotoDePerfil && isValidImageUrl(perfilCriador.fotoDePerfil)) {
            // Pré-carrega a imagem em background
            const img = new Image();
            img.src = perfilCriador.fotoDePerfil;
            
            img.onload = () => {
                // Quando a imagem carrega, substitui o placeholder
                criadorAvatarElement.src = perfilCriador.fotoDePerfil;
                criadorAvatarElement.alt = `Foto de ${nomeCriador}`;
                criadorAvatarElement.style.display = 'block';
                criadorAvatarPlaceholder.style.display = 'none';
                
                // Adiciona transição suave
                criadorAvatarElement.classList.add('loaded');
            };
            
            img.onerror = () => {
                console.warn(`Não foi possível carregar a imagem: ${perfilCriador.fotoDePerfil}`);
                // Mantém o placeholder com iniciais
            };
        }
        
        // Remove classe "desconhecido" se existir
        criadorInfoElement.classList.remove('desconhecido');
        
    } catch (error) {
        console.error('Erro ao carregar criador:', error);
        mostrarErroCriadorOtimizado();
    }
    
    function mostrarCriadorDesconhecidoOtimizado() {
        criadorInfoElement.classList.add('desconhecido');
        criadorNomeElement.textContent = 'Criador desconhecido';
        criadorStatusElement.textContent = 'Informações indisponíveis';
        criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-question-circle"></i>';
        
        btnPerfilCriador.onclick = (e) => {
            e.preventDefault();
            alert('Informações do criador não estão disponíveis para este evento.');
        };
        btnPerfilCriador.title = 'Criador desconhecido';
    }
    
    function mostrarErroCriadorOtimizado() {
        criadorInfoElement.classList.add('desconhecido');
        criadorNomeElement.textContent = 'Erro ao carregar';
        criadorStatusElement.textContent = 'Tente novamente';
        criadorAvatarPlaceholder.innerHTML = '<i class="bi bi-exclamation-triangle"></i>';
        
        btnPerfilCriador.onclick = (e) => {
            e.preventDefault();
            alert('Ocorreu um erro ao carregar as informações. Recarregue a página.');
        };
        btnPerfilCriador.title = 'Erro ao carregar';
    }
}

function formatarLinks(texto) {
    // Expressão regular para encontrar URLs
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    
    return texto.replace(urlRegex, function(url) {
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="link-descricao">${url}</a>`;
    });
}

// Função para limpar e normalizar URLs de imagem
function limparUrlImagem(url) {
    if (!url || typeof url !== 'string') return '';
    
    url = url.trim();
    
    // Remove caracteres problemáticos
    url = url.replace(/[\n\r\t]/g, '');
    
    // Se a URL contém a página atual, retorna vazio
    if (url.includes('evento.html') || 
        url.includes('modulos/evento/') ||
        url.includes(window.location.href)) {
        console.error('URL problemática detectada (página atual):', url);
        return '';
    }
    
    // Verifica se é uma data URL válida
    if (url.startsWith('data:image/')) {
        // Valida data URL básica
        if (url.length > 10000000) { // 10MB máximo para data URLs
            console.warn('Data URL muito grande, ignorando');
            return '';
        }
        return url;
    }
    
    // Para URLs http/https, verifica se parece ser uma imagem
    if (url.startsWith('http')) {
        // Remove parâmetros de consulta problemáticos
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname === 'dificuldades-de-acesso-a-cultura' && !urlObj.pathname.includes('assets/')) {
                console.warn('URL localhost sem assets:', url);
                // Pode ser válida, mas registramos
            }
            
            return url;
        } catch (error) {
            console.warn('URL malformada:', url, error);
            return '';
        }
    }
    
    // Para caminhos relativos, adiciona ../../
    if (!url.startsWith('http') && !url.startsWith('data:')) {
        // Verifica se é um caminho de imagem válido
        const imageRegex = /\.(jpg|jpeg|png|gif|webp|svg|bmp|tiff|ico)$/i;
        if (imageRegex.test(url)) {
            return `../../${url}`;
        }
    }
    
    return '';
}*/