import { useContext } from "react"
import { UserContext } from "./UserContext"

const MainPage = () => {
  const {user} = useContext(UserContext);
  return (
    <div>안녕하세요. {user}님</div>
  )
}

export default MainPage