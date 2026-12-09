const prompt = require('prompt-sync')()
const fs = require('fs')
const path = require('path')

var ficheiro = path.join(__dirname, "playlist.json")

var cabeca = null
var cauda = null
var atual = null

function criarMusica(titulo, artista) {
    return {
        titulo: titulo,
        artista: artista,
        proxima: null,
        anterior: null
    }
}

function saveTXT() {
    var playlist = []
    var musica = cabeca

    while (musica !== null) {
        playlist.push({
            titulo: musica.titulo,
            artista: musica.artista
        })

        musica = musica.proxima
    }

    fs.writeFileSync(ficheiro, JSON.stringify(playlist, null, 4), "utf8")
    console.log("Playlist guardada com sucesso.")
}

function getTXT() {
    if (!fs.existsSync(ficheiro)) return []

    try {
        var t = fs.readFileSync(ficheiro, "utf8")
        var playlist = JSON.parse(t)

        if (!Array.isArray(playlist)) return []

        return playlist
    } catch (erro) {
        console.log("Erro ao ler playlist.json.")
        return null
    }
}

function fastProcessTXT() {
    var playlist = getTXT()

    if (playlist === null) return

    cabeca = null
    cauda = null
    atual = null

    for (var musica of playlist) {
        if (!musica.titulo || !musica.artista) continue

        adicionarMusica(musica.titulo, musica.artista)
    }

    atual = cabeca
}

function procurar(titulo) {
    var musica = cabeca

    while (musica !== null) {
        if (musica.titulo === titulo) return musica

        musica = musica.proxima
    }

    return null
}

function adicionarMusica(titulo, artista) {
    var nova = criarMusica(titulo, artista)

    if (cabeca === null) {
        cabeca = nova
        cauda = nova
        atual = nova
    } else {
        cauda.proxima = nova
        nova.anterior = cauda
        cauda = nova
    }
}

function adicionarTXT() {
    var titulo = prompt("Título: ").trim()
    var artista = prompt("Artista: ").trim()

    if (!titulo || !artista) {
        console.log("Título ou artista inválido.")
        return
    }

    adicionarMusica(titulo, artista)

    console.log("Música adicionada com sucesso.")
}

function mostrarTXT() {
    var musica = cabeca
    var numero = 1

    if (musica === null) {
        console.log("A playlist está vazia.")
        return
    }

    while (musica !== null) {
        var t = numero + ". " + musica.titulo + " - " + musica.artista

        if (musica === atual) t += "  < a tocar"

        console.log(t)

        musica = musica.proxima
        numero++
    }
}

function removerTXT() {
    var titulo = prompt("Título da música: ")
    var musica = procurar(titulo)

    if (musica === null) {
        console.log("Música não encontrada.")
        return
    }

    if (musica.anterior !== null) {
        musica.anterior.proxima = musica.proxima
    } else {
        cabeca = musica.proxima
    }

    if (musica.proxima !== null) {
        musica.proxima.anterior = musica.anterior
    } else {
        cauda = musica.anterior
    }

    if (atual === musica) {
        if (musica.proxima !== null) {
            atual = musica.proxima
        } else {
            atual = musica.anterior
        }
    }

    console.log("Música removida com sucesso.")
}

function tocarSeguinte() {
    if (atual === null) {
        console.log("A playlist está vazia.")
        return
    }

    if (atual.proxima !== null) {
        atual = atual.proxima
    } else {
        atual = cabeca
    }

    console.log("A tocar: " + atual.titulo + " - " + atual.artista)
}

fastProcessTXT()

var opcao = ""

while (opcao !== "0") {
    console.log("\n1. Adicionar")
    console.log("2. Remover")
    console.log("3. Mostrar")
    console.log("4. Tocar seguinte")
    console.log("0. Guardar e sair")

    opcao = prompt("Opção: ")

    if (opcao === "1") adicionarTXT()
    else if (opcao === "2") removerTXT()
    else if (opcao === "3") mostrarTXT()
    else if (opcao === "4") tocarSeguinte()
    else if (opcao === "0") saveTXT()
    else console.log("Opção inválida.")
}
