import { createContext, useState } from "react";

export type AuthUser = {
    name: string;
    email: string;
}

type AuthContextProviderProps = {
    children: React.ReactNode
}

type UserContextType = {
    user: AuthUser | null;
    setUser:  React.Dispatch<React.SetStateAction<AuthUser | null>>
}

export const AuthContext = createContext<UserContextType>({} as UserContextType);

export const AuthContextProvider = ({children}: AuthContextProviderProps) => {

    const [user, setUser] = useState<AuthUser | null>(null);


    return <AuthContext.Provider value={{user, setUser}}>
        {children}
    </AuthContext.Provider>
}