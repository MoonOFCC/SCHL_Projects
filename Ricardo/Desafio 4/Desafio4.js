const prompt = require('prompt-sync')()
const fs = require('fs')
const path = require('path')

var ficheiro = path.join(__dirname, "linha.txt")
var inicio = null

function criarEstacao(nome) {
    return {
        nome: nome,
        proxima: null
    }
}

function saveTXT() {
    if (inicio === null) {
        console.log("ERRO: A linha está vazia. Ficheiro não alterado.")
        return
    }

    var t = ""
    var atual = inicio

    while (atual !== null) {
        t += atual.nome + "\n"
        atual = atual.proxima
    }

    fs.writeFileSync(ficheiro, t, "utf8")
    console.log("Linha guardada com sucesso.")
}

function getTXT(line) {
    if (!fs.existsSync(ficheiro)) return ""

    var t = fs.readFileSync(ficheiro, "utf8")

    if (line && line > 0) {
        var linhas = t.split(/\r?\n/)
        return linhas[line - 1] || ""
    }

    return t
}

function fastProcessTXT() {
    if (!fs.existsSync(ficheiro)) {
        console.log("Ficheiro linha.txt não encontrado.")
        return
    }

    var t = getTXT()
    var linhas = t.split(/\r?\n/)

    inicio = null
    var atual = null

    for (var nome of linhas) {
        nome = nome.trim()

        if (!nome) continue

        var nova = criarEstacao(nome)

        if (inicio === null) {
            inicio = nova
            atual = nova
        } else {
            atual.proxima = nova
            atual = nova
        }
    }

    if (inicio === null) {
        console.log("O ficheiro está vazio.")
    } else {
        console.log("Linha carregada com sucesso.")
    }
}

function procurar(name) {
    var atual = inicio

    while (atual !== null) {
        if (atual.nome === name) return atual
        atual = atual.proxima
    }

    return null
}

function mostrarLinha() {
    var atual = inicio

    if (atual === null) {
        console.log("A linha está vazia.")
        return
    }

    var t = ""

    while (atual !== null) {
        t += atual.nome

        if (atual.proxima !== null) t += " -> "

        atual = atual.proxima
    }

    console.log(t)
}

function inserirTXT() {
    var nome = prompt("Estação existente: ")
    var atual = procurar(nome)

    if (atual === null) {
        console.log("Estação não encontrada.")
        return
    }

    var novoNome = prompt("Nova estação: ")

    if (!novoNome.trim()) {
        console.log("Nome inválido.")
        return
    }

    if (procurar(novoNome.trim()) !== null) {
        console.log("Essa estação já existe.")
        return
    }

    var nova = criarEstacao(novoNome.trim())

    nova.proxima = atual.proxima
    atual.proxima = nova

    console.log("Estação inserida com sucesso.")
}

function apagarTXT() {
    var nome = prompt("Estação a fechar: ")

    if (inicio === null) {
        console.log("A linha está vazia.")
        return
    }

    if (inicio.nome === nome) {
        inicio = inicio.proxima
        console.log("Estação removida.")
        return
    }

    var atual = inicio

    while (atual.proxima !== null) {
        if (atual.proxima.nome === nome) {
            atual.proxima = atual.proxima.proxima
            console.log("Estação removida.")
            return
        }

        atual = atual.proxima
    }

    console.log("Estação não encontrada.")
}

function percursoTXT() {
    var origem = prompt("Origem: ")
    var destino = prompt("Destino: ")

    var atual = procurar(origem)

    if (atual === null) {
        console.log("Origem não encontrada.")
        return
    }

    var t = atual.nome
    var paragens = 0

    while (atual.nome !== destino) {
        atual = atual.proxima

        if (atual === null) {
            console.log("Destino não encontrado depois da origem.")
            return
        }

        t += " -> " + atual.nome
        paragens++
    }

    console.log(t)
    console.log("Paragens até ao destino: " + paragens)
}

fastProcessTXT()

var opcao = ""

while (opcao !== "0") {
    console.log("1. Mostrar linha")
    console.log("2. Inserir estação")
    console.log("3. Fechar estação")
    console.log("4. Percurso")
    console.log("0. Guardar e sair")

    opcao = prompt("Opção: ")

    if (opcao === "1") mostrarLinha()
    else if (opcao === "2") inserirTXT()
    else if (opcao === "3") apagarTXT()
    else if (opcao === "4") percursoTXT()
    else if (opcao === "0") saveTXT()
    else console.log("Opção inválida.")
}
