import {createSlice, PayloadAction} from "@reduxjs/toolkit";

export type AuthUser = {
    id: string;
    username: string;
    email?: string;
    name?: string;
    roles: string[];
}

type AuthState = {user: AuthUser|null};

const initialState = {user:null} as AuthState;

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        authChanged(state, action:PayloadAction<AuthUser | null>){
            state.user = action.payload
        }
    },
    selectors: {
        selectUser: (state) => state.user,
        selectIsAuthenticated: (state) => state.user !== null,
        selectHasRole: (state, role:string) => state.user?.roles.includes(role) ?? false
    }
})

export const {authChanged} = authSlice.actions;
export const {selectUser, selectIsAuthenticated, selectHasRole} = authSlice.selectors
export default authSlice.reducer