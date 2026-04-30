# Microsoft Entra ID Login Examples: Java + JavaScript

This ZIP contains two complete web-login examples using Microsoft Entra ID / OpenID Connect:

1. `java-springboot` - Java Spring Boot 3 + Spring Security OAuth2 Login
2. `js-express` - Node.js / Express + MSAL Node

Both examples use the Authorization Code Flow for server-side web apps.

## 1) Create Microsoft Entra ID App Registration

In Azure Portal / Entra admin center:

1. Go to **Microsoft Entra ID** > **App registrations** > **New registration**.
2. Name it, for example: `Entra Login Demo`.
3. Supported account types: usually **Accounts in this organizational directory only**.
4. Add these Redirect URIs under **Authentication** > **Web**:
   - Java Spring Boot: `http://localhost:8080/login/oauth2/code/azure`
   - Node Express: `http://localhost:3000/auth/redirect`
5. Go to **Certificates & secrets** > **New client secret** and copy the value.
6. Copy these values:
   - Tenant ID
   - Client ID
   - Client Secret

## 2) Java Spring Boot example

```bash
cd java-springboot
```

Set environment variables:

Windows PowerShell:
```powershell
$env:ENTRA_TENANT_ID="your-tenant-id"
$env:ENTRA_CLIENT_ID="your-client-id"
$env:ENTRA_CLIENT_SECRET="your-client-secret"
```

Mac/Linux:
```bash
export ENTRA_TENANT_ID="your-tenant-id"
export ENTRA_CLIENT_ID="your-client-id"
export ENTRA_CLIENT_SECRET="your-client-secret"
```

Run:

```bash
mvn spring-boot:run
```

Open:

```text
http://localhost:8080
```

## 3) JavaScript / Node Express example

```bash
cd js-express
cp .env.example .env
```

Edit `.env` with your Tenant ID, Client ID, and Client Secret.

Install and run:

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

## Important security notes

- Never commit real client secrets to GitHub.
- Use HTTPS redirect URIs in production.
- Store secrets in Azure App Service Configuration, Key Vault, GitHub Actions secrets, or another secure vault.
- For production, set strong session secrets and secure cookies.

## Useful Microsoft docs

- Spring Boot + Entra ID: https://learn.microsoft.com/en-us/azure/developer/java/identity/enable-spring-boot-webapp-authentication-entra-id
- Node.js Express + MSAL: https://learn.microsoft.com/en-us/entra/identity-platform/tutorial-v2-nodejs-webapp-msal
- OpenID Connect on Microsoft identity platform: https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc
