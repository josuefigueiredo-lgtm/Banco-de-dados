let db;

init();

async function init() {
    const SQL = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });

    db = new SQL.Database();

    db.run(`
        CREATE TABLE filmes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT,
            ano INTEGER,
            genero TEXT
        );
    `);

    db.run(`
      INSERT INTO filmes (titulo, ano, genero) VALUES
('O Senhor dos Anéis: A Sociedade do Anel', 2001, 'Fantasia'),
('O Senhor dos Anéis: As Duas Torres', 2002, 'Fantasia'),
('O Senhor dos Anéis: O Retorno do Rei', 2003, 'Fantasia'),
('Matrix', 1999, 'Ficção'),
('Matrix Reloaded', 2003, 'Ficção'),
('Matrix Revolutions', 2003, 'Ficção'),
('Titanic', 1997, 'Romance'),
('Avatar', 2009, 'Ficção'),
('Avatar 2', 2022, 'Ficção'),
('Interestelar', 2014, 'Ficção'),
('Inception', 2010, 'Ficção'),
('O Rei Leão', 1994, 'Animação'),
('Toy Story', 1995, 'Animação'),
('Toy Story 2', 1999, 'Animação'),
('Toy Story 3', 2010, 'Animação'),
('Toy Story 4', 2019, 'Animação'),
('Shrek', 2001, 'Animação'),
('Shrek 2', 2004, 'Animação'),
('Shrek Terceiro', 2007, 'Animação'),
('Shrek Para Sempre', 2010, 'Animação'),
('Vingadores', 2012, 'Ação'),
('Vingadores: Era de Ultron', 2015, 'Ação'),
('Vingadores: Guerra Infinita', 2018, 'Ação'),
('Vingadores: Ultimato', 2019, 'Ação'),
('Homem de Ferro', 2008, 'Ação'),
('Homem de Ferro 2', 2010, 'Ação'),
('Homem de Ferro 3', 2013, 'Ação'),
('Capitão América: O Primeiro Vingador', 2011, 'Ação'),
('Capitão América 2: Soldado Invernal', 2014, 'Ação'),
('Capitão América: Guerra Civil', 2016, 'Ação'),
('Homem-Aranha', 2002, 'Ação'),
('Homem-Aranha 2', 2004, 'Ação'),
('Homem-Aranha 3', 2007, 'Ação'),
('O Espetacular Homem-Aranha', 2012, 'Ação'),
('O Espetacular Homem-Aranha 2', 2014, 'Ação'),
('Homem-Aranha: De Volta ao Lar', 2017, 'Ação'),
('Homem-Aranha: Longe de Casa', 2019, 'Ação'),
('Homem-Aranha: Sem Volta Para Casa', 2021, 'Ação'),
('Pantera Negra', 2018, 'Ação'),
('Doutor Estranho', 2016, 'Fantasia'),
('Doutor Estranho 2', 2022, 'Fantasia'),
('Thor', 2011, 'Fantasia'),
('Thor: O Mundo Sombrio', 2013, 'Fantasia'),
('Thor: Ragnarok', 2017, 'Fantasia'),
('Thor: Amor e Trovão', 2022, 'Fantasia'),
('GuardIões da Galáxia', 2014, 'Ficção'),
('Guardiões da Galáxia Vol. 2', 2017, 'Ficção'),
('Guardiões da Galáxia Vol. 3', 2023, 'Ficção'),
('Star Wars: Uma Nova Esperança', 1977, 'Ficção'),
('Star Wars: O Império Contra-Ataca', 1980, 'Ficção'),
('Star Wars: O Retorno do Jedi', 1983, 'Ficção'),
('Star Wars: A Ameaça Fantasma', 1999, 'Ficção'),
('Star Wars: Ataque dos Clones', 2002, 'Ficção'),
('Star Wars: A Vingança dos Sith', 2005, 'Ficção'),
('Star Wars: O Despertar da Força', 2015, 'Ficção'),
('Star Wars: Os Últimos Jedi', 2017, 'Ficção'),
('Star Wars: A Ascensão Skywalker', 2019, 'Ficção'),
('Jurassic Park', 1993, 'Aventura'),
('O Mundo Perdido: Jurassic Park', 1997, 'Aventura'),
('Jurassic Park 3', 2001, 'Aventura'),
('Jurassic World', 2015, 'Aventura'),
('Jurassic World: Reino Ameaçado', 2018, 'Aventura'),
('Jurassic World: Domínio', 2022, 'Aventura'),
('Harry Potter e a Pedra Filosofal', 2001, 'Fantasia'),
('Harry Potter e a Câmara Secreta', 2002, 'Fantasia'),
('Harry Potter e o Prisioneiro de Azkaban', 2004, 'Fantasia'),
('Harry Potter e o Cálice de Fogo', 2005, 'Fantasia'),
('Harry Potter e a Ordem da Fênix', 2007, 'Fantasia'),
('Harry Potter e o Enigma do Príncipe', 2009, 'Fantasia'),
('Harry Potter e as Relíquias da Morte – Parte 1', 2010, 'Fantasia'),
('Harry Potter e as Relíquias da Morte – Parte 2', 2011, 'Fantasia'),
('Animais Fantásticos', 2016, 'Fantasia'),
('Animais Fantásticos 2', 2018, 'Fantasia'),
('Animais Fantásticos 3', 2022, 'Fantasia'),
('Batman Begins', 2005, 'Ação'),
('Batman: O Cavaleiro das Trevas', 2008, 'Ação'),
('Batman: O Cavaleiro das Trevas Ressurge', 2012, 'Ação'),
('Coringa', 2019, 'Drama'),
('Batman (2022)', 2022, 'Ação'),
('Superman: O Retorno', 2006, 'Ação'),
('O Homem de Aço', 2013, 'Ação'),
('Liga da Justiça', 2017, 'Ação'),
('Liga da Justiça – Snyder Cut', 2021, 'Ação'),
('Aquaman', 2018, 'Ação'),
('Aquaman 2', 2023, 'Ação'),
('Mulher-Maravilha', 2017, 'Ação'),
('Mulher-Maravilha 1984', 2020, 'Ação'),
('O Hobbit: Uma Jornada Inesperada', 2012, 'Fantasia'),
('O Hobbit: A Desolação de Smaug', 2013, 'Fantasia'),
('O Hobbit: A Batalha dos Cinco Exércitos', 2014, 'Fantasia'),
('Rocky', 1976, 'Drama'),
('Rocky 2', 1979, 'Drama'),
('Rocky 3', 1982, 'Drama'),
('Rocky 4', 1985, 'Drama'),
('Rocky 5', 1990, 'Drama'),
('Rocky Balboa', 2006, 'Drama'),
('Creed', 2015, 'Drama'),
('Creed 2', 2018, 'Drama'),
('Creed 3', 2023, 'Drama'),
('Rambo', 1982, 'Ação'),
('Rambo 2', 1985, 'Ação'),
('Rambo 3', 1988, 'Ação'),
('Rambo 4', 2008, 'Ação'),
('Rambo 5', 2019, 'Ação'),
('O Exterminador do Futuro', 1984, 'Ficção'),
('O Exterminador do Futuro 2', 1991, 'Ficção'),
('O Exterminador do Futuro 3', 2003, 'Ficção'),
('O Exterminador do Futuro 4', 2009, 'Ficção'),
('O Exterminador do Futuro 5', 2015, 'Ficção'),
('O Exterminador do Futuro 6', 2019, 'Ficção'),
('De Volta Para o Futuro', 1985, 'Ficção'),
('De Volta Para o Futuro 2', 1989, 'Ficção'),
('De Volta Para o Futuro 3', 1990, 'Ficção'),
('O Poderoso Chefão', 1972, 'Drama'),
('O Poderoso Chefão 2', 1974, 'Drama'),
('O Poderoso Chefão 3', 1990, 'Drama'),
('Forrest Gump', 1994, 'Drama'),
('Clube da Luta', 1999, 'Drama'),
('Um Sonho de Liberdade', 1994, 'Drama'),
('Os Infiltrados', 2006, 'Drama'),
('A Origem', 2010, 'Ficção'),
('O Grande Gatsby', 2013, 'Drama'),
('A Lista de Schindler', 1993, 'Guerra'),
('O Resgate do Soldado Ryan', 1998, 'Guerra'),
('Corações de Ferro', 2014, 'Guerra'),
('Pearl Harbor', 2001, 'Guerra'),
('Dunkirk', 2017, 'Guerra'),
('1917', 2019, 'Guerra'),
('O Pianista', 2002, 'Guerra'),
('Tropa de Elite', 2007, 'Ação'),
('Tropa de Elite 2', 2010, 'Ação'),
('Cidade de Deus', 2002, 'Drama'),
('Central do Brasil', 1998, 'Drama'),
('O Auto da Compadecida', 2000, 'Comédia'),
('Minha Mãe é uma Peça', 2013, 'Comédia'),
('Minha Mãe é uma Peça 2', 2016, 'Comédia'),
('Minha Mãe é uma Peça 3', 2019, 'Comédia'),
('Se Eu Fosse Você', 2006, 'Comédia'),
('Se Eu Fosse Você 2', 2009, 'Comédia'),
('O Homem do Futuro', 2011, 'Ficção'),
('Até o Último Homem', 2016, 'Guerra'),
('A Quinta Onda', 2016, 'Ficção'),
('Guerra Mundial Z', 2013, 'Ficção'),
('Mad Max: Estrada da Fúria', 2015, 'Ação'),
('O Dia Depois de Amanhã', 2004, 'Ficção'),
('Armageddon', 1998, 'Ação'),
('Impacto Profundo', 1998, 'Ficção'),
('O Preço do Amanhã', 2011, 'Ficção'),
('O Doador de Memórias', 2014, 'Ficção'),
('Divergente', 2014, 'Ficção'),
('Insurgente', 2015, 'Ficção'),
('Convergente', 2016, 'Ficção'),
('Jogos Vorazes', 2012, 'Ação'),
('Jogos Vorazes: Em Chamas', 2013, 'Ação'),
('Jogos Vorazes: A Esperança – Parte 1', 2014, 'Ação'),
('Jogos Vorazes: A Esperança – Parte 2', 2015, 'Ação'),
('Crepúsculo', 2008, 'Romance'),
('Lua Nova', 2009, 'Romance'),
('Eclipse', 2010, 'Romance'),
('Amanhecer Parte 1', 2011, 'Romance'),
('Amanhecer Parte 2', 2012, 'Romance'),
('As Branquelas', 2004, 'Comédia'),
('Gente Grande', 2010, 'Comédia'),
('Gente Grande 2', 2013, 'Comédia'),
('Click', 2006, 'Comédia'),
('Esposa de Mentirinha', 2011, 'Comédia'),
('Os Outros', 2001, 'Terror'),
('O Chamado', 2002, 'Terror'),
('Invocação do Mal', 2013, 'Terror'),
('Invocação do Mal 2', 2016, 'Terror'),
('Invocação do Mal 3', 2021, 'Terror'),
('Anabelle', 2014, 'Terror'),
('Anabelle 2', 2017, 'Terror'),
('Anabelle 3', 2019, 'Terror'),
('Sexta-Feira 13', 1980, 'Terror'),
('Halloween', 1978, 'Terror'),
('Pânico', 1996, 'Terror'),
('A Freira', 2018, 'Terror'),
('A Freira 2', 2023, 'Terror'),
('O Iluminado', 1980, 'Terror'),
('Carrie, a Estranha', 1976, 'Terror');

`);
}

