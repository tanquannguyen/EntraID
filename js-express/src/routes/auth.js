const express = require('express');
const crypto = require('crypto');
const msal = require('@azure/msal-node');

const router = express.Router();

const tenantId = process.env.ENTRA_TENANT_ID;
const clientId = process.env.ENTRA_CLIENT_ID;
const clientSecret = process.env.ENTRA_CLIENT_SECRET;
const redirectUri = process.env.REDIRECT_URI || 'http://localhost:3000/auth/redirect';
const postLogoutRedirectUri = process.env.POST_LOGOUT_REDIRECT_URI || 'http://localhost:3000';

if (!tenantId || !clientId || !clientSecret) {
  console.warn('Missing ENTRA_TENANT_ID, ENTRA_CLIENT_ID, or ENTRA_CLIENT_SECRET environment variable.');
}

const msalClient = new msal.ConfidentialClientApplication({
  auth: {
    clientId,
    authority: `https://login.microsoftonline.com/${tenantId}`,
    clientSecret
  },
  system: {
    loggerOptions: {
      loggerCallback(loglevel, message, containsPii) {
        if (!containsPii) console.log(message);
      },
      piiLoggingEnabled: false,
      logLevel: msal.LogLevel.Warning
    }
  }
});

const scopes = ['openid', 'profile', 'email', 'User.Read'];

router.get('/login', async (req, res, next) => {
  try {
    const state = crypto.randomBytes(16).toString('hex');
    req.session.authState = state;

    const authCodeUrlParameters = {
      scopes,
      redirectUri,
      state,
      prompt: 'select_account'
    };

    const authUrl = await msalClient.getAuthCodeUrl(authCodeUrlParameters);
    res.redirect(authUrl);
  } catch (error) {
    next(error);
  }
});

router.get('/redirect', async (req, res, next) => {
  try {
    if (req.query.error) {
      return res.status(401).send(`Login error: ${req.query.error_description || req.query.error}`);
    }

    if (!req.query.state || req.query.state !== req.session.authState) {
      return res.status(403).send('Invalid authentication state. Please try signing in again.');
    }

    const tokenRequest = {
      code: req.query.code,
      scopes,
      redirectUri
    };

    const response = await msalClient.acquireTokenByCode(tokenRequest);

    req.session.account = response.account;
    req.session.user = {
      name: response.account?.name,
      username: response.account?.username,
      homeAccountId: response.account?.homeAccountId,
      tenantId: response.account?.tenantId,
      idTokenClaims: response.idTokenClaims
    };

    delete req.session.authState;
    res.redirect('/profile');
  } catch (error) {
    next(error);
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    const logoutUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/logout?post_logout_redirect_uri=${encodeURIComponent(postLogoutRedirectUri)}`;
    res.redirect(logoutUrl);
  });
});

module.exports = router;
