// =============================================================
//  Inventário de Desktops recondicionados – Inforlandia
//  Grupo: 3   Elementos: Nicola, Rafael, Celeste, Aléxis
//  Correr no terminal, dentro desta pasta:  node inventario.js
// =============================================================

const fs = require("fs");

const FICHEIRO_INVENTARIO = "dados/inventario.csv";
const FICHEIRO_EXPORTACAO = "exportacao/kuantokusta.json";
const N_TESTES = 3; // quantos desktops a equipa testa hoje

// Cada desktop é um objeto com estas propriedades:
// { id, marca, modelo, processador, discoGB, grau, preco, stock, estado }

// ------------------------------------------------------------
// PARTE A – Ler o inventário (ficheiro CSV)
// ------------------------------------------------------------

// Lê o ficheiro CSV e devolve uma lista (array) de objetos.
function lerInventario(caminho) {
  const texto = fs.readFileSync(caminho, "utf-8").trim();
  const linhas = texto.split(/\r?\n/);
  const colunas = linhas[0].split(";").map(coluna => coluna.trim());
  const camposNumericos = new Set(["discoGB", "preco", "stock"]);
  const inventario = [];

  for (let i = 1; i < linhas.length; i++) {
    const valores = linhas[i].trim().split(";");
    const desktop = {};

    for (let j = 0; j < colunas.length; j++) {
      const coluna = colunas[j];
      const valor = valores[j].trim();

      desktop[coluna] = camposNumericos.has(coluna)
        ? Number(valor)
        : valor;
    }

    inventario.push(desktop);
  }

  return inventario;
}

// Já feito: mostra um desktop numa linha da consola.
function mostrarEquipamento(e) {
  console.log(`  ${e.id} | ${e.marca} ${e.modelo} | ${e.processador} | ${e.discoGB} GB | Grau ${e.grau} | ${e.preco} € | stock ${e.stock} | ${e.estado}`);
}

// Já feito: mostra um título e todos os desktops de uma lista.
function mostrarLista(titulo, lista) {
  console.log(`\n${titulo} (${lista.length})`);
  for (let i = 0; i < lista.length; i++) {
    mostrarEquipamento(lista[i]);
  }
}

// ------------------------------------------------------------
// PARTE B – Registar desktops
// ------------------------------------------------------------

// Devolve o desktop com este id, ou null se não existir.
function procurarPorId(inventario, id) {
  // TODO: percorrer a lista com um for e devolver o desktop com este id
    for (let i = 0; i < inventario.length; i++) // O for percorre a lista até encontrar o id pedido
      {
       if(inventario[i].id === id)
        // Se o computador que está na posição atual seja equivalente ao id pedido o ciclo para e o
        {
        return inventario[i]
       }
    }
     
  return null;
}

// Acrescenta um desktop novo. Recusa ids repetidos. Devolve true ou false.
function registarEquipamento(inventario, novo) {
  // TODO 1: se procurarPorId encontrar o id, mostrar um erro e devolver false
  // TODO 2: pôr novo.estado = "Por testar", fazer push e devolver true
  if (procurarPorId(inventario, novo.id) !== null) {
        console.log("Erro: Esse ID já existe!");
        return false;
    }
 
    novo.estado = "Por testar";
 
    inventario.push(novo);
 
    return true;
}

// ------------------------------------------------------------
// PARTE C – Pesquisar
// ------------------------------------------------------------
 
// Devolve os desktops cujo processador contém o texto (sem distinguir maiúsculas).
function pesquisarPorProcessador(inventario, texto) {
  const resultado = [];
  // TODO: percorrer o inventário e fazer push dos desktops cujo processador contém o texto
  //       Dica: e.processador.toLowerCase().includes(texto.toLowerCase()) {
 
  for (const e of inventario) {
    if (e.processador.toLowerCase().includes(texto.toLowerCase())) {
      resultado.push(e);
    }
  }
 
  return resultado
}

// ------------------------------------------------------------
// PARTE D – Ordenar por preço (do mais barato para o mais caro)
// ------------------------------------------------------------
 
// Ordena uma CÓPIA da lista (a original fica igual) e devolve a cópia.
function ordenarPorPreco(lista) {
  const copia = lista.slice(); // nova lista, mas com os mesmos apontadores
  for (let i = 0; i < copia.length - 1; i++) {
    for (let j = 0; j < copia.length - 1 - i; j++) {
      if (copia[j].preco > copia[j + 1].preco) {
      //       trocar as duas posições com uma variável aux
        const aux = copia[j]
        copia[j] = copia[j + 1]
        copia[j + 1] = aux
      }
    }
  }
  return copia;
}

// ------------------------------------------------------------
// PARTE E – Fila de testes (lista ligada)
// ------------------------------------------------------------
// Cada nó: { equipamento: <apontador para o desktop do inventário>, proximo: <nó seguinte ou null> }
 
// Já feito: cria uma fila vazia.
function criarFila() {
  return { cabeca: null };
}
 
// Acrescenta um desktop no FIM da fila.
function entrarNaFila(fila, equipamento) {
  const novo = { equipamento: equipamento, proximo: null };
 
  if (fila.cabeca === null) {
    fila.cabeca = novo;
    return;
  }
 
  let atual = fila.cabeca;
  while (atual.proximo !== null) {
    atual = atual.proximo;
  }
  atual.proximo = novo;
}
 
