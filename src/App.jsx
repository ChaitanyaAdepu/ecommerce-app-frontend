import React, { useEffect, useState } from 'react'
import Navbar from './components/NavBar/Navbar'
import AllRouting from './components/Common/AllRouting'
import { jwtDecode } from 'jwt-decode'
import AuthContext from './context/AuthContext'
import { getUser } from './services/userServices'


const App = () => {

  // Use a function to initialize state synchronously
  const [user, setUser] = useState(() => {
    const jwt = getUser()
    if (!jwt) return null;
    try {
      const jwtUser = jwtDecode(jwt);
      if (Date.now() > jwtUser.exp * 1000) {
        localStorage.removeItem("token");
        return null;
      }
      return jwtUser;
    } catch {
      return null;
    }
  });

  return (
    <div>
      <AuthContext.Provider value={{user, setUser}}>
        <Navbar />
        <AllRouting />
      </AuthContext.Provider>
     
    </div>
  )
}

export default App
