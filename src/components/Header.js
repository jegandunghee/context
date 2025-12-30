import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Header = () => {
  // app.js에서 value에 넣었던 데이터 가져오기
  const {isDark, setIsDark} = useContext(ThemeContext);

  const handleClick= () => {
    setIsDark(!isDark)
  }

  return (
    <div className="header">
      <button onClick={handleClick}>모드 변경</button>
    </div>
  )
}

export default Header