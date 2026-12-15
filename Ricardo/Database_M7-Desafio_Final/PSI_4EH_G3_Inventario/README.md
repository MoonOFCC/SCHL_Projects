# 🖥️ Inforlandia – Refurbished Desktop Inventory System

> **Project Group:** Group 3 (Nicola, Rafael, Celeste, Aléxis)  
> **Runtime Environment:** Node.js (`node inventario.js`)  
> **Data Formats:** CSV (Input) & JSON (Marketplace Export)

---

## 📖 Overview

The **Inforlandia Inventory System** is a Node.js command-line application designed to manage the lifecycle of refurbished desktop computers. From reading raw CSV stock files and registering new hardware to managing a technical testing queue and exporting ready-to-sell units to a marketplace (KuantoKusta), this system demonstrates core programming concepts including file I/O, object references (pointers), sorting algorithms, and linked lists.

---

## ⚙️ Configuration & Data Model

### Global Constants
| Constant | Value | Description |
| :--- | :--- | :--- |
| `FICHEIRO_INVENTARIO` | `"dados/inventario.csv"` | Path to the source CSV database. |
| `FICHEIRO_EXPORTACAO` | `"exportacao/kuantokusta.json"` | Destination path for marketplace-ready JSON data. |
| `N_TESTES` | `3` | Daily testing capacity (number of units processed per run). |

### Desktop Object Schema
Every desktop in the inventory is represented in memory as a JavaScript object with the following properties:
```javascript
{
  id: "DK-001",          // String: Unique identifier
  marca: "Dell",         // String: Manufacturer brand
  modelo: "OptiPlex",    // String: Product model
  processador: "i5",     // String: CPU specification
  discoGB: 512,          // Number: Storage capacity in GB
  grau: "A",             // String: Refurbishment condition grade
  preco: 250,            // Number: Price in Euros (€)
  stock: 2,              // Number: Available quantity
  estado: "Pronto"       // String: Status ("Por testar" or "Pronto")
}
```

---

## 🧩 Core Features & Methods

The codebase is modularized into six distinct functional sections (**Parts A through F**).

### Part A: CSV Parsing & Console Display
Handles reading raw text data from disk, converting it into structured JavaScript objects, and formatting console output.

* **`lerInventario(caminho)`**
  * **Purpose:** Reads a semicolon-delimited (`;`) CSV file synchronously using `fs.readFileSync`.
  * **How it works:** Splits the file into lines, extracts headers from the first row, and iterates through subsequent rows to build desktop objects. It uses a `Set` (`camposNumericos`) to automatically cast `discoGB`, `preco`, and `stock` from strings into JavaScript `Number` types.
  * **Returns:** `Array<Object>` (The complete inventory list).
* **`mostrarEquipamento(e)`**
  * **Purpose:** Formats and prints a single desktop's specifications cleanly on one console line.
* **`mostrarLista(titulo, lista)`**
  * **Purpose:** Prints a section header with the item count, then iterates through the provided array calling `mostrarEquipamento()` for each item.

---

### Part B: Inventory Registration & Validation
Ensures data integrity when adding new stock to the system by preventing duplicate IDs.

* **`procurarPorId(inventario, id)`** *(Implemented)*
  * **Purpose:** Performs a linear search across the inventory array to locate a desktop by its unique `id`.
  * **Returns:** The matching desktop `Object` (reference), or `null` if not found.
* **`registarEquipamento(inventario, novo)`** *(Implemented)*
  * **Purpose:** Safely appends a new desktop to the inventory.
  * **How it works:** Calls `procurarPorId()` first. If the ID already exists, it logs an error message and aborts (`false`). Otherwise, it initializes `novo.estado = "Por testar"`, pushes the object to the array, and returns `true`.

---

### Part C: Search & Object References (Pointers)
Demonstrates case-insensitive string filtering and how JavaScript handles memory references across arrays.

* **`pesquisarPorProcessador(inventario, texto)`** *(Implemented)*
  * **Purpose:** Filters the inventory for desktops whose CPU matches a given search query.
  * **How it works:** Normalizes both the desktop's processor string and the search query using `.toLowerCase()` before checking `.includes()`, ensuring case-insensitive matching (e.g., `"i5"` matches `"Intel Core i5-8500"`).
  * **Returns:** `Array<Object>` containing matching desktops.
