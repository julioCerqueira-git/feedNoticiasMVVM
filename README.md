# 📰 Feed Notícias — MVVM (React Native + Expo)

## 📘 Visão Geral
Aplicativo desenvolvido como atividade da disciplina **Dispositivos Móveis (PDM)**, com o objetivo de aplicar a **arquitetura MVVM** em um projeto real.

O app exibe um **feed de notícias** obtido de uma API e possui **login funcional**, seguindo boas práticas de separação entre **Model**, **ViewModel** e **View**.

---

## 🧩 Conceitos de Arquitetura (MVVM)
- **View (Interface):** Responsável apenas por exibir os dados e interagir com o usuário.  
  👉 Exemplo: telas de Login e Feed de Notícias.
- **ViewModel (Lógica de Apresentação):** Gerencia o estado e as ações da View.  
  👉 Exemplo: hooks como `useLogin` e `useFeed`.
- **Model (Dados e Regras):** Define entidades e realiza acesso aos dados (API, serviços etc).  
  👉 Exemplo: `User`, `Post`, `LoginService` e `FeedService`.

---

## 🧠 Estrutura e Responsabilidades

### **📱 View**
- Contém apenas layout e interações com o usuário.
- Usa os hooks do ViewModel para acessar dados e ações.
- Exemplo:  
  - `LoginScreen.tsx` → Tela de autenticação.  
  - `FeedScreen.tsx` → Lista de notícias.

### **🧮 ViewModel**
- Controla os estados (`loading`, `error`, `data`) e ações (como `login()` e `refreshFeed()`).
- Recebe os dados dos serviços e fornece para a View.
- Exemplo:  
  - `useLogin.ts`  
  - `useFeed.ts`

### **🧱 Model**
- Define estruturas de dados e serviços.
- Exemplo:  
  - `User.ts`, `Post.ts` (entidades)  
  - `LoginService.ts`, `FeedService.ts` (requisições à API)

---

## 📁 Estrutura de Pastas
```bash
/ (raiz)
├── app.json
├── package.json
├── tsconfig.json
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx              # Tela principal
│   │   ├── login.tsx              # Tela de login
│   │   └── feed.tsx               # Tela de feed de notícias
│   ├── model/
│   │   ├── entities/
│   │   │   ├── user.ts
│   │   │   └── post.ts
│   │   └── services/
│   │       ├── loginService.ts
│   │       └── feedService.ts
│   ├── viewmodel/
│   │   ├── useLogin.ts
│   │   └── useFeed.ts
│   └── components/
│       ├── NewsCard.tsx
│       └── Loading.tsx
└── README.md
