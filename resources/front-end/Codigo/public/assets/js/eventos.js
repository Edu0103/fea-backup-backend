// Configuração da API
/*let API_URL = '';


if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
} else {
    API_URL = window.location.origin;
}

let eventoEditando = null;
let imagemCapa = null;
let imagensSelecionadas = [];
let bannersSelecionados = [];

// Limites máximos
const MAX_BANNERS = 5;
const MAX_IMAGENS = 10;

function obterIdEventoDaURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function verificarPermissaoEvento() {
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    
    if (!usuarioCorrente || !usuarioCorrente.id) {
        alert('Você precisa estar logado para acessar esta página!');
        window.location.href = '../login/login.html';
        return false;
    }
    
    const idEvento = obterIdEventoDaURL();
    
    if (idEvento) {
        try {
            const response = await fetch(`${API_URL}/eventos/${idEvento}`);
            if (!response.ok) throw new Error('Evento não encontrado');
            
            const evento = await response.json();
            
            if (evento.perfilId !== usuarioCorrente.id) {
                alert('Você não tem permissão para editar este evento!');
                window.location.href = '../../#';
                return false;
            }
            
            eventoEditando = evento;
            
        } catch (error) {
            console.error('Erro ao verificar permissão:', error);
            alert('Evento não encontrado ou erro de permissão!');
            window.location.href = '../../#';
            return false;
        }
    }
    
    return true;
}

function preencherFormulario(evento) {
    // Preenche campos básicos
    document.getElementById('titulo').value = evento.titulo || '';
    document.getElementById('descricao').value = evento.descricao || '';
    document.getElementById('data').value = evento.data || '';
    document.getElementById('horaInicio').value = evento.horaInicio ? evento.horaInicio.toString().padStart(2, '0') + ':00' : '';
    document.getElementById('horaFim').value = evento.horaFim ? evento.horaFim.toString().padStart(2, '0') + ':00' : '';
    document.getElementById('local').value = evento.local || '';
    document.getElementById('categoria').value = evento.categoriaId || evento.categoria || '';
    document.getElementById('preco').value = evento.preco || '';
    
    // Preenche tags
    if (evento.tagIds && evento.tagIds.length > 0) {
        const selectTags = document.getElementById('tags');
        Array.from(selectTags.options).forEach(option => {
            option.selected = evento.tagIds.includes(parseInt(option.value));
        });
    }
    
    // Limpa arrays de imagens
    imagemCapa = null;
    imagensSelecionadas = [];
    bannersSelecionados = [];
    
    // Preenche imagem de capa (se existir)
    if (evento.imagemCapa) {
        preencherImagemCapa(evento.imagemCapa);
    }
    
    // Preenche banners (se existirem)
    if (evento.banners && evento.banners.length > 0) {
        preencherBanners(evento.banners);
    }
    
    // Preenche galeria de imagens (se existirem)
    if (evento.imagens && evento.imagens.length > 0) {
        preencherGaleria(evento.imagens);
    }
}

function preencherImagemCapa(imagemCapaData) {
    const previewContainer = document.getElementById('capa-preview');
    
    if (imagemCapaData.startsWith('data:')) {
        // Se for base64
        previewContainer.innerHTML = `
            <img src="${imagemCapaData}" alt="Imagem de capa">
            <button type="button" class="btn-remover-capa" id="btn-remover-capa">
                <i class="bi bi-x"></i>
            </button>
        `;
        previewContainer.classList.add('has-image');
        
        // Converte base64 para File
        const blob = dataURLtoBlob(imagemCapaData);
        imagemCapa = new File([blob], `capa_existente_${Date.now()}.png`, { type: 'image/png' });
        
        // Adiciona evento para remover capa
        document.getElementById('btn-remover-capa').addEventListener('click', removerImagemCapa);
    } else {
        // Se for URL
        const img = document.createElement('img');
        img.src = imagemCapaData;
        img.alt = "Imagem de capa";
        img.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBkZSBjYXBhPC90ZXh0Pjwvc3ZnPg==';
        };
        
        previewContainer.innerHTML = '';
        previewContainer.appendChild(img);
        previewContainer.classList.add('has-image');
        
        // Não podemos converter URL para File, então mantém a URL
        imagemCapa = imagemCapaData;
    }
}

function preencherBanners(bannersData) {
    const previewContainer = document.getElementById('banners-preview');
    previewContainer.innerHTML = '';
    
    bannersData.forEach((banner, index) => {
        const div = document.createElement('div');
        div.className = 'imagem-preview';
        div.setAttribute('data-index', index);
        
        const img = document.createElement('img');
        if (banner.startsWith('data:')) {
            img.src = banner;
            
            // Converte base64 para File
            const blob = dataURLtoBlob(banner);
            const file = new File([blob], `banner_existente_${Date.now()}_${index}.png`, { type: 'image/png' });
            bannersSelecionados.push(file);
        } else {
            img.src = banner;
            img.onerror = function() {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbm5lcjwvdGV4dD48L3N2Zz4=';
            };
            bannersSelecionados.push(banner);
        }
        
        const btnRemover = document.createElement('button');
        btnRemover.className = 'remover-imagem';
        btnRemover.innerHTML = '<i class="bi bi-x"></i>';
        btnRemover.onclick = () => removerBanner(index);
        
        div.appendChild(img);
        div.appendChild(btnRemover);
        previewContainer.appendChild(div);
    });
    
    atualizarContadorBanners();
}

function preencherGaleria(imagensData) {
    const previewContainer = document.getElementById('imagens-preview');
    previewContainer.innerHTML = '';
    
    imagensData.forEach((imagem, index) => {
        const div = document.createElement('div');
        div.className = 'imagem-preview';
        div.setAttribute('data-index', index);
        
        const img = document.createElement('img');
        if (imagem.startsWith('data:')) {
            img.src = imagem;
            
            // Converte base64 para File
            const blob = dataURLtoBlob(imagem);
            const file = new File([blob], `imagem_existente_${Date.now()}_${index}.png`, { type: 'image/png' });
            imagensSelecionadas.push(file);
        } else {
            img.src = imagem;
            img.onerror = function() {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZHRsZSIgZHk9Ii4zZW0iPkltYWdlbTwvdGV4dD48L3N2Zz4=';
            };
            imagensSelecionadas.push(imagem);
        }
        
        const btnRemover = document.createElement('button');
        btnRemover.className = 'remover-imagem';
        btnRemover.innerHTML = '<i class="bi bi-x"></i>';
        btnRemover.onclick = () => removerImagemGaleria(index);
        
        div.appendChild(img);
        div.appendChild(btnRemover);
        previewContainer.appendChild(div);
    });
    
    atualizarContadorImagens();
}

function dataURLtoBlob(dataURL) {
    const parts = dataURL.split(';base64,');
    const contentType = parts[0].split(':')[1];
    const raw = window.atob(parts[1]);
    const uInt8Array = new Uint8Array(raw.length);
    
    for (let i = 0; i < raw.length; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
    }
    
    return new Blob([uInt8Array], { type: contentType });
}

// Funções para manipulação de imagens
function removerImagemCapa() {
    imagemCapa = null;
    const previewContainer = document.getElementById('capa-preview');
    previewContainer.innerHTML = `
        <span class="preview-placeholder">
            <i class="bi bi-image"></i>
            <p>Prévia da imagem de capa aparecerá aqui</p>
        </span>
    `;
    previewContainer.classList.remove('has-image');
    document.getElementById('imagem-capa').value = '';
}

function removerBanner(index) {
    bannersSelecionados.splice(index, 1);
    atualizarPreviaBanners();
    atualizarContadorBanners();
}

function removerImagemGaleria(index) {
    imagensSelecionadas.splice(index, 1);
    atualizarPreviaGaleria();
    atualizarContadorImagens();
}

function atualizarPreviaBanners() {
    const previewContainer = document.getElementById('banners-preview');
    previewContainer.innerHTML = '';
    
    bannersSelecionados.forEach((banner, index) => {
        const div = document.createElement('div');
        div.className = 'imagem-preview';
        div.setAttribute('data-index', index);
        
        const img = document.createElement('img');
        if (banner instanceof File) {
            img.src = URL.createObjectURL(banner);
        } else {
            img.src = banner;
        }
        
        const btnRemover = document.createElement('button');
        btnRemover.className = 'remover-imagem';
        btnRemover.innerHTML = '<i class="bi bi-x"></i>';
        btnRemover.onclick = () => removerBanner(index);
        
        div.appendChild(img);
        div.appendChild(btnRemover);
        previewContainer.appendChild(div);
    });
}

function atualizarPreviaGaleria() {
    const previewContainer = document.getElementById('imagens-preview');
    previewContainer.innerHTML = '';
    
    imagensSelecionadas.forEach((imagem, index) => {
        const div = document.createElement('div');
        div.className = 'imagem-preview';
        div.setAttribute('data-index', index);
        
        const img = document.createElement('img');
        if (imagem instanceof File) {
            img.src = URL.createObjectURL(imagem);
        } else {
            img.src = imagem;
        }
        
        const btnRemover = document.createElement('button');
        btnRemover.className = 'remover-imagem';
        btnRemover.innerHTML = '<i class="bi bi-x"></i>';
        btnRemover.onclick = () => removerImagemGaleria(index);
        
        div.appendChild(img);
        div.appendChild(btnRemover);
        previewContainer.appendChild(div);
    });
}

function atualizarContadorBanners() {
    const contador = bannersSelecionados.length;
    const contadorElement = document.getElementById('contador-banners') || criarElementoContador('banners');
    contadorElement.textContent = `${contador}/${MAX_BANNERS} banners`;
    
    if (contador >= MAX_BANNERS) {
        contadorElement.classList.add('maximo');
        document.getElementById('banners').disabled = true;
    } else {
        contadorElement.classList.remove('maximo');
        document.getElementById('banners').disabled = false;
    }
}

function atualizarContadorImagens() {
    const contador = imagensSelecionadas.length;
    const contadorElement = document.getElementById('contador-imagens') || criarElementoContador('imagens');
    contadorElement.textContent = `${contador}/${MAX_IMAGENS} imagens`;
    
    if (contador >= MAX_IMAGENS) {
        contadorElement.classList.add('maximo');
        document.getElementById('imagens').disabled = true;
    } else {
        contadorElement.classList.remove('maximo');
        document.getElementById('imagens').disabled = false;
    }
}

function criarElementoContador(tipo) {
    const contadorElement = document.createElement('div');
    contadorElement.id = `contador-${tipo}`;
    contadorElement.className = `contador-${tipo}`;
    
    const inputElement = document.getElementById(tipo);
    inputElement.parentNode.insertBefore(contadorElement, inputElement.nextSibling);
    
    return contadorElement;
}

async function atualizarEvento(evento) {
    try {
        // Verifica o tamanho dos dados
        const dadosString = JSON.stringify(evento);
        const tamanhoKB = Math.round(dadosString.length / 1024);
        
        if (tamanhoKB > 1024) { // > 1MB
            console.warn(`Dados muito grandes (${tamanhoKB}KB). Tentando otimizar...`);
            
            // Remove imagens muito grandes e usa placeholders
            if (evento.imagemCapa && evento.imagemCapa.length > 200 * 1024) {
                console.warn('Imagem capa muito grande, usando placeholder');
                evento.imagemCapa = 'https://via.placeholder.com/1200x600';
            }
            
            if (evento.banners && evento.banners.length > 5) {
                console.warn('Muitos banners, limitando para 3');
                evento.banners = evento.banners.slice(0, 3);
            }
            
            if (evento.imagens && evento.imagens.length > 5) {
                console.warn('Muitas imagens na galeria, limitando para 5');
                evento.imagens = evento.imagens.slice(0, 5);
            }
        }
        
        const response = await fetch(`${API_URL}/eventos/${eventoEditando.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(evento)
        });
        
        if (response.ok) {
            return await response.json();
        } else {
            const errorText = await response.text();
            console.error('Resposta do servidor:', response.status, errorText);
            
            if (response.status === 413) {
                throw new Error('Payload Too Large: Os dados são muito grandes. Tente reduzir o tamanho das imagens.');
            } else {
                throw new Error(`Erro ${response.status}: ${errorText}`);
            }
        }
    } catch (error) {
        console.error('Erro:', error);
        throw error;
    }
}

// Adicione esta função para validar o tamanho antes de enviar
function validarTamanhoDados(evento) {
    const dadosString = JSON.stringify(evento);
    const tamanhoKB = Math.round(dadosString.length / 1024);
    const tamanhoMB = tamanhoKB / 1024;
    
    console.log(`Tamanho total dos dados: ${tamanhoKB}KB (${tamanhoMB.toFixed(2)}MB)`);
    
    // Limite recomendado: 1MB
    if (tamanhoKB > 1024) {
        const confirmacao = confirm(
            `Os dados do evento são grandes (${tamanhoMB.toFixed(2)}MB). ` +
            `Isso pode causar problemas. Deseja otimizar as imagens automaticamente?`
        );
        
        if (!confirmacao) {
            throw new Error('Cancelado pelo usuário devido ao tamanho dos dados');
        }
        
        return false;
    }
    
    return true;
}

async function carregarCategorias() {
    try {
        const temPermissao = await verificarPermissaoEvento();
        if (!temPermissao) return;
        
        const response = await fetch(`${API_URL}/categorias`);
        const categorias = await response.json();
        
        const selectCategoria = document.getElementById('categoria');
        selectCategoria.innerHTML = '<option value="">Selecione uma categoria</option>';
        
        categorias.forEach(categoria => {
            const option = document.createElement('option');
            option.value = categoria.id;
            option.textContent = categoria.nome;
            selectCategoria.appendChild(option);
        });
        
        const idEvento = obterIdEventoDaURL();
        if (idEvento && eventoEditando) {
            preencherFormulario(eventoEditando);
            document.getElementById('form-titulo').textContent = 'Editar Evento';
            document.getElementById('btn-text').textContent = 'Atualizar Evento';
        }
        
    } catch (error) {
        console.error('Erro ao carregar categorias:', error);
    }
}

async function carregarTags() {
    try {
        const response = await fetch(`${API_URL}/tags`);
        const tags = await response.json();
        
        const selectTags = document.getElementById('tags');
        selectTags.innerHTML = '';
        
        tags.forEach(tag => {
            const option = document.createElement('option');
            option.value = tag.id;
            option.textContent = tag.nome;
            selectTags.appendChild(option);
        });
        
    } catch (error) {
        console.error('Erro ao carregar tags:', error);
    }
}

async function salvarEvento(evento) {
    try {
        const response = await fetch(`${API_URL}/eventos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(evento)
        });
        
        if (response.ok) {
            return await response.json();
        } else {
            throw new Error('Erro ao salvar evento');
        }
    } catch (error) {
        console.error('Erro:', error);
        throw error;
    }
}

async function obterProximoId() {
    try {
        const response = await fetch(`${API_URL}/eventos`);
        const eventos = await response.json();
        
        if (eventos.length === 0) {
            return "1";
        }
        
        const idsNumericos = eventos.map(evento => {
            return parseInt(evento.id);
        });
        
        const maxId = Math.max(...idsNumericos) + 1;
        return maxId.toString();
        
    } catch (error) {
        console.error('Erro ao obter próximo ID:', error);
        return "1";
    }
}

// Adicione esta função para otimizar imagens base64
async function otimizarImagemBase64(base64String, maxWidth = 1200, qualidade = 0.7) {
    return new Promise((resolve) => {
        // Se não for base64 ou se for uma URL, retorna como está
        if (!base64String || !base64String.startsWith('data:image/') || base64String.length < 10000) {
            resolve(base64String);
            return;
        }
        
        // Se a string base64 for muito grande (> 500KB), comprime
        if (base64String.length > 500 * 1024) {
            console.log('Otimizando imagem grande:', Math.round(base64String.length / 1024) + 'KB');
            
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function() {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                // Redimensiona se for muito larga
                if (width > maxWidth) {
                    const ratio = maxWidth / width;
                    width = maxWidth;
                    height = height * ratio;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // Converte para JPEG com qualidade reduzida
                const optimizedBase64 = canvas.toDataURL('image/jpeg', qualidade);
                console.log('Imagem otimizada:', 
                    Math.round(base64String.length / 1024) + 'KB → ' + 
                    Math.round(optimizedBase64.length / 1024) + 'KB');
                
                resolve(optimizedBase64);
            };
            
            img.onerror = function() {
                console.warn('Erro ao otimizar imagem, mantendo original');
                resolve(base64String);
            };
            
            img.src = base64String;
        } else {
            // Imagem já é pequena o suficiente
            resolve(base64String);
        }
    });
}

// Modifique a função converterImagensParaBase64:
async function converterImagensParaBase64(imagens) {
    return new Promise((resolve, reject) => {
        const imagensBase64 = [];
        let processados = 0;
        
        if (imagens.length === 0) {
            resolve([]);
            return;
        }
        
        const processarImagem = async (imagem, index) => {
            return new Promise(async (resolveImg) => {
                if (typeof imagem === 'string' && imagem.startsWith('http')) {
                    // Se já é uma URL, mantém como está
                    imagensBase64[index] = imagem;
                    resolveImg();
                } else if (typeof imagem === 'string' && imagem.startsWith('data:image/')) {
                    // Se já é base64, otimiza se necessário
                    const imagemOtimizada = await otimizarImagemBase64(imagem);
                    imagensBase64[index] = imagemOtimizada;
                    resolveImg();
                } else if (imagem instanceof File) {
                    // Se é um File, converte para base64 com otimização
                    const reader = new FileReader();
                    reader.onload = async function(e) {
                        const base64Otimizado = await otimizarImagemBase64(e.target.result);
                        imagensBase64[index] = base64Otimizado;
                        resolveImg();
                    };
                    reader.onerror = function() {
                        imagensBase64[index] = 'https://via.placeholder.com/300x200';
                        resolveImg();
                    };
                    reader.readAsDataURL(imagem);
                } else {
                    // Caso inesperado, usa placeholder
                    imagensBase64[index] = 'https://via.placeholder.com/300x200';
                    resolveImg();
                }
            });
        };
        
        // Processa todas as imagens em paralelo, mas limita a 3 por vez
        const processarEmLotes = async () => {
            const batchSize = 3;
            for (let i = 0; i < imagens.length; i += batchSize) {
                const batch = imagens.slice(i, i + batchSize);
                await Promise.all(batch.map((imagem, batchIndex) => 
                    processarImagem(imagem, i + batchIndex)
                ));
            }
            resolve(imagensBase64.filter(img => img !== null));
        };
        
        processarEmLotes().catch(reject);
    });
}

// Modifique a função converterImagemCapaParaBase64:
async function converterImagemCapaParaBase64() {
    return new Promise(async (resolve) => {
        if (!imagemCapa) {
            resolve('https://via.placeholder.com/1200x600');
            return;
        }
        
        if (typeof imagemCapa === 'string') {
            // Se já é uma string (URL ou base64), otimiza se for base64
            if (imagemCapa.startsWith('data:image/')) {
                const imagemOtimizada = await otimizarImagemBase64(imagemCapa, 1200, 0.8);
                resolve(imagemOtimizada);
            } else {
                resolve(imagemCapa);
            }
            return;
        }
        
        if (imagemCapa instanceof File) {
            const reader = new FileReader();
            reader.onload = async function(e) {
                const base64Otimizado = await otimizarImagemBase64(e.target.result, 1200, 0.8);
                resolve(base64Otimizado);
            };
            reader.onerror = function() {
                resolve('https://via.placeholder.com/1200x600');
            };
            reader.readAsDataURL(imagemCapa);
        } else {
            resolve('https://via.placeholder.com/1200x600');
        }
    });
}

// Adicione esta função para limitar o número de imagens
function limitarNumeroDeImagens(imagensArray, maxImagens) {
    if (imagensArray.length <= maxImagens) {
        return imagensArray;
    }
    
    console.warn(`Número de imagens excedido (${imagensArray.length} > ${maxImagens}). Limitando...`);
    return imagensArray.slice(0, maxImagens);
}

async function converterImagemCapaParaBase64() {
    return new Promise((resolve) => {
        if (!imagemCapa) {
            resolve('https://via.placeholder.com/1200x600');
            return;
        }
        
        if (typeof imagemCapa === 'string') {
            // Se já é uma string (URL ou base64), retorna como está
            resolve(imagemCapa);
            return;
        }
        
        if (imagemCapa instanceof File) {
            const reader = new FileReader();
            reader.onload = function(e) {
                resolve(e.target.result);
            };
            reader.onerror = function() {
                resolve('https://via.placeholder.com/1200x600');
            };
            reader.readAsDataURL(imagemCapa);
        } else {
            resolve('https://via.placeholder.com/1200x600');
        }
    });
}

// Event Listeners
document.getElementById('imagem-capa').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // Verifica se é uma imagem
    if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione uma imagem válida!');
        this.value = '';
        return;
    }
    
    // Verifica tamanho (opcional, máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('A imagem é muito grande! Selecione uma imagem menor que 5MB.');
        this.value = '';
        return;
    }
    
    imagemCapa = file;
    
    // Atualiza prévia
    const previewContainer = document.getElementById('capa-preview');
    const reader = new FileReader();
    
    reader.onload = function(e) {
        previewContainer.innerHTML = `
            <img src="${e.target.result}" alt="Imagem de capa">
            <button type="button" class="btn-remover-capa" id="btn-remover-capa">
                <i class="bi bi-x"></i>
            </button>
        `;
        previewContainer.classList.add('has-image');
        
        // Adiciona evento para remover capa
        document.getElementById('btn-remover-capa').addEventListener('click', removerImagemCapa);
    };
    
    reader.readAsDataURL(file);
});

document.getElementById('banners').addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    
    // Filtra apenas imagens
    const imagensValidas = files.filter(file => file.type.startsWith('image/'));
    
    if (imagensValidas.length !== files.length) {
        alert('Alguns arquivos não são imagens válidas e foram ignorados.');
    }
    
    // Verifica limite
    if (bannersSelecionados.length + imagensValidas.length > MAX_BANNERS) {
        alert(`Você pode adicionar no máximo ${MAX_BANNERS} banners.`);
        imagensValidas.splice(MAX_BANNERS - bannersSelecionados.length);
    }
    
    // Adiciona ao array
    bannersSelecionados.push(...imagensValidas);
    
    // Atualiza prévia
    atualizarPreviaBanners();
    atualizarContadorBanners();
    
    // Limpa o input
    this.value = '';
});

document.getElementById('imagens').addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    
    // Filtra apenas imagens
    const imagensValidas = files.filter(file => file.type.startsWith('image/'));
    
    if (imagensValidas.length !== files.length) {
        alert('Alguns arquivos não são imagens válidas e foram ignorados.');
    }
    
    // Verifica limite
    if (imagensSelecionadas.length + imagensValidas.length > MAX_IMAGENS) {
        alert(`Você pode adicionar no máximo ${MAX_IMAGENS} imagens na galeria.`);
        imagensValidas.splice(MAX_IMAGENS - imagensSelecionadas.length);
    }
    
    // Adiciona ao array
    imagensSelecionadas.push(...imagensValidas);
    
    // Atualiza prévia
    atualizarPreviaGaleria();
    atualizarContadorImagens();
    
    // Limpa o input
    this.value = '';
});

document.getElementById('form-evento').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const usuarioCorrente = JSON.parse(sessionStorage.getItem('usuarioCorrente'));
    if (!usuarioCorrente) {
        alert('Sua sessão expirou! Faça login novamente.');
        window.location.href = '../login/login.html';
        return;
    }
    
    if (eventoEditando && eventoEditando.perfilId !== usuarioCorrente.id) {
        alert('Permissão negada para editar este evento!');
        return;
    }
    
    // Validação básica
    if (!imagemCapa) {
        alert('Por favor, selecione uma imagem de capa para o evento!');
        document.getElementById('imagem-capa').focus();
        return;
    }
    
    try {
        // Mostra loading
        const btnSubmit = document.getElementById('btn-submit');
        const btnText = document.getElementById('btn-text');
        const btnLoading = btnSubmit.querySelector('.btn-loading');
        
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        btnSubmit.disabled = true;
        
        // Limita o número de banners e imagens da galeria
        const bannersLimitados = limitarNumeroDeImagens(bannersSelecionados, MAX_BANNERS);
        const imagensLimitadas = limitarNumeroDeImagens(imagensSelecionadas, MAX_IMAGENS);
        
        // Converte imagens para base64 (com otimização)
        const [imagemCapaBase64, bannersBase64, imagensBase64] = await Promise.all([
            converterImagemCapaParaBase64(),
            converterImagensParaBase64(bannersLimitados),
            converterImagensParaBase64(imagensLimitadas)
        ]);
        
        // Cria objeto do evento (sem as imagens grandes inicialmente)
        const evento = {
            perfilId: usuarioCorrente.id.toString(),
            titulo: document.getElementById('titulo').value,
            descricao: document.getElementById('descricao').value,
            data: document.getElementById('data').value,
            horaInicio: parseInt(document.getElementById('horaInicio').value.split(':')[0]),
            horaFim: parseInt(document.getElementById('horaFim').value.split(':')[0]),
            local: document.getElementById('local').value,
            categoriaId: parseInt(document.getElementById('categoria').value),
            preco: parseFloat(document.getElementById('preco').value),
            tagIds: Array.from(document.getElementById('tags').selectedOptions).map(option => parseInt(option.value))
        };
        
        // Adiciona imagens apenas se forem necessárias
        if (imagemCapaBase64 && !imagemCapaBase64.includes('via.placeholder.com')) {
            evento.imagemCapa = imagemCapaBase64;
        }
        
        if (bannersBase64 && bannersBase64.length > 0 && !bannersBase64.every(img => img.includes('via.placeholder.com'))) {
            evento.banners = bannersBase64;
            // Adiciona o carrossel com base64
            evento.carrossel = bannersBase64.map((imagemBase64, index) => ({
                id: (index + 1).toString(),
                idEvento: eventoEditando ? eventoEditando.id : null,
                imagem: imagemBase64
            }));
        }
        
        if (imagensBase64 && imagensBase64.length > 0 && !imagensBase64.every(img => img.includes('via.placeholder.com'))) {
            evento.imagens = imagensBase64;
        }
        
        // Log do tamanho dos dados
        const dadosString = JSON.stringify(evento);
        console.log('Tamanho dos dados a enviar:', Math.round(dadosString.length / 1024) + 'KB');
        
        if (eventoEditando) {
            evento.id = eventoEditando.id;
            
            // Para edição, usa PATCH para atualizar apenas campos alterados
            await atualizarEventoParcial(evento);
            alert('Evento atualizado com sucesso!');
        } else {
            evento.id = await obterProximoId();
            
            // Atualiza idEvento no carrossel
            if (evento.carrossel) {
                evento.carrossel = evento.carrossel.map(item => ({
                    ...item,
                    idEvento: evento.id
                }));
            }
            
            await salvarEvento(evento);
            alert('Evento criado com sucesso!');
        }
        
        // Redireciona para o perfil
        window.location.href = '../perfil/perfil.html';
        
    } catch (error) {
        console.error('Erro:', error);
        
        // Verifica se é erro de payload muito grande
        if (error.message.includes('413') || error.message.includes('Payload Too Large')) {
            alert('Os dados do evento são muito grandes. Tente reduzir o tamanho ou número de imagens.');
        } else {
            alert('Erro ao salvar evento. Tente novamente.');
        }
        
        // Restaura botão
        const btnSubmit = document.getElementById('btn-submit');
        const btnText = document.getElementById('btn-text');
        const btnLoading = btnSubmit.querySelector('.btn-loading');
        
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        btnSubmit.disabled = false;
    }
});

document.getElementById('btn-limpar').addEventListener('click', function() {
    if (confirm('Tem certeza que deseja limpar todos os campos do formulário?')) {
        document.getElementById('form-evento').reset();
        removerImagemCapa();
        
        bannersSelecionados = [];
        imagensSelecionadas = [];
        
        atualizarPreviaBanners();
        atualizarPreviaGaleria();
        atualizarContadorBanners();
        atualizarContadorImagens();
        
        // Remove classes de erro
        document.querySelectorAll('.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    carregarCategorias();
    carregarTags();
    
    // Inicializa contadores
    atualizarContadorBanners();
    atualizarContadorImagens();
    
    // Adiciona validação em tempo real
    const inputs = document.querySelectorAll('#form-evento input[required], #form-evento select[required], #form-evento textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    });
});

// Adiciona tratamento de erro global
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuw6NvIGNhcnJlZ2FkYTwvdGV4dD48L3N2Zz4=';
    }
});

async function atualizarEventoParcial(evento) {
    try {
        // Cria um objeto apenas com os campos que foram alterados
        const camposAlterados = {};
        
        // Compara com o evento original para identificar mudanças
        if (eventoEditando) {
            const camposParaVerificar = [
                'titulo', 'descricao', 'data', 'horaInicio', 'horaFim', 
                'local', 'categoriaId', 'preco', 'tagIds',
                'imagemCapa', 'banners', 'imagens', 'carrossel'
            ];
            
            camposParaVerificar.forEach(campo => {
                if (JSON.stringify(evento[campo]) !== JSON.stringify(eventoEditando[campo])) {
                    camposAlterados[campo] = evento[campo];
                }
            });
        } else {
            // Se não há evento para comparar, envia tudo
            Object.assign(camposAlterados, evento);
        }
        
        console.log('Campos alterados:', Object.keys(camposAlterados));
        
        // Se não há campos alterados, retorna
        if (Object.keys(camposAlterados).length === 0) {
            console.log('Nenhum campo alterado');
            return eventoEditando;
        }
        
        const response = await fetch(`${API_URL}/eventos/${eventoEditando.id}`, {
            method: 'PATCH', // Usa PATCH em vez de PUT
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(camposAlterados)
        });
        
        if (response.ok) {
            return await response.json();
        } else {
            // Se PATCH falhar, tenta PUT com dados completos
            console.warn('PATCH falhou, tentando PUT...');
            return await atualizarEvento(evento);
        }
    } catch (error) {
        console.error('Erro no PATCH:', error);
        throw error;
    }
}*/