# 💰 Gestão Financeira — Frontend

Este projeto representa o **frontend** de um sistema de gestão financeira pessoal/empresarial, desenvolvido com **React + TypeScript**, consumindo uma API REST.

O foco principal do projeto é **clareza arquitetural**, **componentização**, **separação de responsabilidades** e **simplicidade visual**, evitando complexidade desnecessária.

---

## 🧱 Estrutura Geral do Projeto

A aplicação foi organizada seguindo uma separação clara entre:

* **API (services)** → comunicação com o backend
* **Models** → tipagem e contratos de dados
* **Components** → componentes reutilizáveis (Modal, Botões, etc)
* **Pages / Features** → regras específicas de cada domínio (Transaction, Person, Category)
* **Styles** → CSS reutilizável e padronizado

Essa abordagem facilita manutenção, leitura e evolução do projeto.

---

## 📦 Models

Os models (`Transaction`, `Person`, `Category`) representam **exatamente o contrato da API**, evitando:

* uso excessivo de `any`
* erros de tipagem
* inconsistências de dados

Enums, como `TransactionType`, foram utilizados para garantir segurança e legibilidade ao lidar com regras de negócio.

---

## 🔌 Services (Camada de API)

Cada entidade possui um *service* dedicado (`transactionService`, `personService`, `categoryService`).

### Motivos das escolhas:

* Centralizar chamadas HTTP
* Evitar lógica de API espalhada nos componentes
* Facilitar troca de backend ou ajustes futuros

Exemplo de responsabilidades dos services:

* `list()` → buscar dados
* `create()` → criar registros
* `delete()` → remover registros

Os componentes **não sabem como a API funciona**, apenas consomem métodos prontos.

---

## 🧠 Componentes de Lista (List)

Exemplos:

* `TransactionList`
* `PersonList`

### Lógicas aplicadas:

* Uso de `useEffect` para carregamento inicial
* Estado `loading` para controle de feedback ao usuário
* Renderização condicional para listas vazias

```tsx
if (loading) return <p>Carregando...</p>;
```

Isso melhora a experiência do usuário e evita telas vazias ou confusas.

---

## 📝 Formulários (Forms)

Os formulários seguem um **padrão único de estrutura e estilo**, garantindo consistência visual e de código.

### Padrões adotados:

* `useState` para controle de inputs
* Validação manual simples antes do submit
* Feedback de erro direto ao usuário
* Reset do formulário após sucesso

### Exemplo de validação:

```ts
if (!description.trim()) {
  setError("Descrição é obrigatória.");
  return;
}
```

Essa abordagem evita chamadas inválidas à API e mantém o controle no frontend.

---

## 🔄 Regras de Negócio no Frontend

Algumas regras são tratadas diretamente no frontend para melhorar a UX:

### Exemplo:

* Pessoas menores de idade **não podem registrar Receita**

```ts
if (selectedPerson && selectedPerson.age < 18 && type === "Income") {
  setType("Expense");
}
```

Além disso:

* Categorias são filtradas dinamicamente conforme o tipo da transação

Isso reduz erros e orienta o usuário corretamente.

---

## 🎨 CSS e Estilização

O projeto utiliza **CSS simples e reutilizável**, sem frameworks externos.

### Decisões importantes:

* Classes genéricas (`form`, `form-row`, `form-actions`)
* Layout baseado em `grid` para alinhar labels e inputs
* Centralização automática dentro de modais

Benefícios:

* Visual limpo
* Fácil reaproveitamento
* Sem dependência de bibliotecas externas

---

## 🧩 Modal

O componente `Modal` foi criado para ser:

* Reutilizável
* Independente do conteúdo interno
* Controlado por `open` e `onClose`

Isso permite abrir qualquer formulário sem duplicar lógica de layout.

---

## ✅ Princípios Aplicados

* **Separation of Concerns**
* **Single Responsibility**
* **DRY (Don't Repeat Yourself)**
* **KISS (Keep It Simple, Stupid)**

O objetivo foi manter o código **simples, legível e evolutivo**.

---

## 🚀 Considerações Finais

Este frontend foi pensado para:

* ser fácil de entender
* ser fácil de manter
* refletir regras reais de negócio

A arquitetura permite crescer o sistema (relatórios, autenticação, permissões) sem necessidade de grandes refatorações.

---

📌 **Autor:** Vinicius Hiago
