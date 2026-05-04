🇺🇸 English | 🇧🇷 [Português](README.pt-BR.md)

# SmartDocs.ai

SmartDocs.ai is an AI-powered knowledge base that allows users to store, organize, and interact with their own information through semantic search and AI chat.

The project combines note management, semantic search, embeddings, authentication, and an AI chat interface.

## 📸 Preview:

<p align="center">
  <img src="./public/screenshots/landing.png" width="700"/>
</p>

---

## 🚀 Live Demo

[Access the project](https://smart-docs-fmu0wz9wx-leticiardomingues-projects.vercel.app)

---

## 📌 About the Project

SmartDocs.ai was built as a technical challenge and portfolio project focused on creating an intelligent note-taking platform.

The main goal is to allow users to save personal notes and later interact with them through an AI-powered chat. Instead of only searching by exact words, the app uses semantic search to understand the meaning behind the user's question and retrieve the most relevant notes.

---

## ✨ Features

* User authentication
* Create, edit and delete notes
* Per-user note isolation
* Automatic embedding generation
* Semantic search using stored notes
* AI chat based on the user's own knowledge base
* Responsive and minimal interface
* Production deployment with Vercel

---

## 🧱 Tech Stack

* Next.js
* TypeScript
* Tailwind CSS
* Supabase (Auth + Database + Edge Functions)
* OpenAI API
* Vercel

---

## 🧠 How It Works

```txt
User creates a note
→ Note is saved in Supabase
→ An Edge Function generates an embedding
→ The embedding is stored in the database
→ User asks a question in the chat
→ Semantic search finds relevant notes
→ AI answers using the retrieved context
```

---

## 🧩 Technical Decisions

### Why Next.js?

Next.js was chosen because it provides a modern React-based structure, excellent routing, and seamless integration with Vercel for deployment.

### Why Supabase?

Supabase was used to handle authentication, database, and backend logic in a single ecosystem. This simplifies development while still providing a production-ready backend.

### Why embeddings?

Embeddings allow the application to perform semantic search, meaning it can understand the intent behind a query instead of relying only on exact keyword matches.

### Why Vercel?

Vercel simplifies deployment and environment management, especially for Next.js applications, keeping sensitive keys secure.

---

## ⚔️ Challenges and Solutions

### Supabase environment configuration

One of the first challenges was correctly configuring Supabase keys and environment variables.
The solution was to separate public client variables from protected server-side variables and configure them properly in Vercel.

### Embedding persistence

There were issues with notes and embeddings not updating correctly.
The solution was to review the data flow and ensure that notes were saved before generating or updating embeddings.

### Project structure cleanup

Unused files and default template artifacts were created during setup.
These were removed to keep the repository clean and intentional.

### Deployment protection

The production deployment initially required Vercel authentication.
This was resolved by disabling deployment protection for public access.

---

## 🔐 Security Considerations

Security was treated as an important aspect of the project.

### Current measures:

* API keys are not exposed in the repository
* Sensitive environment variables are stored in Vercel
* Users can only access their own notes
* Supabase policies help enforce access control
* OpenAI requests are handled through backend logic

---

## 📌 Future Improvements

* Improve chat response quality
* Add loading and empty states
* Add streaming responses
* Improve semantic ranking
* Add automated tests
* Add usage limits for AI requests
* Add persistent chat history per user with contextual memory across sessions
* Improve mobile experience
* Improve user feedback for errors

---

## 📸 UI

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

## 🙏 Acknowledgements

This project represents not only the final application, but also the process of making technical decisions, debugging real-world issues, improving security awareness, organizing branches, and deploying a production-ready system.

Thank you for taking the time to explore this project.
