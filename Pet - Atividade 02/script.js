let db;

init();

async function init() {
    const SQL = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });

    db = new SQL.Database();

  db.run(`
CREATE TABLE Tutor (
    CPF TEXT PRIMARY KEY,
    Nome TEXT,
    Endereco TEXT,
    Telefone TEXT
);

CREATE TABLE Animal (
    idAnimal INTEGER PRIMARY KEY AUTOINCREMENT,
    Nome TEXT,
    Idade INTEGER,
    Tutor_CPF TEXT,
    FOREIGN KEY (Tutor_CPF) REFERENCES Tutor(CPF)
);

CREATE TABLE Veterinario (
    CRMV INTEGER PRIMARY KEY,
    Nome TEXT,
    Especialidade TEXT
);

CREATE TABLE Atendimento (
    idAtendimento INTEGER PRIMARY KEY AUTOINCREMENT,
    Animal_idAnimal INTEGER,
    Veterinario_CRMV INTEGER,
    Data TEXT,
    Horario TEXT,
    Observacoes TEXT,
    FOREIGN KEY (Animal_idAnimal) REFERENCES Animal(idAnimal),
    FOREIGN KEY (Veterinario_CRMV) REFERENCES Veterinario(CRMV)
);

CREATE TABLE fichaMedica (
    fichaMedica INTEGER PRIMARY KEY AUTOINCREMENT,
    Historico TEXT,
    Observacoes TEXT,
    Animal_idAnimal INTEGER,
    FOREIGN KEY (Animal_idAnimal) REFERENCES Animal(idAnimal)
);
`);


    db.run(`
      INSERT INTO Tutor VALUES
('11111111111', 'Carlos Souza', 'Rua A, 123', '77999887766'),
('22222222222', 'Mariana Lima', 'Rua B, 45', '77988776655'),
('33333333333', 'João Pedro', 'Av. Central, 900', '77977665544'),
('44444444444', 'Ana Paula', 'Rua das Flores, 10', '77966554433'),
('55555555555', 'Ricardo Alves', 'Rua Nova, 77', '77955443322'),
('66666666666', 'Sandra Melo', 'Rua Verde, 12', '77991111222'),
('77777777777', 'Fábio Duarte', 'Rua Azul, 98', '77992222333'),
('88888888888', 'Beatriz Novaes', 'Av. Brasil, 44', '77993333444');

INSERT INTO Animal (Nome, Idade, Tutor_CPF) VALUES
('Rex', 5, '11111111111'),
('Mingau', 2, '22222222222'),
('Thor', 3, '33333333333'),
('Luna', 1, '44444444444'),
('Bob', 4, '55555555555'),
('Pipoca', 1, NULL),
('Marley', 6, NULL),
('Nina', 2, NULL),
('Zeus', 4, NULL),
('Frajola', 3, NULL);

INSERT INTO Veterinario VALUES
(1001, 'Dr. Marcos', 'Clínico Geral'),
(1002, 'Dra. Helena', 'Cirurgia'),
(1003, 'Dr. Felipe', 'Dermatologia'),
(1004, 'Dra. Roberta', 'Ortopedia'),
(1005, 'Dr. André', 'Odontologia');

INSERT INTO Atendimento (Animal_idAnimal, Veterinario_CRMV, Data, Horario, Observacoes) VALUES
(1, 1001, '2025-01-10', '09:00:00', 'Consulta de rotina.'),
(2, 1003, '2025-01-11', '10:30:00', 'Alergia na pele.'),
(3, 1002, '2025-01-15', '14:00:00', 'Procedimento cirúrgico simples.'),
(4, 1004, '2025-01-18', '16:45:00', 'Avaliação ortopédica.'),
(5, 1005, '2025-01-20', '11:15:00', 'Limpeza dentária.');

INSERT INTO fichaMedica (Historico, Observacoes, Animal_idAnimal) VALUES
('Sem problemas prévios.', 'Animal saudável.', 1),
('Alergia leve.', 'Reação controlada.', 2),
('Fratura antiga.', 'Em recuperação.', 3),
('Otite recorrente.', 'Tratamento em andamento.', 4),
('Tártaro dental.', 'Reavaliação em 6 meses.', 5);

`);
}

