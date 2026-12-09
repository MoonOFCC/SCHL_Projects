const prompt = require('prompt-sync')()
const fs = require('fs')
const path = require('path')

var ficheiro = path.join(__dirname, "rede.json")

var utilizadores = []
var proximoID = 1

function criarUtilizador(id, nome) {
    return {
        id: id,
        nome: nome,
        segue: []
    }
}

function saveTXT() {
    var rede = []

    for (var utilizador of utilizadores) {
        var segueIDs = []

        for (var seguido of utilizador.segue) {
            segueIDs.push(seguido.id)
        }

        rede.push({
            id: utilizador.id,
            nome: utilizador.nome,
            segue: segueIDs
        })
    }

    fs.writeFileSync(ficheiro, JSON.stringify(rede, null, 4), "utf8")
    console.log("Rede guardada com sucesso.")
}

function getTXT() {
    if (!fs.existsSync(ficheiro)) return []

    try {
        var t = fs.readFileSync(ficheiro, "utf8")
        var rede = JSON.parse(t)

        if (!Array.isArray(rede)) return []

        return rede
    } catch (erro) {
        console.log("Erro ao ler rede.json.")
        return null
    }
}

function fastProcessTXT() {
    var rede = getTXT()

    if (rede === null) return

    utilizadores = []
    proximoID = 1

    for (var dados of rede) {
        var novo = criarUtilizador(dados.id, dados.nome)

        utilizadores.push(novo)

        if (dados.id >= proximoID) {
            proximoID = dados.id + 1
        }
    }

    for (var i = 0; i < rede.length; i++) {
        for (var id of rede[i].segue) {
            var seguido = procurarID(id)

            if (seguido !== null) {
                utilizadores[i].segue.push(seguido)
            }
        }
    }
}

function procurar(name) {
    for (var utilizador of utilizadores) {
        if (utilizador.nome === name) return utilizador
    }

    return null
}

function procurarID(id) {
    for (var utilizador of utilizadores) {
        if (utilizador.id === id) return utilizador
    }

    return null
}

function criarUtilizadorTXT() {
    var nome = prompt("Nome: ").trim()

    if (!nome) {
        console.log("Nome inválido.")
        return
    }

    if (procurar(nome) !== null) {
        console.log("Esse utilizador já existe.")
        return
    }

    var novo = criarUtilizador(proximoID, nome)

    utilizadores.push(novo)
    proximoID++

    console.log("Utilizador criado com sucesso. ID: " + novo.id)
}

function seguirTXT() {
    var nome1 = prompt("Quem quer seguir: ")
    var nome2 = prompt("Quem quer seguir: ")

    var utilizador1 = procurar(nome1)
    var utilizador2 = procurar(nome2)

    if (utilizador1 === null || utilizador2 === null) {
        console.log("Um ou ambos os utilizadores não existem.")
        return
    }

    if (utilizador1 === utilizador2) {
        console.log("Não podes seguir-te a ti próprio.")
        return
    }

    if (utilizador1.segue.includes(utilizador2)) {
        console.log("Já segue esse utilizador.")
        return
    }

    utilizador1.segue.push(utilizador2)

    console.log(nome1 + " agora segue " + nome2 + ".")
}

function quemSegueTXT() {
    var nome = prompt("Nome: ")
    var utilizador = procurar(nome)

    if (utilizador === null) {
        console.log("Utilizador não encontrado.")
        return
    }

    console.log("Utilizadores que " + nome + " segue:")

    if (utilizador.segue.length === 0) {
        console.log("Não segue ninguém.")
        return
    }

    for (var seguido of utilizador.segue) {
        console.log(seguido.nome)
    }
}

function seguidoresTXT() {
    var nome = prompt("Nome: ")
    var utilizador = procurar(nome)

    if (utilizador === null) {
        console.log("Utilizador não encontrado.")
        return
    }

    console.log("Seguidores de " + nome + ":")

    var encontrados = 0

    for (var pessoa of utilizadores) {
        if (pessoa.segue.includes(utilizador)) {
            console.log(pessoa.nome)
            encontrados++
        }
    }

    if (encontrados === 0) console.log("Não tem seguidores.")
}

function comumTXT() {
    var nome1 = prompt("Utilizador A: ")
    var nome2 = prompt("Utilizador B: ")

    var utilizador1 = procurar(nome1)
    var utilizador2 = procurar(nome2)

    if (utilizador1 === null || utilizador2 === null) {
        console.log("Um ou ambos os utilizadores não existem.")
        return
    }

    console.log("Seguidos por " + nome1 + " e " + nome2 + ":")

    var encontrados = 0

    for (var pessoa of utilizador1.segue) {
        if (utilizador2.segue.includes(pessoa)) {
            console.log(pessoa.nome)
            encontrados++
        }
    }

    if (encontrados === 0) console.log("Não existem seguidos em comum.")
}

function mudarNomeTXT() {
    var nome = prompt("Nome atual: ")
    var utilizador = procurar(nome)

    if (utilizador === null) {
        console.log("Utilizador não encontrado.")
        return
    }

    var novoNome = prompt("Novo nome: ").trim()

    if (!novoNome) {
        console.log("Nome inválido.")
        return
    }

    if (procurar(novoNome) !== null) {
        console.log("Esse nome já está a ser utilizado.")
        return
    }

    utilizador.nome = novoNome

    console.log("Nome alterado com sucesso.")
}

function sugestoesTXT() {
    var nome = prompt("Nome: ")
    var utilizador = procurar(nome)

    if (utilizador === null) {
        console.log("Utilizador não encontrado.")
        return
    }

    var sugestoes = []

    for (var seguido of utilizador.segue) {
        for (var pessoa of seguido.segue) {
            if (pessoa !== utilizador &&
                !utilizador.segue.includes(pessoa) &&
                !sugestoes.includes(pessoa)) {

                sugestoes.push(pessoa)
            }
        }
    }

    console.log("Sugestões para " + nome + ":")

    if (sugestoes.length === 0) {
        console.log("Não existem sugestões.")
        return
    }

    for (var pessoa of sugestoes) {
        console.log(pessoa.nome)
    }
}

fastProcessTXT()

var opcao = ""

while (opcao !== "0") {
    console.log("\n1. Criar utilizador")
    console.log("2. Seguir")
    console.log("3. Quem segue")
    console.log("4. Seguidores")
    console.log("5. Em comum")
    console.log("6. Mudar nome")
    console.log("7. Sugestões")
    console.log("0. Guardar e sair")

    opcao = prompt("Opção: ")

    if (opcao === "1") criarUtilizadorTXT()
    else if (opcao === "2") seguirTXT()
    else if (opcao === "3") quemSegueTXT()
    else if (opcao === "4") seguidoresTXT()
    else if (opcao === "5") comumTXT()
    else if (opcao === "6") mudarNomeTXT()
    else if (opcao === "7") sugestoesTXT()
    else if (opcao === "0") saveTXT()
    else console.log("Opção inválida.")
}
