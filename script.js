const telaInicial = document.querySelector("#telaInicial");
const telaJogo = document.querySelector("#telaJogo");
const telaFinal = document.querySelector("#telaFinal");

const btnIniciar = document.querySelector("#btnIniciar");

const maze = document.querySelector("#maze");

const tituloNivel = document.querySelector("#tituloNivel");
const contadorNivel = document.querySelector("#contadorNivel");
const mensagem = document.querySelector("#mensagem");


let nivelAtual = 0;

let jogando = false;

let bloqueado = false;


// ================================
// CONFIGURAÇÃO DOS NÍVEIS
// ================================
//
// Cada parede possui:
//
// x = posição horizontal
// y = posição vertical
// w = largura
// h = altura
//
// A área total do labirinto é
// 900 x 500.
//

const niveis = [

    // ============================
    // NÍVEL 1
    // ============================

    {
        titulo: "Nível 1 - Entrada da Mina",

        inicio: {
            x: 20,
            y: 200,
            w: 90,
            h: 100
        },

        fim: {
            x: 790,
            y: 200,
            w: 90,
            h: 100
        },

        paredes: [

            {
                x: 110,
                y: 0,
                w: 100,
                h: 180
            },

            {
                x: 110,
                y: 320,
                w: 100,
                h: 180
            },

            {
                x: 210,
                y: 0,
                w: 150,
                h: 100
            },

            {
                x: 210,
                y: 260,
                w: 150,
                h: 240
            },

            {
                x: 360,
                y: 0,
                w: 120,
                h: 200
            },

            {
                x: 360,
                y: 360,
                w: 120,
                h: 140
            },

            {
                x: 480,
                y: 0,
                w: 140,
                h: 120
            },

            {
                x: 480,
                y: 280,
                w: 140,
                h: 220
            },

            {
                x: 620,
                y: 0,
                w: 170,
                h: 190
            },

            {
                x: 620,
                y: 310,
                w: 170,
                h: 190
            }
        ]
    },


    // ============================
    // NÍVEL 2
    // ============================

    // ============================
    // NÍVEL 2
    // ============================

    {
        titulo: "Nível 2 - Túneis Profundos",

        inicio: {
            x: 20,
            y: 30,
            w: 75,
            h: 70
        },

        fim: {
            x: 805,
            y: 400,
            w: 75,
            h: 70
        },

        paredes: [

            // BARREIRA 1
            // passagem por baixo
            {
                x: 120,
                y: 0,
                w: 70,
                h: 320
            },

            // BARREIRA 2
            // passagem por cima
            {
                x: 240,
                y: 170,
                w: 70,
                h: 330
            },

            // BARREIRA 3
            // passagem por baixo
            {
                x: 360,
                y: 0,
                w: 70,
                h: 310
            },

            // BARREIRA 4
            // passagem por cima
            {
                x: 480,
                y: 180,
                w: 70,
                h: 320
            },

            // BARREIRA 5
            // passagem por baixo
            {
                x: 600,
                y: 0,
                w: 70,
                h: 300
            },

            // BARREIRA 6
            // passagem por cima
            {
                x: 720,
                y: 190,
                w: 70,
                h: 310
            }
        ]
    },


    // ============================
    // NÍVEL 3
    // ============================

    // ============================
// NÍVEL 3
// ============================

{
    titulo: "Nível 3 - Coração da Mina",

    inicio: {
        x: 10,
        y: 225,
        w: 60,
        h: 50
    },

    fim: {
        x: 830,
        y: 225,
        w: 60,
        h: 50
    },

    paredes: [

        // ==================================
        // 1ª BARREIRA
        // passagem estreita EM CIMA
        // ==================================

        {
            x: 100,
            y: 95,
            w: 55,
            h: 405
        },


        // ==================================
        // 2ª BARREIRA
        // passagem estreita EM BAIXO
        // ==================================

        {
            x: 180,
            y: 0,
            w: 55,
            h: 405
        },


        // ==================================
        // 3ª BARREIRA
        // passagem estreita EM CIMA
        // ==================================

        {
            x: 260,
            y: 95,
            w: 55,
            h: 405
        },


        // ==================================
        // 4ª BARREIRA
        // passagem estreita EM BAIXO
        // ==================================

        {
            x: 340,
            y: 0,
            w: 55,
            h: 405
        },


        // ==================================
        // 5ª BARREIRA
        // passagem estreita EM CIMA
        // ==================================

        {
            x: 420,
            y: 95,
            w: 55,
            h: 405
        },


        // ==================================
        // 6ª BARREIRA
        // passagem estreita EM BAIXO
        // ==================================

        {
            x: 500,
            y: 0,
            w: 55,
            h: 405
        },


        // ==================================
        // 7ª BARREIRA
        // passagem estreita EM CIMA
        // ==================================

        {
            x: 580,
            y: 95,
            w: 55,
            h: 405
        },


        // ==================================
        // 8ª BARREIRA
        // passagem estreita EM BAIXO
        // ==================================

        {
            x: 660,
            y: 0,
            w: 55,
            h: 405
        },


        // ==================================
        // 9ª BARREIRA
        // passagem estreita EM CIMA
        // ==================================

        {
            x: 740,
            y: 95,
            w: 55,
            h: 405
        }
    ]
}
]


