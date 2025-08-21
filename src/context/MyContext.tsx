import {createContext} from "react";

type ContextThemeType = {
    theme: string;
    changeTheme: (theme: string) => void;
}

export const defaultTheme: ContextThemeType = {
    theme: 'light',
    changeTheme: (theme: string) => {
        console.log(theme);
    }
}

export const ContextTheme = createContext<ContextThemeType>(defaultTheme);
