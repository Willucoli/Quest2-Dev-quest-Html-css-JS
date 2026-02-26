# 📩 Formulário de Contato com Validação em JavaScript

Formulário de contato interativo desenvolvido com **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, com validação dinâmica de campos obrigatórios e feedback visual para o usuário.

---

## 🔗 Demonstração

> 

---

## 🚀 Tecnologias Utilizadas

- HTML5  
- CSS3  
- JavaScript (ES6+)  
- Fonte: Google Fonts (Roboto)

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de praticar:

- Manipulação do DOM  
- Eventos com `addEventListener`  
- Percorrer elementos com `forEach`  
- Manipulação dinâmica de classes  
- Lógica de validação de formulário  
- Organização de estrutura de projeto  

---

## ⚙️ Funcionalidades

- ✅ Validação de campos obrigatórios  
- ✅ Exibição de mensagem de erro  
- ✅ Feedback visual para campos válidos e inválidos  
- ✅ Estrutura organizada de pastas  
- ✅ Código limpo e de fácil entendimento  

---

## 🧠 Como Funciona

Ao clicar no botão **Enviar**:

1. Todos os campos com a classe `.input` são selecionados.
2. O JavaScript percorre cada campo usando `forEach`.
3. Se o campo estiver vazio:
   - Adiciona classe de erro
   - Remove classe de sucesso
   - Exibe mensagem de "campo obrigatório"
4. Se o campo estiver preenchido:
   - Adiciona classe de sucesso
   - Remove classe de erro
   - Esconde mensagem de erro

### Principais métodos utilizados

```javascript
addEventListener()
classList.add()
classList.remove()
forEach()
if/else