function executar(sqlAluno, hashCorreto) {
    const caixa = document.getElementById("resultado");
    caixa.innerHTML = "";

    // validar sem mostrar resposta correta
    

    // tentar executar a query  
    try {
        const stmt = db.prepare(sqlAluno);
        let dados = [];

        while (stmt.step()) {
            dados.push(stmt.getAsObject());
        }
        stmt.free();

        caixa.innerHTML += "<pre>" + JSON.stringify(dados, null, 4) + "</pre>";

    } catch (erro) {
        caixa.innerHTML += "<br>ERRO: " + erro;
    }
}

function desafio1() {

    
    const sql = "select tutor.nome AS Tutor, animal.nome AS Animal from tutor inner join animal ON tutor.cpf = animal.Tutor_CPF;"
    executar(sql, gabaritos.desafio1);
}
function desafio2() {

   
    const sql = ""; 
    

    executar(sql, gabaritos.desafio2);
}
function desafio3() {

    
    const sql = ""

    executar(sql, gabaritos.desafio3);
}
function desafio4() {

    
    const sql = ""
    executar(sql, gabaritos.desafio4);
}
function desafio5() {

    
    const sql = ""
    executar(sql, gabaritos.desafio5);
}
function desafio6() {

    
    const sql = "";
    
    executar(sql, gabaritos.desafio6);
}
function desafio7() {

    
    const sql = ""
    executar(sql, gabaritos.desafio7);
}
// function desafio8() {

    
//     const sql = ""
//     executar(sql, gabaritos.desafio8);
// }
// function desafio9() {

    
//     const sql = ""
//     executar(sql, gabaritos.desafio9);
// }
function desafio10() {

    
    const sql = ""
    executar(sql, gabaritos.desafio10);
}
function desafio11() {

    
    const sql = ""
    executar(sql, gabaritos.desafio11);
}
function desafio12() {

    
    const sql = ""
    executar(sql, gabaritos.desafio12);
}
function desafio13() {

    
    const sql = ""
    executar(sql, gabaritos.desafio13);
}
function desafio14() {

    
    const sql = ""
    executar(sql, gabaritos.desafio14);
}
// function desafio15() {

    
//     const sql = ""
//     executar(sql, gabaritos.desafio15);
// }

function gerarHash(texto) {
    const sha = new jsSHA("SHA-256", "TEXT");
    sha.update(texto.toLowerCase().replace(/\s+/g, " ").trim());
    return sha.getHash("HEX");
}


const gabaritos = {
    desafio1: "807d2708da0292b4a23ea2634ca1e4ddc1bcc7a5f290637cabe27c4bbdee8e7e",
    desafio2: "68ffa8944ba27dafb3a947071cbde28e33d174009291b6715a62290d8321c7cb",
    desafio3: "07f25ce3afb4555cd3bf5b7e73451c388c21371c2a7456e334cefbf06c7e9081",
    desafio4: "515b6cafd01048f8680e0f9734be9be8f82d402f5facefbc808fd66a1a71eea2",
    desafio5: "f015d2d1f5eafbb8b492c6eaa5638b083581081763594b1418c126d4a8cf1042",
    desafio6: "dd5514d6d43bd65c0eecb95ad097c6ecbf701c1265f6f59774c852cc08995add",
    desafio7: "cd96aee5f30d96d87c0cd52e1b2bdcf6e18749abc27008e2ab8f30e215d9db59",
    desafio8: "7835ae908f61977a62da9c48fc7790e222cf0145c9e4ec9ddbe8f9c8c865af31",
    desafio9: "281221e6a639c5f6e675ff5ac834a940d87135a82f1592ea12481fb80b6db6a6",
    desafio10: "d54879a9c73dd651ae0490ba507b8671fc2d7cee1f5131542b4f21b71080e3fc",
    desafio11: "d303200afde8761617ba6b57eb8b38194c4d2ca0c1e430f138dc2ae9d14e59bc",
    desafio12: "d5a81646c4c6c1135f03d6b3e1c2a3a33e006e28c2443d058d10ccdf2e1a97cc",
    desafio13: "cf6c68cddb69b3b6e6f8f6d1fa8ce52d20820cae3f09e956e36641f973e7e6f9",
    desafio14: "018d3086a387eeb1134eeb284dc7b037fe1441c50c08da36490c28ebe5de3219",
    desafio15: "c88c8931bdeed8d773887d15c37659f5befa8a25ce2e07fb4612c4cb1a6821a2"
};


function validar(sqlAluno, hashCorreto) {
    const hashAluno = gerarHash(sqlAluno);
    console.log(hashAluno)
    return hashAluno === hashCorreto;
}

