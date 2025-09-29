import { useDispatch } from "react-redux";
import { register } from "./authSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SignUpPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        dispatch(register({ email, password }));
        navigate("/home"); // directly go to home
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Sign Up</h2>
            <form onSubmit={handleRegister}>
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /><br /><br />
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                /><br /><br />
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}

export default SignUpPage;
