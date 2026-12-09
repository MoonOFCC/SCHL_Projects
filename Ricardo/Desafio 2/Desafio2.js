const prompt = require('prompt-sync')()
const fs = require('fs')

var palavras = []

var pilhaAnular = {type: "", val: ""}
var pilhaRefazer = {type: "", val: ""}

function guardarTXT() {
    fs.appendFileSync("documento.txt", palavras.join(" "))
}

function showText() {
    console.log(palavras.join(" "))
}

function undoCtrl() {
    pilhaRefazer.type = pilhaAnular.type
    pilhaRefazer.val = pilhaAnular.val

    pilhaAnular = {type: "", val: ""}
}

function redoCtrl() {
    pilhaAnular.type = pilhaRefazer.type
    pilhaAnular.val = pilhaRefazer.val

    pilhaRefazer = {type: "", val: ""}
}

function refazerTXT() {
    if (pilhaRefazer.type == "write") {
        palavras.pop()
    } else if (pilhaRefazer.type == "delete") {
        palavras.push(pilhaRefazer.val)
    } else {console.log("Sem nada para refazer."); return}
    redoCtrl()
}

function anularTXT() {
    if (pilhaAnular.type == "write") {
        palavras.push(pilhaAnular.val)
    } else if (pilhaAnular.type == "delete") {
        palavras.pop()
    } else {console.log("Sem nada para anular."); return}
    undoCtrl()
}

function escreverTXT(msg) {
    if (!msg) msg = prompt("Palavra: ").split(" ")[0]
    palavras.push(msg)
    pilhaAnular = {type: "delete", val: msg}
    pilhaRefazer = {type: "", val: ""}
}

function apagarTXT() {
    if (!palavras[0]) {console.log("Sem palavras para apagar."); return}
    pilhaAnular = {type: "write", val: palavras[palavras.length-1]}
    pilhaRefazer = {type: "", val: ""}
        
    palavras.pop()
    console.log("Ultima palavra apagada do texto.")
}

var opcao = ""
while (opcao !== "0") {
    console.log("1. Escrever")
    console.log("2. Apagar")
    console.log("3. Anular")
    console.log("4. Refazer")
    console.log("5. Guardar")
    console.log("0. Sair")
    opcao = prompt("Opção: ")

    var checkParts = opcao.split(" ")

    if (checkParts[0] === "1") {if (checkParts[1]) {escreverTXT(checkParts[1])} else escreverTXT()}
    else if (checkParts[0] === "2") apagarTXT()
    else if (checkParts[0] === "3") anularTXT()
    else if (checkParts[0] === "4") refazerTXT()
    else if (checkParts[0] === "5") guardarTXT()
    else if (checkParts[0] !== "0") console.log("Opção Invalida.")

    showText()
}
