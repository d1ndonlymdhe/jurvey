import {ReactNode, useEffect} from "react";
import {useAppSelector} from "@/src/hooks.ts";
import {selectHasRole, selectIsAuthenticated} from "@/src/slices/authSlice.ts";
import {keycloakLogin} from "@/src/auth/keycloak.ts";

export function RequireAuth({children,role}: {
    children: ReactNode,
    role?: string;
}){
    const authenticated = useAppSelector(selectIsAuthenticated);
    const allowed = useAppSelector(state=> !role || selectHasRole(state,role));

    useEffect(()=>{
        if (!authenticated) void keycloakLogin();
    },[authenticated])

    if (!authenticated) return <p>Redirecting to sign in..</p>
    if (!allowed) return <p>You don't have access to this page.</p>
    return <>{children}</>
}