* **Memory Reference Demonstration (Main Program):**
  * When an item's price is modified in the `resultado` search array, the price in the main `inventario` array updates simultaneously. This occurs because `pesquisarPorProcessador` copies **object references (pointers)** rather than cloning the objects themselves.

---

### Part D: Non-Destructive Sorting
Orders inventory items by price without altering the original dataset's sequence.

* **`ordenarPorPreco(lista)`** *(To Be Completed)*
  * **Purpose:** Sorts desktops in ascending order by `preco` (cheapest to most expensive).
  * **How it works:** Creates a shallow copy of the array using `lista.slice()` so the original array remains untouched. Implements a **Bubble Sort** algorithm using nested loops to compare adjacent elements (`copia[j].preco > copia[j + 1].preco`) and swap them via a temporary variable (`aux`).
  * **Returns:** A new sorted `Array<Object>`.

---

### Part E: Technical Testing Queue (Linked List)
Implements a custom **FIFO (First-In, First-Out) Singly Linked List** to manage desktops awaiting technical inspection.

* **Node Structure:** `{ equipamento: <Desktop Reference>, proximo: <Next Node | null> }`
* **`criarFila()`**
  * **Purpose:** Initializes an empty queue object with `cabeca: null`.
* **`entrarNaFila(fila, equipamento)`** *(To Be Completed)*
  * **Purpose:** Enqueues a desktop at the **end** of the linked list.
  * **Logic:** If `fila.cabeca` is `null`, the new node becomes the head. Otherwise, traverses the list with a `while` loop until `proximo === null` and links the new node there.
* **`tratarProximo(fila)`** *(To Be Completed)*
  * **Purpose:** Dequeues the **first** desktop in line, updates its status, and returns it.
  * **Logic:** If empty, returns `null`. Otherwise, saves the current head, advances `fila.cabeca` to `cabeca.proximo`, updates the desktop's `estado` to `"Pronto"`, and returns the desktop object.
* **`mostrarFila(fila)`** *(To Be Completed)*
  * **Purpose:** Traverses the linked list from `cabeca` to `null`, printing a visual chain of IDs (e.g., `DK-003 → DK-006 → DK-009 → null`).

---

### Part F: Marketplace JSON Export & Verification
Filters sellable stock and serializes it into a standardized JSON format for external e-commerce integration.

* **`exportarMarketplace(caminho, inventario)`** *(To Be Completed)*
  * **Purpose:** Exports eligible desktops to a JSON file.
  * **Eligibility Criteria:** `estado === "Pronto"` **AND** `stock > 0`.
  * **Mapping:** Transforms valid desktops into marketplace objects: `{ sku, titulo, preco, stock }` (where `titulo` combines brand, model, CPU, and storage). Writes formatted JSON (`JSON.stringify(..., null, 2)`) to disk.
  * **Returns:** `Number` of exported products.
* **`verificarExportacao(caminho)`** *(To Be Completed)*
  * **Purpose:** Validates data integrity after writing to disk by reading the JSON file back, parsing it with `JSON.parse()`, and returning the array length to confirm it matches the exported count.

---

## 🚀 Execution Workflow

When `node inventario.js` is executed, the main script runs through a 6-step pipeline:

1. **Load:** Imports initial stock from `dados/inventario.csv`.
2. **Register:** Attempts to add 3 new desktops (`DK-017` to `DK-019`) and tests duplicate rejection using `DK-001`.
3. **Query & Mutate:** Searches for `"i5"` processors and applies a `10 €` discount to the first result to verify shared object references.
4. **Sort:** Displays the top 5 cheapest desktops while proving the original inventory order remains intact.
5. **Test Queue:** Populates the linked list with all `"Por testar"` units, processes `N_TESTES` (3) units to `"Pronto"`, and displays the updated queue.
6. **Export:** Creates the `exportacao/` directory, writes `kuantokusta.json`, and verifies the file read-back.
