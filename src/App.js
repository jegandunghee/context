//채널 가져오기
import { useState } from "react"
import { ThemeContext } from "./components/ThemeContext"
import Page from "./components/Page";

const App = () => {
   //false : 라이트 모드 true : 다크모드 
  const [isDark, setIsDark] = useState(false);

  const style = {
    backgroundColor : isDark ? "#333" :" #eee",
    color : isDark ? "#fff" : "#222",
    height : '30vh'
  }


  return (
    <ThemeContext.Provider value={{isDark, setIsDark}}> 
      <div className = 'app' style = {style}>
        <h1> Context 사용 </h1>
        <Page/>
      </div>
    </ThemeContext.Provider>
  )
}

export default App