function executar(sqlAluno, hashCorreto) {
    const caixa = document.getElementById("resultado");
    caixa.innerHTML = "";

    // validar sem mostrar resposta correta
    if (validar(sqlAluno, hashCorreto)) {
        caixa.innerHTML += "✅ <b>ACERTOU!</b><br><br>";
    } else {
        caixa.innerHTML += "❌ <b>RESPOSTA INCORRETA!</b><br>";
    }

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


// 1 - Selecionar todos os filmes
function desafio1() {

    
    const sql = "SELECT * FROM filmes;"
    executar(sql, gabaritos.desafio1);
}

// 2 - Selecionar filmes de Ficção
function desafio2() {

   
    const sql = "select * from filmes where genero = 'Ação'"; 
    

    executar(sql, gabaritos.desafio2);
}

// 3 - Filmes após 2000
function desafio3() {

    
    const sql = "select * from filmes where ano > 2000"

    executar(sql, gabaritos.desafio3);
}

// 4 - Somente título e ano
function desafio4() {

    
    const sql = ""
    executar(sql, gabaritos.desafio4);
}

// 5 - Ordenar por ano
function desafio5() {

    
    const sql = ""
    executar(sql, gabaritos.desafio5);
}

// 6 - Filmes de Ação
function desafio6() {

    
    const sql = "";
    
    executar(sql, gabaritos.desafio6);
}

// 7 - Filmes antes de 1990
function desafio7() {

    
    const sql = ""
    executar(sql, gabaritos.desafio7);
}

// 8 - Títulos de filmes de Terror
function desafio8() {

    
    const sql = ""
    executar(sql, gabaritos.desafio8);
}

// 9 - Filmes do ano de 2014
function desafio9() {

    
    const sql = ""
    executar(sql, gabaritos.desafio9);
}

// 10 - Filmes de Romance
function desafio10() {

    
    const sql = ""
    executar(sql, gabaritos.desafio10);
}

// 11 - Ano entre 2000 e 2010
function desafio11() {

    
    const sql = ""
    executar(sql, gabaritos.desafio11);
}

// 12 - Ordenar pelo título
function desafio12() {

    
    const sql = ""
    executar(sql, gabaritos.desafio12);
}

// 13 - Filmes de Animação
function desafio13() {

    
    const sql = ""
    executar(sql, gabaritos.desafio13);
}

// 14 - Filmes contendo 'Star' no título
function desafio14() {

    
    const sql = ""
    executar(sql, gabaritos.desafio14);
}

// 15 - Top 10 filmes mais recentes
function desafio15() {

    
    const sql = ""
    executar(sql, gabaritos.desafio15);
}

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

