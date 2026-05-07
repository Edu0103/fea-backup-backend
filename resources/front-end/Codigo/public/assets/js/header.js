/*console.log('header.js carregado');

function initHeader() {
    console.log('Inicializando header...');
    configurarFormularioPesquisa();
    
    if (document.getElementById('user-profile-button')) {
        carregarBotaoPerfil();
    }
}

function configurarFormularioPesquisa() {
    const searchForm = document.querySelector('header .form-inline');
    if (!searchForm) {
        console.log('Formulário de pesquisa não encontrado');
        return;
    }

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const searchInput = this.querySelector('input[type="search"]');
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            // Todas as páginas estão dentro de modulos agora, então sempre usamos caminho relativo
            window.location.href = `../pesquisa-eventos/pesquisa-eventos.html?q=${encodeURIComponent(searchTerm)}`;
        }
    });
    console.log('Formulário de pesquisa configurado');
}

async function carregarBotaoPerfil() {
    const userProfileButton = document.getElementById('user-profile-button');
    if (!userProfileButton) {
        console.log('Botão de perfil não encontrado - esta página não tem o botão dinâmico');
        return;
    }

    const usuarioCorrenteJSON = sessionStorage.getItem('usuarioCorrente');
    const usuarioCorrente = usuarioCorrenteJSON ? JSON.parse(usuarioCorrenteJSON) : null;

    // Agora todas as páginas estão dentro de modulos, então sempre usamos caminho relativo
    const perfilPath = '../perfil/perfil.html';
    const loginPath = '../login/login.html';

    if (usuarioCorrente && usuarioCorrente.id) {
        await carregarFotoPerfil(usuarioCorrente.id, userProfileButton, perfilPath);
    } else {
        userProfileButton.innerHTML = `
            <a href="${loginPath}" class="user-profile-btn logged-out d-flex align-items-center gap-2 text-decoration-none">
                <div class="user-profile-default">
                    <i class="bi bi-person"></i>
                </div>
                <div class="user-profile-info">
                    <span class="user-profile-name">Logar</span>
                    <span class="user-profile-status">Clique para entrar</span>
                </div>
            </a>
        `;
    }
    console.log('Botão de perfil carregado');
}

async function carregarFotoPerfil(usuarioId, container, perfilPath) {
    try {
        console.log('Buscando perfil do usuário:', usuarioId);
        
        // Configuração dinâmica da API
        let API_BASE_URL = '';
        
        if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
        } else {
            API_BASE_URL = window.location.origin;
        }
        
        const response = await fetch(`${API_BASE_URL}/perfis?usuarioId=${usuarioId}`);
        
        if (!response.ok) {
            throw new Error('Erro ao buscar perfil');
        }
        
        const perfis = await response.json();
        const perfil = perfis[0];
        
        let avatarHTML = '';
        let nomeUsuario = 'Usuário';
        
        if (perfil) {
            nomeUsuario = perfil.nome || 'Usuário';
            if (perfil.fotoDePerfil && perfil.fotoDePerfil.trim() !== '') {
                avatarHTML = `<img src="${perfil.fotoDePerfil}" alt="${nomeUsuario}" class="user-profile-avatar">`;
                console.log('Foto de perfil carregada:', perfil.fotoDePerfil);
            } else {
                avatarHTML = `
                    <div class="user-profile-default">
                        <i class="bi bi-person-circle"></i>
                    </div>
                `;
            }
        } else {
            avatarHTML = `
                <div class="user-profile-default">
                    <i class="bi bi-person-circle"></i>
                </div>
            `;
        }

        container.innerHTML = `
            <a href="${perfilPath}" class="user-profile-btn d-flex align-items-center gap-2 text-decoration-none">
                ${avatarHTML}
                <div class="user-profile-info">
                    <span class="user-profile-name">${nomeUsuario}</span>
                    <span class="user-profile-status">Meu perfil</span>
                </div>
            </a>
        `;

    } catch (error) {
        console.error('Erro ao carregar foto do perfil:', error);
        container.innerHTML = `
            <a href="${perfilPath}" class="user-profile-btn d-flex align-items-center gap-2 text-decoration-none">
                <div class="user-profile-default">
                    <i class="bi bi-person-circle"></i>
                </div>
                <div class="user-profile-info">
                    <span class="user-profile-name">Perfil</span>
                    <span class="user-profile-status">Clique para ver</span>
                </div>
            </a>
        `;
    }
}

// Inicializar sempre que o header estiver presente na página
if (document.querySelector('header') || document.getElementById('user-profile-button') || document.getElementById('btn_logout')) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeader);
    } else {
        initHeader();
    }
}*/