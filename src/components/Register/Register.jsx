import React, { useState } from 'react'
import "./Register.css"

function Register() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(false)

    const onFormSubmit = async (event) => {
        event.preventDefault();
        try {
            const userDetails = { username, email, password }
            const getUser = await fetch(`http://localhost:3001/user?email=${email}`)
            let jsonData = await getUser.json()

            if (jsonData.length > 0) {
                setError(true)
                setUsername("");
                setEmail("");
                setPassword("");
                return
            }

            setError(false)
            let res = await fetch("http://localhost:3001/user", {
                method: "POST",
                headers: { "Content-Type": 'application/json' },
                body: JSON.stringify(userDetails)
            })

            if (res.ok) {
                console.log("User Registered successfully");
            }
            setUsername("");
            setEmail("");
            setPassword("");
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <form onSubmit={onFormSubmit}>
            <label>Username: </label><br />
            <input
                type="text"
                placeholder='Enter your name...'
                value={username}
                onChange={(event) => setUsername(event.target.value)} />
            <br /><br />

            <label>Email: </label><br />
            <input
                type="email"
                placeholder='Enter your mail...'
                value={email}
                onChange={(event) => setEmail(event.target.value)} />
            <br /><br />

            <label>Password: </label><br />
            <input
                type="password"
                placeholder='Enter your password...'
                value={password}
                onChange={(event) => setPassword(event.target.value)} />
            <br /><br />

            {error && <p className="error-text">User Already Exists</p>}
            <button type='submit'>Sign up</button>
        </form>
    )
}

export default Register
