const prompt = require('prompt-sync')()
const fs = require('fs')

const fila = []
var senha = 0

var filaToWrite = []

function addToTXT() {
    var t = new Date().toLocaleTimeString("pt-PT", {hour: "2-digit", minute: "2-digit"})
    let registo = "["+ t+ "]" + " Senha " + senha + ".\n"
    fs.appendFileSync("atendimentos.txt", registo)
}

function removeTXT() {
    fs.writeFileSync("atendimentos.txt", "", "utf8")
}
removeTXT()

function tirarSenha() {
    senha += 1
    fila.push(senha)
    addToTXT()
    console.log("A sua senha é a "+senha)
}

function proximaSenha() {
    if (fila.length > 0) {
        console.log("Senha "+fila[0]+", dirija-se ao balcão.")
        fila.shift()
    } else {
        console.log("Não há ninguém à espera.")
    }
}

function mostrarFila() {
    if (!fila[0]) return
    for (let i = 0; i < fila.length; i++) {
        console.log(fila[i])
    }
}

var opcao = ""
while (opcao !== "0") {
    console.log("1. Tirar Senha")
    console.log("2. Chamr próximo")
    console.log("3. Ver fila")
    console.log("0. Sair")
    opcao = prompt("Opção: ")

    if (opcao === "1") tirarSenha()
    else if (opcao === "2") proximaSenha()
    else if (opcao === "3") mostrarFila()
    else if (opcao !== "0") console.log("Opção Invalida.") 
}
