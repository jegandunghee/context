import { createContext, useState } from "react";

// 1.채널 생성
export const UserContext = createContext(null);

// 2.데이터를 관리하는 컴포넌트 생성
export const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  // 2-1 로그인 함수 
  const login = (txt) => {
    setUser(txt);
  }
  // 2-2 로그아웃 함수
  const logout = () => {
    setUser(null);
  }

  return (
    <UserContext.Provider value={{user, login, logout}}>
      {children}
    </UserContext.Provider>
  );
}