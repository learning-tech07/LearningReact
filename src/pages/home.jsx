import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

function Home() {
  const { user, toggleTheme } = useContext(UserContext);

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        backgroundColor: user.darkTheme ? "#222" : "#fff",
        color: user.darkTheme ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <h1>Welcome {user.name}</h1>

      <p>Pro Member: {user.isProMember ? " Yes" : " No"}</p>

      <p>Theme: {user.darkTheme ? " Dark" : " Light"}</p>

      
    </div>
  );
}

export default Home;