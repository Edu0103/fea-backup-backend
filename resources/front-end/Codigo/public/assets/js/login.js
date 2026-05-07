// Trabalho Interdisciplinar 1 - Aplicações Web
//
// Esse módulo realiza o registro de novos usuários e login para aplicações com
// backend baseado em API REST provida pelo JSONServer
// Os dados de usuário estão localizados no arquivo db.json que acompanha este projeto.
//
// Autor: Rommel Vieira Carneiro (rommelcarneiro@gmail.com)
// Data: 09/09/2024
//
// Código LoginApp

// Página inicial de Login
/*
const LOGIN_URL = "/modulos/login/login.html";
let RETURN_URL = "../index/index.html";
const API_URL = '/usuarios';
const API_URL_PERFIS = '/perfis';

// Objeto para o banco de dados de usuários baseado em JSON
var db_usuarios = {};

// Objeto para o usuário corrente
var usuarioCorrente = {};

// Inicializa a aplicação de Login
function initLoginApp () {
    let pagina = window.location.pathname;
    if (pagina != LOGIN_URL) {
        // CONFIGURA A URLS DE RETORNO COMO A PÁGINA ATUAL
        sessionStorage.setItem('returnURL', pagina);

        // INICIALIZA USUARIOCORRENTE A PARTIR DE DADOS NO LOCAL STORAGE, CASO EXISTA
        usuarioCorrenteJSON = sessionStorage.getItem('usuarioCorrente');
        if (usuarioCorrenteJSON) {
            usuarioCorrente = JSON.parse (usuarioCorrenteJSON);
        } else {
            window.location.href = LOGIN_URL;
        }

        // REGISTRA LISTENER PARA O EVENTO DE CARREGAMENTO DA PÁGINA PARA ATUALIZAR INFORMAÇÕES DO USUÁRIO
        document.addEventListener('DOMContentLoaded', function () {
            showUserInfo ('userInfo');
        });
    }
    else {
        // VERIFICA SE A URL DE RETORNO ESTÁ DEFINIDA NO SESSION STORAGE, CASO CONTRARIO USA A PÁGINA INICIAL
        
        // INICIALIZA BANCO DE DADOS DE USUÁRIOS
        carregarUsuarios(() => {
            console.log('Usuários carregados...');
        });
    }
};


function carregarUsuarios(callback) {
    fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        db_usuarios = data;
        callback ()
    })
    .catch(error => {
        console.error('Erro ao ler usuários via API JSONServer:', error);
        displayMessage("Erro ao ler usuários");
    });
}

function loginUser (login, senha) {
    console.log('=== FUNÇÃO loginUser CHAMADA ===');
    
    for (var i = 0; i < db_usuarios.length; i++) {
        var usuario = db_usuarios[i];
        
        if (login == usuario.login && senha == usuario.senha) {
            console.log('✅ LOGIN BEM-SUCEDIDO!');
            
            usuarioCorrente.id = usuario.id;
            usuarioCorrente.login = usuario.login;
            usuarioCorrente.email = usuario.email;
            usuarioCorrente.nome = usuario.nome;

            sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));
            
            const urlBase = window.location.origin;
            let destino;
            
            destino = RETURN_URL;
            
            console.log('🎯 Redirecionando para:', destino);
            window.location.href = destino;
            
            return true;
        }
    }
    
    console.log('❌ LOGIN FALHOU');
    return false;
}

function displayMessage(message) {
    alert(message);
}

// Apaga os dados do usuário corrente no sessionStorage
function logoutUser () {
    sessionStorage.removeItem ('usuarioCorrente');
    window.location = LOGIN_URL;
}

function addUser (nome, login, senha, email) {
    // 1. Buscar o maior ID atual dos usuários
    fetch(API_URL)
        .then(response => response.json())
        .then(usuariosExistentes => {
            const idsNumericos = usuariosExistentes.map(u => Number(u.id));
            const maxId = usuariosExistentes.length > 0 ? Math.max(...idsNumericos) : 0;
            const novoId = maxId + 1;
            
            // ❗ Aqui pegamos a data do input HTML exatamente como o usuário digitou
            let dataNasc = document.getElementById('txt_data_nasc').value;

            // 2. Criar o objeto do usuário
            let usuario = { 
                "id": String(novoId),
                "login": login, 
                "senha": senha, 
                "nome": nome, 
                "email": email,
                "dataDeNascimento": dataNasc
            };

            console.log('Criando usuário:', usuario);

            // 3. POST do usuário
            return fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(usuario),
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao criar usuário. O login pode já existir.');
                }
                return response.json(); 
            })
            .then(novoUsuario => {
                console.log('Usuário criado no servidor:', novoUsuario);
                
                // 4. Criar perfil automaticamente
                let perfilPadrao = {
                    // Usar o mesmo ID do usuário para o perfil
                    "id": String(novoUsuario.id), // Usar o ID retornado pelo servidor
                    "usuarioId": Number(novoUsuario.id), // Converter para número se necessário
                    "nome": novoUsuario.nome,
                    "fotoDePerfil": "https://picsum.photos/id/1012/200/300",
                    "bio": `Olá! Eu sou ${novoUsuario.nome}.`
                };

                console.log('Criando perfil:', perfilPadrao);

                return fetch(API_URL_PERFIS, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(perfilPadrao)
                });
            })
            .then(perfilResponse => {
                if (!perfilResponse.ok) {
                    throw new Error('Usuário criado, mas falha ao criar perfil.');
                }
                return perfilResponse.json();
            })
            .then(novoPerfil => {
                console.log('Perfil criado:', novoPerfil);
                
                // 5. Atualizar lista local de usuários
                db_usuarios.push(usuario);
                
                // 6. Mostrar mensagem de sucesso
                displayMessage("Usuário e perfil criados com sucesso!");
                
                // 7. Opcional: Redirecionar para login após 2 segundos
                setTimeout(() => {
                    window.location.href = LOGIN_URL;
                }, 2000);
            });
        })
        .catch(error => {
            console.error('Erro no processo de adição de usuário:', error);
            displayMessage(error.message || "Erro ao inserir usuário");
        });
}

function showUserInfo (element) {
    var elemUser = document.getElementById(element);
    if (elemUser) {
        elemUser.innerHTML = `${usuarioCorrente.nome} (${usuarioCorrente.login}) 
                    <a onclick="logoutUser()">❌</a>`;
    }
}

// Inicializa as estruturas utilizadas pelo LoginApp
initLoginApp ();*/