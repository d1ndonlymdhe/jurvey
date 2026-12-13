import Keycloak from "keycloak-js";

export const keycloak = new Keycloak({
    url: "http://localhost:8180",
    realm: import.meta.env.VITE_KEYCLOAK_REALM,
    clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
});

export function initKeycloak(){
    return keycloak.init({
        onLoad: "check-sso",
        pkceMethod:"S256",
        checkLoginIframe: false
    })
}

export function keycloakLogin(redirectUrl: string = window.location.href){
    return keycloak.login({redirectUri:redirectUrl})
}

export function keycloakLogout(redirectUrl: string = window.location.origin){
    return keycloak.logout({redirectUri: redirectUrl})
}