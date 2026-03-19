import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate= useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (username && password) {
            alert("Login successful");
        } else {
            alert("Please enter username and password");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h2>Login Page SL</h2>

            <div>
                <input
                    type="text"
                    placeholder="Enter Username"
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <br />

            <div>
                <input
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <br />

            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Login;