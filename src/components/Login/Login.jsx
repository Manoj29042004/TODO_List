import React, { useState } from 'react';
import "./Login.css"

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const onFormSubmit = async (event) => {
    event.preventDefault();
    try {
      const getUser = await fetch(`http://localhost:3001/user?email=${email}`);
      const jsonData = await getUser.json();

      if (jsonData.length > 0 && password === jsonData[0].password) {
        console.log("Login Successful!");
        setError(false);
      } else {
        setError(true);
      }
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  return (
    <form onSubmit={onFormSubmit}>
      <label>Email: </label><br />
      <input 
        type="email" 
        placeholder='Enter your mail...' 
        value={email}
        onChange={(event) => setEmail(event.target.value)} 
      /> 
      <br /><br />
      
      <label>Password: </label><br />
      <input 
        type="password" 
        placeholder='Enter your password...' 
        value={password}
        onChange={(event) => setPassword(event.target.value)} 
      /> 
      <br /><br />

      {error && <p style={{ color: 'red' }}>Invalid Credentials!</p>}
      <button type='submit'>Sign in</button>
    </form>
  );
}

export default Login;
