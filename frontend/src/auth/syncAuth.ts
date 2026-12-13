import {authChanged, AuthUser} from "@/src/slices/authSlice.ts";
import {keycloak} from "@/src/auth/keycloak.ts";
import {AppStore} from "@/src/store.ts"
function readUser(): AuthUser | null {
    const t = keycloak.tokenParsed;
    if (!keycloak.authenticated || !t) return null;
    return {
        id: t.sub ?? "",
        username: t.preferred_username,
        email: t.email,
        name: t.name,
        roles: t.realm_access?.roles ?? []
    };
}

export function syncAuthToStore(store: AppStore){
    const sync = () => store.dispatch(authChanged(readUser()));
    const endSession = () => {keycloak.clearToken(); sync();}

    keycloak.onAuthSuccess = sync;
    keycloak.onAuthRefreshSuccess = sync;
    keycloak.onAuthLogout = sync;
    keycloak.onAuthRefreshError = sync;
    keycloak.onTokenExpired = ()=> {keycloak.updateToken(30).catch(endSession)}

    sync();
}