// Tira o PRIMEIRO da fila, marca-o como "Pronto" e devolve-o (ou null se a fila estiver vazia).
function tratarProximo(fila) {
  if (fila.cabeca === null) {
    return null;
  }
 
  const noRetirado = fila.cabeca;
  fila.cabeca = noRetirado.proximo;
  noRetirado.proximo = null;
  noRetirado.equipamento.estado = "Pronto";
 
  return noRetirado.equipamento;
}
 
// Mostra a fila assim:  DK-003 → DK-006 → DK-009 → null
function mostrarFila(fila) {
  let texto = "";
  let atual = fila.cabeca;
 
  while (atual !== null) {
    texto += `${atual.equipamento.id} → `;
    atual = atual.proximo;
  }
 
  console.log(`\nFila de testes: ${texto}null`);
}

// ------------------------------------------------------------
// PARTE F – Exportar para o marketplace (ficheiro JSON)
// ------------------------------------------------------------
 
// Grava só os desktops "Pronto" com stock > 0. Devolve quantos exportou.
function exportarMarketplace(caminho, inventario) {
  const produtos = [];
  // TODO 1: para cada desktop "Pronto" com stock > 0, fazer push de um objeto
  for (let i = 0; i < inventario.length; i++) {
    if (inventario[i].estado === "Pronto" && inventario[i].stock > 0) {
      produtos.push({
  //         { sku, titulo, preco, stock }  (titulo = marca + modelo + processador + disco)
        sku: inventario[i].id,
        titulo: inventario[i].marca + " " +
                inventario[i].modelo + " " +
                inventario[i].processador + " " +
                inventario[i].discoGB + "GB",
        preco: inventario[i].preco,
        stock: inventario[i].stock
      });
    }
  }
  // TODO 2: gravar com fs.writeFileSync(caminho, JSON.stringify(produtos, null, 2), "utf-8")
   fs.writeFileSync(caminho, JSON.stringify(produtos, null, 2), "utf-8");
 
  return produtos.length;
}
 
// Volta a LER o ficheiro exportado e devolve quantos desktops lá estão.
function verificarExportacao(caminho) {
  const dados = fs.readFileSync(caminho, "utf-8");
  const produtos = JSON.parse(dados);
 
  return produtos.length;
}

// ============================================================
// PROGRAMA PRINCIPAL (não é preciso mudar, só completar os 3 desktops novos)
// ============================================================

console.log("=== Inventário de Desktops recondicionados – Inforlandia ===");

// A. Ler o inventário
const inventario = lerInventario(FICHEIRO_INVENTARIO);
console.log(`Desktops lidos do ficheiro: ${inventario.length}`);

// B. Registar 3 desktops novos (escolham modelos reais, por exemplo na EliteDigital)
console.log("\nRegisto de desktops:");
registarEquipamento(inventario, { id: "DK-017", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
registarEquipamento(inventario, { id: "DK-018", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
registarEquipamento(inventario, { id: "DK-019", marca: "", modelo: "", processador: "", discoGB: 0, grau: "A", preco: 0, stock: 1 }); // TODO: completar
// Este tem de ser recusado (o id já existe):
registarEquipamento(inventario, { id: "DK-001", marca: "Teste", modelo: "Repetido", processador: "x", discoGB: 0, grau: "A", preco: 100, stock: 1 });
console.log(`Total no inventário: ${inventario.length}`);

// C. Pesquisar
const resultado = pesquisarPorProcessador(inventario, "i5");
mostrarLista("Desktops com processador i5", resultado);

// C. Apontadores: mudar o preço no resultado da pesquisa...
if (resultado.length > 0) {
  const escolhido = resultado[0];
  escolhido.preco = escolhido.preco - 10;
  const noInventario = procurarPorId(inventario, escolhido.id);
  console.log("\nApontadores:");
  console.log(`  Preço no resultado da pesquisa: ${escolhido.preco} €`);
  console.log(`  Preço no inventário: ${noInventario ? noInventario.preco : "?"} €`);
  console.log(`  É o mesmo objeto? ${escolhido === noInventario}`);
}

// D. Ordenar
const ordenados = ordenarPorPreco(inventario);
mostrarLista("Os 5 desktops mais baratos", ordenados.slice(0, 5));
console.log(`  O inventário original continua a começar em: ${inventario.length > 0 ? inventario[0].id : "?"}`);

// E. Fila de testes (lista ligada)
const fila = criarFila();
for (let i = 0; i < inventario.length; i++) {
  if (inventario[i].estado === "Por testar") {
    entrarNaFila(fila, inventario[i]);
  }
}
mostrarFila(fila);
console.log(`\nA equipa testa ${N_TESTES} desktops:`);
for (let i = 0; i < N_TESTES; i++) {
  const testado = tratarProximo(fila);
  if (testado !== null) {
    console.log(`  Testado: ${testado.id} ${testado.marca} ${testado.modelo} → ${testado.estado}`);
  }
}
mostrarFila(fila);

// F. Exportar e verificar
fs.mkdirSync("exportacao", { recursive: true });
const exportados = exportarMarketplace(FICHEIRO_EXPORTACAO, inventario);
const lidos = verificarExportacao(FICHEIRO_EXPORTACAO);
console.log(`\nExportados para ${FICHEIRO_EXPORTACAO}: ${exportados}`);
console.log(`Lidos de volta do ficheiro: ${lidos}`);
console.log(exportados === lidos && exportados > 0 ? "Exportação verificada ✔" : "Exportação com problemas ✘");
