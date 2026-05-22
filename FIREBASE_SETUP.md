# Configurar Firebase — HMB Track

O app usa **Authentication (e-mail/senha)** e **Cloud Firestore** (coleções `users` e `deliveries`).

## 1. Criar projeto no Firebase

1. Abra [Firebase Console](https://console.firebase.google.com/)
2. **Adicionar projeto** → nome sugerido: `hmb-track`
3. Desative o Google Analytics se não precisar (opcional)

## 2. Registrar app Web

1. No projeto: **Configurações do projeto** (engrenagem) → **Seus apps**
2. **Adicionar app** → ícone **Web** `</>`
3. Apelido: `HMB Track Web`
4. Copie o objeto `firebaseConfig` exibido

## 3. Colar credenciais no projeto

Edite `web/firebase-config.js` e substitua todos os valores de exemplo pelos do console.

Também atualize `.firebaserc` com o `projectId` real:

```json
{
  "projects": {
    "default": "SEU_PROJECT_ID"
  }
}
```

## 4. Ativar Authentication

1. **Authentication** → **Começar**
2. **Sign-in method** → **E-mail/senha** → **Ativar**

## 5. Criar Firestore

1. **Firestore Database** → **Criar banco**
2. Modo: **modo de produção** (as regras deste repositório serão publicadas no passo 7)
3. Região: escolha a mais próxima (ex.: `southamerica-east1`)

## 6. Primeira conta administrador

1. Rode o app localmente (passo 8)
2. Na tela inicial: **Sou Administrador** → **Criar Conta**
3. Use o e-mail da equipe HMB

> Qualquer pessoa pode criar conta admin pelo app. Para produção, crie só motoristas pelo app e defina o admin manualmente no Firestore (`users/{uid}.role = "admin"`).

## 7. Publicar regras e índices (Firebase CLI)

Instale a [Firebase CLI](https://firebase.google.com/docs/cli) e faça login:

```bash
npm install -g firebase-tools
firebase login
cd C:\Users\Joaov\hmb-track
firebase use SEU_PROJECT_ID
firebase deploy --only firestore:rules,firestore:indexes
```

## 8. Testar localmente

Firebase Hosting exige HTTPS para Auth em produção; em desenvolvimento use um servidor local:

```bash
cd C:\Users\Joaov\hmb-track\web
npx --yes serve -l 5500
```

Abra `http://localhost:5500` e teste login de motorista e admin.

Para publicar o site:

```bash
cd C:\Users\Joaov\hmb-track
firebase deploy --only hosting
```

## 9. Pacote Windows (zip original)

A pasta raiz `hmb-track` contém instaladores `.msix` gerados pelo PWA Builder. Depois de configurar o Firebase e publicar o hosting, gere um novo pacote apontando para a URL publicada, se quiser atualizar o app instalado no Windows.

## Estrutura Firestore

| Coleção     | Documento   | Campos principais |
|------------|-------------|-------------------|
| `users`    | `{uid}`     | name, email, role, vehicle, lat, lng, online |
| `deliveries` | auto-id   | client, addr, driverUid, status, createdAt |

## Problemas comuns

| Erro | Solução |
|------|---------|
| `auth/configuration-not-found` | Ative E-mail/senha em Authentication |
| `Missing or insufficient permissions` | Rode `firebase deploy --only firestore:rules` |
| Banner roxo “Configure o Firebase” | Preencha `web/firebase-config.js` (apiKey ainda é `SUA_API_KEY`) |
| Índice composto | O console mostra link para criar; ou use `firestore.indexes.json` |
