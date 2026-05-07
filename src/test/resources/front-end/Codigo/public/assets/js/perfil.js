/*const LOGIN_URL = "/modulos/login/login.html";

let usuarioCorrente = {};
let API_URL = ''; // Variável para API URL dinâmica

function obterIdPerfilDaURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("idPerfil");
}

function configurarHeaderPerfil(isUsuarioLogado) {
    const userProfileButton = document.getElementById('user-profile-button');
    
    if (!userProfileButton) {
        console.warn('Elemento user-profile-button não encontrado');
        return;
    }
    
    if (isUsuarioLogado) {
        userProfileButton.innerHTML = `
            <button class="btn btn-danger" id="btn_logout_header">
                <i class="bi bi-box-arrow-right me-2"></i>LOGOUT
            </button>
        `;
        
        setTimeout(() => {
            const logoutBtn = document.getElementById('btn_logout_header');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', function() {
                    if (confirm('Tem certeza que deseja sair?')) {
                        sessionStorage.removeItem('usuarioCorrente');
                        window.location.href = LOGIN_URL;
                    }
                });
            }
        }, 100);
        
    } else {
        if (typeof carregarBotaoPerfil === 'function') {
            carregarBotaoPerfil();
        }
    }
}

function configurarAPI_URL() {
    // Configuração dinâmica da API baseada no ambiente
        if (window.location.hostname === 'dificuldades-de-acesso-a-cultura' || window.location.hostname === '0.0.0.0') {
            API_URL = 'https://dificuldades-de-acesso-a-cultura.onrender.com';
    } else {
        API_URL = window.location.origin;
    }
}

function initApp() {
    // Configurar API_URL primeiro
    configurarAPI_URL();
    
    const usuarioCorrenteJSON = sessionStorage.getItem("usuarioCorrente");

    // REMOVIDO: Verificação de login e redirecionamento automático
    // O usuário pode visualizar perfis públicos sem estar logado

    if (usuarioCorrenteJSON) {
        usuarioCorrente = JSON.parse(usuarioCorrenteJSON);
    }

    const idPerfilURL = obterIdPerfilDaURL();

    setTimeout(() => {
        if (idPerfilURL) {
            // Se tem ID na URL, carrega esse perfil
            const isUsuarioLogado = usuarioCorrente && usuarioCorrente.id && 
                                  (idPerfilURL === usuarioCorrente.id.toString());
            carregarDadosPerfil(idPerfilURL, isUsuarioLogado);
        } else if (usuarioCorrente && usuarioCorrente.id) {
            // Se está logado e não tem ID na URL, carrega próprio perfil
            carregarDadosPerfil(usuarioCorrente.id, true);
        } else {
            // Se não está logado e não tem ID na URL, mostra mensagem
            exibirMensagemErro("Nenhum perfil especificado. Por favor, faça login ou acesse um perfil público.");
        }
    }, 100);
}

async function carregarDadosPerfil(idPerfil, isUsuarioLogado) {
    try {
        const responsePerfil = await fetch(`${API_URL}/perfis/${idPerfil}`);
        if (!responsePerfil.ok) throw new Error("Perfil não encontrado");

        const perfil = await responsePerfil.json();

        const responseUsuario = await fetch(`${API_URL}/usuarios/${perfil.usuarioId}`);
        const usuario = await responseUsuario.json();

        atualizarInterfacePerfil(usuario, perfil);

        configurarHeaderPerfil(isUsuarioLogado);

        configurarBotoesPerfil(isUsuarioLogado, perfil.id, perfil, usuario);

        atualizarInterfacePerfil(usuario, perfil);

        if (!isUsuarioLogado) {
            const btnEditar = document.querySelector(".btn.btn-primary");
            const btnCriar = document.querySelector(".btn-criar");

            if (btnEditar) btnEditar.style.display = "none";
            if (btnCriar) btnCriar.style.display = "none";
        }

        const [eventosCriados, eventosFavoritos] = await Promise.all([
            carregarEventosCriados(perfil.id),
            isUsuarioLogado ? carregarEventosFavoritos() : []
        ]);

        renderizarEventosCriados(eventosCriados);

        if (isUsuarioLogado) {
            renderizarEventosFavoritos(eventosFavoritos);
        } else {
            document.getElementById("eventos-favoritos").innerHTML =
                "<p class='text-center'>Favoritos não exibidos em perfis públicos.</p>";
        }

    } catch (erro) {
        console.error("Erro ao carregar dados do perfil:", erro);
        exibirMensagemErro("Ocorreu um erro ao carregar o perfil.");
    }
}

function configurarBotoesPerfil(isUsuarioLogado, perfilId, perfilData, usuarioData) {
    const editarContainer = document.getElementById('editar-perfil-container');
    const criarContainer = document.getElementById('criar-evento-container');
    
    if (isUsuarioLogado) {
        editarContainer.innerHTML = `
            <button type="button" class="btn btn-primary" id="btn-editar-perfil" data-bs-toggle="modal" data-bs-target="#modalEditarPerfil">
                <i class="bi bi-pencil-square me-2"></i>Editar Perfil
            </button>
        `;
        
        criarContainer.innerHTML = `
            <a href="../eventos/evento.html" class="btn btn-success btn-criar">
                <i class="bi bi-plus-circle me-2"></i>Criar Novo Evento
            </a>
        `;
        
        configurarModalEdicao(perfilData, usuarioData);
    } else {
        editarContainer.innerHTML = '';
        criarContainer.innerHTML = '';
    }
}

function configurarModalEdicao(perfilData, usuarioData) {
    const btnEditar = document.getElementById('btn-editar-perfil');
    const modalFotoPreview = document.getElementById('preview-foto-modal');
    const modalFotoInput = document.getElementById('edit-foto');
    const modalNomeInput = document.getElementById('edit-nome');
    const modalEmailInput = document.getElementById('edit-email');
    const modalBioInput = document.getElementById('edit-bio');
    const modalDataInput = document.getElementById('edit-data');
    const formEditar = document.getElementById('form-editar-perfil');
    const btnResetFoto = document.getElementById('btn-reset-foto');
    
    if (!btnEditar) return;
    
    // Preencher o modal quando o botão for clicado
    btnEditar.addEventListener('click', function() {
        console.log('Preenchendo modal com dados:', { perfilData, usuarioData });
        
        // Preencher dados do perfil
        modalFotoPreview.src = perfilData.fotoDePerfil || '../../assets/images/default-profile.jpg';
        modalFotoInput.value = perfilData.fotoDePerfil || '';
        modalNomeInput.value = perfilData.nome || usuarioData.nome || '';
        modalBioInput.value = perfilData.bio || '';
        
        // PREENCHER DADOS DO USUÁRIO - ESSA É A PARTE QUE ESTÁ FALTANDO
        modalEmailInput.value = usuarioData.email || '';
        
        if (usuarioData.dataDeNascimento) {
            const dataNasc = new Date(usuarioData.dataDeNascimento);
            if (!isNaN(dataNasc.getTime())) {
                // Formatar para YYYY-MM-DD (formato do input date)
                const year = dataNasc.getFullYear();
                const month = String(dataNasc.getMonth() + 1).padStart(2, '0');
                const day = String(dataNasc.getDate()).padStart(2, '0');
                modalDataInput.value = `${year}-${month}-${day}`;
            } else {
                modalDataInput.value = '';
                console.warn('Data de nascimento inválida:', usuarioData.dataDeNascimento);
            }
        } else {
            modalDataInput.value = '';
        }
        
        console.log('Email preenchido:', modalEmailInput.value);
        console.log('Data preenchida:', modalDataInput.value);
    });
    
    // Restante do código (event listeners para foto, reset, etc.)
    if (modalFotoInput) {
        modalFotoInput.addEventListener('input', function() {
            if (this.value.trim()) {
                modalFotoPreview.src = this.value;
            } else {
                modalFotoPreview.src = '../../assets/images/default-profile.jpg';
            }
        });
    }
    
    if (btnResetFoto) {
        btnResetFoto.addEventListener('click', function() {
            modalFotoInput.value = '';
            modalFotoPreview.src = '../../assets/images/default-profile.jpg';
        });
    }
    
    // Configurar submit do formulário - CÓDIGO COMPLETO AQUI!
    if (formEditar) {
        formEditar.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            try {
                const dadosPerfilAtualizados = {
                    nome: modalNomeInput.value.trim(),
                    bio: modalBioInput.value.trim(),
                    fotoDePerfil: modalFotoInput.value.trim() || null,
                    usuarioId: perfilData.usuarioId
                };
                
                // Usar PATCH para atualizar apenas email e data
                const dadosUsuarioAtualizados = {
                    email: modalEmailInput.value.trim(),
                    dataDeNascimento: modalDataInput.value || null
                };
                
                if (!dadosUsuarioAtualizados.email) {
                    mostrarMensagemErro('Por favor, informe um email válido.');
                    return;
                }
                
                console.log('Atualizando usuário:', dadosUsuarioAtualizados);
                console.log('Atualizando perfil:', dadosPerfilAtualizados);
                
                // ATUALIZAR PERFIL
                const responsePerfil = await fetch(`${API_URL}/perfis/${perfilData.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dadosPerfilAtualizados)
                });
                
                // ATUALIZAR USUÁRIO COM PATCH
                const responseUsuario = await fetch(`${API_URL}/usuarios/${perfilData.usuarioId}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dadosUsuarioAtualizados)
                });
                
                if (responsePerfil.ok && responseUsuario.ok) {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarPerfil'));
                    if (modal) modal.hide();
                    
                    // Atualizar sessionStorage
                    if (usuarioCorrente && usuarioCorrente.id === perfilData.usuarioId) {
                        usuarioCorrente.email = dadosUsuarioAtualizados.email;
                        usuarioCorrente.dataDeNascimento = dadosUsuarioAtualizados.dataDeNascimento;
                        sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));
                    }
                    
                    // Recarregar os dados
                    carregarDadosPerfil(perfilData.id, true);
                    
                    mostrarMensagemSucesso('Perfil atualizado com sucesso!');
                    
                } else {
                    throw new Error('Erro ao atualizar perfil');
                }
                
            } catch (error) {
                console.error('Erro ao editar perfil:', error);
                mostrarMensagemErro('Erro ao salvar alterações. Tente novamente.');
            }
        });
    }
}

function mostrarMensagemSucesso(mensagem) {
    alert(mensagem);
}

function mostrarMensagemErro(mensagem) {
    alert(mensagem);
}

async function carregarEventosCriados(perfilId) {
    const response = await fetch(`${API_URL}/eventos?perfilId=${perfilId}`);
    return await response.json();
}

async function carregarEventosFavoritos() {
    const favoritosRes = await fetch(`${API_URL}/favoritos?usuarioId=${usuarioCorrente.id}`);
    const favoritos = await favoritosRes.json();
    
    const eventosIdsFavoritos = favoritos.map(f => f.eventoId);
    
    const eventosRes = await fetch(`${API_URL}/eventos`);
    const eventos = await eventosRes.json();
    
    return eventos.filter(e => eventosIdsFavoritos.includes(e.id.toString()));
}

function atualizarInterfacePerfil(usuario, perfil) {
    document.getElementById("perfil-foto").src = perfil.fotoDePerfil || '../../assets/images/default-profile.jpg';
    document.getElementById("perfil-foto").alt = `Foto de ${perfil.nome}`;
    document.getElementById("perfil-nome").textContent = perfil.nome || usuario.nome;
    document.getElementById("perfil-email").textContent = usuario.email || '';
    document.getElementById("perfil-bio").textContent = perfil.bio || "";
    document.getElementById("perfil-idade").textContent = calcularIdade(usuario.dataDeNascimento);
}

// Função para limitar texto a 20 palavras
function limitarTexto(texto, limitePalavras = 20) {
    if (!texto || texto.trim() === '') {
        return 'Sem descrição';
    }
    
    // Remove espaços extras e quebras de linha
    const textoLimpo = texto.trim().replace(/\s+/g, ' ');
    
    // Divide o texto em palavras
    const palavras = textoLimpo.split(' ');
    
    // Se tiver 20 palavras ou menos, retorna o texto completo
    if (palavras.length <= limitePalavras) {
        return textoLimpo;
    }
    
    // Pega as primeiras 20 palavras e adiciona reticências
    const palavrasLimitadas = palavras.slice(0, limitePalavras);
    return palavrasLimitadas.join(' ') + '...';
}

function renderizarEventosCriados(eventos) {
    const container = document.getElementById("eventos-criados");
    
    if (!eventos.length) {
        container.innerHTML = "<p class='text-center'>Sem eventos criados.</p>";
        return;
    }

    container.innerHTML = eventos.map(evento => `
        <a href="../evento/evento.html?id=${evento.id}" class="evento-link">
            <div class="evento-card">
                <div class="card-conteudo">
                    <h3>${evento.titulo || 'Evento sem título'}</h3>
                    <p><strong>Data:</strong> ${formatarData(evento.data)}</p>
                    <p><strong>Local:</strong> ${evento.local || 'Local não informado'}</p>
                    <p><strong>Descrição:</strong> ${limitarTexto(evento.descricao, 20)}</p>
                </div>
            </div>
        </a>
    `).join("");
}

function renderizarEventosFavoritos(eventos) {
    const container = document.getElementById("eventos-favoritos");
    
    if (!eventos.length) {
        container.innerHTML = "<p class='text-center'>Sem eventos favoritos.</p>";
        return;
    }

    container.innerHTML = eventos.map(evento => `
        <a href="../evento/evento.html?id=${evento.id}" class="evento-link">
            <div class="evento-card">
                <div class="card-conteudo">
                    <h3>${evento.titulo || 'Evento sem título'}</h3>
                    <p><strong>Data:</strong> ${formatarData(evento.data)}</p>
                    <p><strong>Local:</strong> ${evento.local || 'Local não informado'}</p>
                    <p>${limitarTexto(evento.descricao, 50)}</p>
                </div>
            </div>
        </a>
    `).join("");
}

function calcularIdade(dataNascimento) {
    if (!dataNascimento) return "Não informada";
    
    try {
        const nascimento = new Date(dataNascimento);
        const hoje = new Date();
        let idade = hoje.getFullYear() - nascimento.getFullYear();
        const mes = hoje.getMonth() - nascimento.getMonth();
        
        if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
            idade--;
        }
        
        return `${idade} anos`;
    } catch (error) {
        return "Data inválida";
    }
}

function formatarData(dataString) {
    if (!dataString) return 'Data não informada';
    
    try {
        const data = new Date(dataString);
        if (isNaN(data.getTime())) return dataString;
        
        return data.toLocaleDateString('pt-BR');
    } catch (error) {
        return dataString;
    }
}

function exibirMensagemErro(mensagem) {
    document.getElementById("perfil-container").innerHTML = `
        <div class="alert alert-danger text-center" role="alert">
            ${mensagem}
        </div>
    `;
}

// Garante que a configuração da API seja feita antes do initApp
configurarAPI_URL();
document.addEventListener("DOMContentLoaded", initApp);*/