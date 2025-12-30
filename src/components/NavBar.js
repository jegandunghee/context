import { useContext } from "react"
import { UserContext } from "./UserContext"

const NavBar = () => {
  //userContext에 있는 login 값을 가져옴
  const {login} = useContext(UserContext);
  return (
    <div>
      <button onClick={() => {login('홍길동')}}>홍길동으로 로그인</button>
      <button onClick={() => {login('춘향이')}}>춘향이로 로그인</button>
    </div>
  )
}

export default NavBar