import { useState } from "react";

export default function Home() {

  const [name, setName] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // Login function
  const handleLogin = () => {

    // Prevent empty login
    if (name.trim() === "") {

      alert("Please enter your name");

      return;
    }

    setLoggedIn(true);
  };

  // Logout function
  const handleLogout = () => {

    setLoggedIn(false);

    setName("");
  };

  return (

    <div style={styles.container}>

      {!loggedIn ? (

        <>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleLogin}>
            Login
          </button>
        </>

      ) : (

        <>
          <h1>Welcome {name}</h1>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>

      )}

    </div>
  );
}

const styles = {

  container: {
    textAlign: "center",
    marginTop: "50px"
  },

  input: {
    padding: "10px",
    marginRight: "10px"
  }

};