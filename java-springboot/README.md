# Java Spring Boot Microsoft Entra ID Login

## Redirect URI

Add this Web redirect URI in your Entra app registration:

```text
http://localhost:8080/login/oauth2/code/azure
```

## Environment variables

```bash
ENTRA_TENANT_ID=your-tenant-id
ENTRA_CLIENT_ID=your-client-id
ENTRA_CLIENT_SECRET=your-client-secret
```

## Run

```bash
mvn spring-boot:run
```

Open `http://localhost:8080`.
