import {useState} from "react";
import {ContextTheme} from "./context/MyContext.tsx";
import FirstBranch from "./components/first-branch-component/FirstBranch.tsx";
import SecondBranch from "./components/second-branch-component/SecondBranch.tsx";

function App() {
    const [themeColor, setThemeColor] = useState<string>('light');

  return (
    <>
        <ContextTheme.Provider value={{
            theme: themeColor,
            changeTheme: (themeValue: string) => {
                setThemeColor(themeValue);
            }
        }}>
            <SecondBranch/>
            <FirstBranch/>
        </ContextTheme.Provider>
    </>
  )
}

export default App
