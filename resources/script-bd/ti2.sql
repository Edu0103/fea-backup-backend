CREATE TABLE Categoria (
    Id_Categoria SERIAL PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL
);

CREATE TABLE Usuario (
    Id_Usuario SERIAL PRIMARY KEY,
    Nome VARCHAR(150) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    CPF VARCHAR(11) UNIQUE NOT NULL,
    Data_Nasc DATE NOT NULL,
    Senha VARCHAR(255) NOT NULL,
    Endereco VARCHAR(255),
    Quant_Moedas INT DEFAULT 0 CHECK (Quant_Moedas >= 0)
);

CREATE TABLE Evento (
    Id_Evento SERIAL PRIMARY KEY,
    Nome VARCHAR(150) NOT NULL,
    Descricao TEXT,
    Data_Inicio DATE NOT NULL,
    Data_Fim DATE,
    Hora_Inicio TIME,
    Hora_Fim TIME,
    Rua VARCHAR(150),
    Numero_Rua VARCHAR(20),
    CEP VARCHAR(9),
    Cidade VARCHAR(100),
    Bairro VARCHAR(100),
    Capacidade_Max INT,
    Id_Usuario_Criador INT NOT NULL,
    FOREIGN KEY (Id_Usuario_Criador) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Imagem_Evento (
    Id_Imagem SERIAL PRIMARY KEY,
    Url_Imagem VARCHAR(255) NOT NULL,
    Id_Evento INT NOT NULL,
    FOREIGN KEY (Id_Evento) REFERENCES Evento(Id_Evento)
);

CREATE TABLE Missao (
    Id_Missao SERIAL PRIMARY KEY,
    Titulo VARCHAR(100) NOT NULL,
    Descricao TEXT,
    Dificuldade VARCHAR(50) NOT NULL,
    Recompensa_Moedas INT NOT NULL CHECK (Recompensa_Moedas > 0)
);

CREATE TABLE Ingresso (
    Id_Ingresso SERIAL PRIMARY KEY,
    Tipo VARCHAR(50) NOT NULL,
    Valor DECIMAL(10, 2) NOT NULL CHECK (Valor >= 0),
    Id_Evento INT NOT NULL,
    FOREIGN KEY (Id_Evento) REFERENCES Evento(Id_Evento)
);

CREATE TABLE Pedido (
    Id_Pedido SERIAL PRIMARY KEY,
    Status VARCHAR(50) NOT NULL,
    Valor_Total DECIMAL(10, 2),
    Data_Compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Id_Usuario INT NOT NULL,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Evento_Favorito (
    Id_Usuario INT,
    Id_Evento INT,
    PRIMARY KEY (Id_Usuario, Id_Evento),
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario),
    FOREIGN KEY (Id_Evento) REFERENCES Evento(Id_Evento)
);

CREATE TABLE Evento_Missao (
    Id_Evento INT,
    Id_Missao INT,
    PRIMARY KEY (Id_Evento, Id_Missao),
    FOREIGN KEY (Id_Evento) REFERENCES Evento(Id_Evento),
    FOREIGN KEY (Id_Missao) REFERENCES Missao(Id_Missao)
);

CREATE TABLE Missao_Usuario (
    Id_Missao INT,
    Id_Usuario INT,
    Status VARCHAR(50),
    Data_Conclusao DATE,
    PRIMARY KEY (Id_Missao, Id_Usuario),
    FOREIGN KEY (Id_Missao) REFERENCES Missao(Id_Missao),
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Usuario_Produto (
    Id_Usuario INT,
    Id_Produto INT,
    Quantidade INT NOT NULL,
    Data_Resgate DATE DEFAULT (CURRENT_DATE),
    PRIMARY KEY (Id_Usuario, Id_Produto, Data_Resgate),
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id_Usuario)
);

CREATE TABLE Pedido_Ingresso (
    Id_Pedido INT,
    Id_Ingresso INT,
    Quantidade INT NOT NULL,
    PRIMARY KEY (Id_Pedido, Id_Ingresso),
    FOREIGN KEY (Id_Pedido) REFERENCES Pedido(Id_Pedido),
    FOREIGN KEY (Id_Ingresso) REFERENCES Ingresso(Id_Ingresso)
);