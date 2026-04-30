# Node.js Express Microsoft Entra ID Login

## Redirect URI

Add this Web redirect URI in your Entra app registration:

```text
http://localhost:3000/auth/redirect
```

## Configure

```bash
cp .env.example .env
```

Edit `.env`:

```bash
ENTRA_TENANT_ID=your-tenant-id
ENTRA_CLIENT_ID=your-client-id
ENTRA_CLIENT_SECRET=your-client-secret
REDIRECT_URI=http://localhost:3000/auth/redirect
POST_LOGOUT_REDIRECT_URI=http://localhost:3000
SESSION_SECRET=replace-with-a-long-random-string
```

## Run

```bash
npm install
npm start
```

Open `http://localhost:3000`.
