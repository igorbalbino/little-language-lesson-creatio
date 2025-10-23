# 🌏 Little Language Trainer

Um mini-site local inspirado no **Little Language Lessons**, feito apenas com **HTML, CSS e JavaScript (vanilla)**.  
Gera **palavras, frases e explicações** para um tema em vários idiomas usando a **API do Gemini** (modelo `learnlm-2.0-flash-experimental`).

---

## ✨ Funcionalidades

- Seletor de idioma: **Japonês, Grego, Italiano, Inglês, Mandarim, Árabe**  
- Campo para digitar um tema (ex.: comida, viagem, tempo)  
- Ao clicar em **Gerar conteúdo**, a aplicação pede à API:
  - 10 palavras relacionadas (com leitura/furigana/pronúncia e tradução)
  - 10 frases usando essas palavras (com leitura/pronúncia e tradução)
  - Explicações em português sobre termos difíceis ou ambíguos  
- Design minimalista, arredondado, em tons branco e amarelo claro  
- Só um arquivo (`index.html`) — sem dependências

---

## 🧾 Estrutura do projeto

```little-language-trainer/
└── index.html # HTML + CSS + JS unidos; abra no navegador```


---

## 🚀 Como usar

1. **Obtenha sua API Key do Gemini**  
   - (Ex.: console/portal do Google AI — siga o fluxo de criação de chave de API).

2. **Abra `index.html`** e localize a linha onde se define a chave:
   ```js
   const apiKey = "COLOQUE_SUA_API_KEY_AQUI";
