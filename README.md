# React + Firebase — Gerenciador de posts

Aplicação React com operações de cadastro, edição e exclusão de posts no
Firebase Firestore. O projeto usa Vite e já inclui publicação automática no
GitHub Pages.

## Executar no computador

Requisito: Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev
```

O terminal mostrará o endereço local da aplicação.

## Publicar no GitHub

1. Crie um repositório vazio no GitHub.
2. Abra o terminal dentro desta pasta.
3. Execute os comandos abaixo, substituindo a URL pela URL do seu repositório:

```bash
git init
git add .
git commit -m "Publica aplicação React com Firebase"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

4. No repositório, abra **Settings → Pages**.
5. Em **Build and deployment → Source**, selecione **GitHub Actions**.
6. Abra a aba **Actions** e acompanhe o workflow “Publicar no GitHub Pages”.

Ao terminar, o endereço publicado aparecerá na execução do workflow e em
**Settings → Pages**. Cada novo `git push` para a branch `main` publicará uma
nova versão automaticamente.

## Compilar antes de enviar

```bash
npm run build
npm run preview
```

O primeiro comando gera a pasta `dist`; o segundo permite conferir localmente a
versão de produção.

## Atenção à segurança do Firebase

A configuração existente em `src/firebaseconect.jsx` é uma configuração de
cliente e ficará visível no site público. Isso é esperado em aplicações web do
Firebase: quem protege os dados são as **regras de segurança do Firestore**.

Antes de divulgar o link, revise as regras no console do Firebase. Esta
aplicação ainda não possui autenticação; portanto, regras públicas de escrita
permitirão que qualquer visitante crie, altere ou exclua posts. Para uso real,
adicione Firebase Authentication, regras baseadas no usuário e, de preferência,
Firebase App Check.

## Estrutura principal

```text
src/App.jsx                 Interface e operações do Firestore
src/app.css                 Estilos responsivos
src/firebaseconect.jsx      Conexão com o Firebase
src/main.jsx                Inicialização do React
.github/workflows/deploy.yml Publicação automática
vite.config.js              Configuração do Vite/GitHub Pages
```
