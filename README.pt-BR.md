🇧🇷 Português | 🇺🇸 [English](README.md)

# SmartDocs.ai

SmartDocs.ai é uma base de conhecimento com IA que permite aos usuários armazenar, organizar e interagir com suas próprias informações por meio de busca semântica e chat com inteligência artificial.

O projeto combina gerenciamento de notas, busca semântica, embeddings, autenticação e uma interface de chat com IA.

## 📸 Preview

<p align="center">
  <img src="./public/screenshots/landing.png" width="700"/>
</p>

---

## 🚀 Demonstração

[Acessar o projeto](https://smart-docs-fmu0wz9wx-leticiardomingues-projects.vercel.app)

---

## 📌 Sobre o Projeto

SmartDocs.ai foi desenvolvido como um desafio técnico e projeto de portfólio, com foco na criação de uma plataforma inteligente de anotações.

O objetivo principal é permitir que usuários salvem informações pessoais e depois interajam com esses dados por meio de um chat com IA. Em vez de depender apenas de palavras exatas, o sistema utiliza busca semântica para entender o significado da pergunta e recuperar as notas mais relevantes.

---

## ✨ Funcionalidades

* Autenticação de usuários
* Criação, edição e exclusão de notas
* Isolamento de dados por usuário
* Geração automática de embeddings
* Busca semântica baseada nas notas
* Chat com IA baseado no próprio conteúdo do usuário
* Interface responsiva e minimalista
* Deploy em produção com Vercel

---

## 🧱 Stack Utilizada

* Next.js
* TypeScript
* Tailwind CSS
* Supabase (Auth + Banco de Dados + Edge Functions)
* OpenAI API
* Vercel

---

## 🧠 Como Funciona

```txt
Usuário cria uma nota
→ Nota é salva no Supabase
→ Uma Edge Function gera o embedding
→ O embedding é armazenado no banco
→ Usuário faz uma pergunta no chat
→ A busca semântica encontra notas relevantes
→ A IA responde usando esse contexto
```

---

## 🧩 Decisões Técnicas

### Por que Next.js?

Next.js foi escolhido por oferecer uma estrutura moderna baseada em React, excelente sistema de rotas e integração simples com a Vercel para deploy.

### Por que Supabase?

Supabase foi utilizado para centralizar autenticação, banco de dados e lógica de backend em um único ecossistema, facilitando o desenvolvimento e mantendo um fluxo próximo de produção.

### Por que embeddings?

Embeddings permitem realizar busca semântica, ou seja, o sistema entende o significado da pergunta em vez de depender apenas de correspondência exata de palavras.

### Por que Vercel?

A Vercel simplifica o processo de deploy e gerenciamento de variáveis de ambiente, além de integrar perfeitamente com aplicações Next.js.

---

## ⚔️ Desafios e Soluções

### Configuração do ambiente Supabase

Um dos primeiros desafios foi configurar corretamente as variáveis de ambiente e as chaves do Supabase.
A solução foi separar variáveis públicas das privadas e configurá-las corretamente na Vercel.

### Persistência dos embeddings

Houveram problemas com atualização incorreta de notas e embeddings.
A solução foi revisar o fluxo de dados e garantir que a nota fosse salva antes de gerar ou atualizar o embedding.

### Limpeza da estrutura do projeto

Arquivos não utilizados e artefatos do template inicial foram gerados durante o setup.
Eles foram removidos para manter o repositório limpo e intencional.

### Proteção do deploy

O deploy inicial exigia login na Vercel.
Isso foi resolvido desativando a proteção para permitir acesso público.

---

## 🔐 Segurança

A segurança foi considerada um ponto importante durante o desenvolvimento.

### Medidas atuais:

* Chaves de API não são expostas no repositório
* Variáveis sensíveis são armazenadas na Vercel
* Usuários só acessam suas próprias notas
* Políticas do Supabase reforçam o controle de acesso
* Requisições para OpenAI são feitas via backend

---

## 📌 Melhorias Futuras

* Melhorar a qualidade das respostas do chat
* Adicionar estados de loading e vazio
* Implementar respostas em streaming
* Melhorar o ranking semântico
* Adicionar testes automatizados
* Implementar limites de uso para requisições de IA
* Adicionar histórico de chat persistente por usuário com memória contextual
* Melhorar a experiência mobile
* Melhorar feedback de erros para o usuário

---

## 📸 Interface

<p align="center">
  <img src="./public/screenshots/list.png" width="700"/>
</p>

<p align="center">
  <img src="./public/screenshots/create.png" width="700"/>
</p>

<p align="center">
  <img src="./public/screenshots/chat.png" width="700"/>
</p>

---

## 🙏 Agradecimentos

Este projeto representa não apenas a aplicação final, mas todo o processo de tomada de decisões técnicas, resolução de problemas reais, evolução na segurança, organização do repositório e deploy de um sistema pronto para produção.

Obrigada por dedicar seu tempo para explorar este projeto.