// ================================
// BOTÃO INICIAR
// ================================

btnIniciar.addEventListener("click", () => {

    nivelAtual = 0;

    telaInicial.classList.add("escondido");

    telaJogo.classList.remove("escondido");

    carregarNivel();

});


// ================================
// CRIAR ELEMENTO
// ================================

function criarElemento(tipo, dados, texto = "") {

    const elemento = document.createElement("div");

    elemento.classList.add(tipo);

    elemento.style.left = dados.x + "px";
    elemento.style.top = dados.y + "px";
    elemento.style.width = dados.w + "px";
    elemento.style.height = dados.h + "px";

    elemento.textContent = texto;

    return elemento;
}


// ================================
// CARREGAR NÍVEL
// ================================

function carregarNivel() {

    jogando = false;
    bloqueado = false;

    maze.innerHTML = "";

    const nivel = niveis[nivelAtual];


    // Título

    tituloNivel.textContent = nivel.titulo;

    contadorNivel.textContent =
        `NÍVEL ${nivelAtual + 1} / ${niveis.length}`;


    mensagem.textContent =
        "Clique no bloco verde para começar.";


    // ============================
    // CRIAR PAREDES
    // ============================

    nivel.paredes.forEach((parede, index) => {

    const wall =
        criarElemento("wall", parede);

    maze.appendChild(wall);


    // ==================================
    // ADICIONA MINÉRIOS ÀS PAREDES
    // ==================================

    adicionarMinerio(wall, index);

});


    // ============================
    // CRIAR INÍCIO
    // ============================

    const inicio =
        criarElemento(
            "start",
            nivel.inicio,
            "START"
        );

    maze.appendChild(inicio);


    // ============================
    // CRIAR FINAL
    // ============================

    const final =
        criarElemento(
            "finish",
            nivel.fim,
            "SAÍDA"
        );

    maze.appendChild(final);


    // ============================
    // ATIVAR JOGO
    // ============================

    inicio.addEventListener("click", () => {

        if (bloqueado) {
            return;
        }

        jogando = true;

        mensagem.textContent =
            "Agora siga pelo caminho até a saída!";

    });


    // ============================
    // COLISÃO
    // ============================

    const paredes =
        maze.querySelectorAll(".wall");

    paredes.forEach((parede) => {

        parede.addEventListener(
            "mouseenter",
            perdeu
        );

    });


    // ============================
    // CHEGADA
    // ============================

    final.addEventListener(
        "mouseenter",
        venceuNivel
    );

}




// ========================================
// MINÉRIOS DECORATIVOS
// ========================================

// ========================================
// MINÉRIOS DECORATIVOS
// ========================================

function adicionarMinerio(parede, index) {

    // Nem todas as paredes terão minério
    if (index % 2 !== 0) {
        return;
    }

    const minerios = [
        "ore-coal",
        "ore-iron",
        "ore-redstone",
        "ore-gold",
        "ore-lapis",
        "ore-emerald",
        "ore-diamond"
    ];

    // Escolhe o minério
    const tipo = minerios[index % minerios.length];

    // Cria o minério
    const ore = document.createElement("div");

    ore.classList.add("ore", tipo);

    // Descobre o tamanho da parede
    const largura = parseInt(parede.style.width);
    const altura = parseInt(parede.style.height);

    // Evita colocar minério em paredes muito pequenas
    if (largura < 40 || altura < 80) {
        return;
    }

    // Posição do minério dentro da parede
    ore.style.left =
        Math.max(8, largura / 2 - 15) + "px";

    ore.style.top =
        Math.max(15, altura / 2 - 30) + "px";

    // Coloca o minério dentro da parede
    parede.appendChild(ore);
}

// ================================
// PERDEU
// ================================

function perdeu() {

    if (!jogando || bloqueado) {
        return;
    }

    jogando = false;

    bloqueado = true;

    mensagem.textContent =
        "Você encostou na parede! Reiniciando...";

    maze.classList.add("erro");


    setTimeout(() => {

        maze.classList.remove("erro");

        carregarNivel();

    }, 700);

}


// ================================
// COMPLETOU O NÍVEL
// ================================

function venceuNivel() {

    if (!jogando || bloqueado) {
        return;
    }

    jogando = false;

    bloqueado = true;


    // Ainda existem níveis

    if (nivelAtual < niveis.length - 1) {

        mensagem.textContent =
            `Nível ${nivelAtual + 1} concluído!`;

        setTimeout(() => {

            nivelAtual++;

            carregarNivel();

        }, 900);

    }

    // Terminou o jogo

    else {

        mensagem.textContent =
            "Você encontrou a saída da mina!";

        setTimeout(() => {

            telaJogo.classList.add("escondido");

            telaFinal.classList.remove("escondido");

        }, 900);

    }

}


// ================================
// SAIR DO LABIRINTO
// ================================

maze.addEventListener("mouseleave", () => {

    if (!jogando || bloqueado) {
        return;
    }

    jogando = false;

    mensagem.textContent =
        "Você saiu da área do labirinto. Volte ao START.";

});
