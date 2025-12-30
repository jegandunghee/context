import Header from "./Header"
import MainPage from "./MainPage"
import NavBar from "./NavBar"
import { UserProvider } from "./UserContext"

const Page = () => {

  
  return (
    <div className="page">
      <Header/>
      <UserProvider>
        <NavBar/>
        <MainPage/>
      </UserProvider>
    </div>
  )
}

export default Page