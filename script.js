const texto = document.getElementById("texto")
const sim = document.getElementById("sim")
const nao = document.getElementById("nao")
const mensagem = document.getElementById("mensagem")
const musica = document.getElementById("musica")

let segundaFase = false

const frases = [
    "Tem certeza? 😢",
    "😭😭😭😭😢😢😞",
    "Grrrr 😡😡😡",
    "Clica no simmmmmmmmmmmmmmmmmm.",
    "Vou te estourar na calçada se continuar tentando isso.",
    "O sim é bem melhor."
]

// ===============================
// PRIMEIRA FASE
// ===============================

sim.addEventListener("click", () => {

    // PRIMEIRA FASE
    if (!segundaFase) {

        segundaFase = true

        texto.innerText =
            "Brincadeirinha. Quer namorar comigo? 🥰😘"

        mensagem.innerText = ""

        return
    }

    // SEGUNDA FASE
    musica.play()

    iniciarChuva()

    mostrarMural()

})

nao.addEventListener("click", () => {

    // PRIMEIRA FASE
    if (!segundaFase) {

        segundaFase = true

        texto.innerText =
            "Brincadeirinha. Quer namorar comigo? 🥰😘"

        mensagem.innerText = ""

        // MOVE O BOTÃO IMEDIATAMENTE
        moverBotao()

        return
    }

})

// ===============================
// BOTÃO NÃO FUGINDO
// ===============================

nao.addEventListener("mouseover", () => {

    if (!segundaFase) return

    moverBotao()

    // FRASE ALEATÓRIA
    const fraseAleatoria =
        frases[Math.floor(Math.random() * frases.length)]

    mensagem.innerText = fraseAleatoria

})

// ===============================
// FUNÇÃO MOVER BOTÃO
// ===============================

function moverBotao() {

    const larguraTela =
        window.innerWidth - nao.offsetWidth

    const alturaTela =
        window.innerHeight - nao.offsetHeight

    const novaPosicaoX =
        Math.random() * larguraTela

    const novaPosicaoY =
        Math.random() * alturaTela

    nao.style.position = "fixed"

    nao.style.left = `${novaPosicaoX}px`
    nao.style.top = `${novaPosicaoY}px`

}

// ===============================
// CHUVA DE EMOJIS
// ===============================

function iniciarChuva() {

    const emojis = ["💖", "🔥", "😈"]

    setInterval(() => {

        const emoji = document.createElement("div")

        emoji.classList.add("emoji")

        emoji.innerText =
            emojis[Math.floor(Math.random() * emojis.length)]

        emoji.style.left =
            Math.random() * 100 + "vw"

        emoji.style.animationDuration =
            (Math.random() * 3 + 2) + "s"

        document.body.appendChild(emoji)

        setTimeout(() => {
            emoji.remove()
        }, 5000)

    }, 200)

}

// ===============================
// MOSTRAR MURAL
// ===============================

function mostrarMural() {

    // ESCONDE TEXTO E BOTÕES

    texto.style.display = "none"

    document.querySelector(".botoes").style.display = "none"

    mensagem.style.display = "none"

    // MOSTRA MURAL

    document.getElementById("mural").style.display = "block"

}