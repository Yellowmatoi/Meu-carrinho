# 🧠 Tarefa 1 — Mini sistema de carrinho

## 🎯 Objetivo

Criar um sistema simples de carrinho de compras no console que trabalhe:

* Variáveis
* Tipos primitivos (string, number, boolean, null/undefined)
* Arrays (lista de produtos)
* Objetos (produto e carrinho)
* Operadores aritméticos, comparação e lógicos
* Atribuição (=, +=, etc.)

---

## 📌 Requisitos

### 1. Produtos disponíveis

Crie uma lista (array) de objetos:

Cada produto deve ter:

* id (number)
* nome (string)
* preco (number)
* estoque (number)

---

### 2. Carrinho

Crie um objeto carrinho com:

* itens (array)
* total (number)

---

### 3. Regras de negócio

Implemente funções:

#### ➕ adicionarProduto(id, quantidade)

* Verifica se o produto existe
* Verifica se tem estoque suficiente
* Se existir no carrinho, soma quantidade
* Atualiza estoque
* Atualiza total usando operadores aritméticos e de atribuição

---

#### ❌ removerProduto(id, quantidade)

* Remove quantidade do carrinho
* Se quantidade chegar a 0, remove o item da lista
* Restaura estoque

---

#### 💰 calcularTotal()

* Recalcula o total do carrinho do zero
* Usa operadores aritméticos corretamente

---

### 4. Regras lógicas obrigatórias

Você deve usar pelo menos:

* `===` ou `!==` (comparação estrita)
* `&&` e `||`
* `>=`, `<=`
* `+=` e `-=`

---

## 🧪 Extras (se quiser subir nível)

* Não permitir estoque negativo
* Não permitir quantidade inválida (<= 0)
* Mostrar mensagem de erro clara no console

---

## 🧩 Desafio intelectual (importante)

Você provavelmente vai tentar “ir direto pro código funcionando”.

Mas o ponto aqui não é isso.

Pergunta crítica:

> Seu sistema consegue se manter correto se a ordem das operações mudar?

Se não, seu modelo mental ainda está frágil.
