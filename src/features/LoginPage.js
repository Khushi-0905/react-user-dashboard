// src/features/LoginPage.js
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./authSlice";
import { useNavigate } from "react-router-dom";
import { Alert, Form, InputGroup } from "react-bootstrap";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const LoginPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { error, isLoggedIn } = useSelector((state) => state.auth);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ name: username, password }));
    };

    // Redirect after login
    if (isLoggedIn) {
        navigate("/home");
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: "400px", borderRadius: "12px" }}>
                <h3 className="text-center mb-4">Login</h3>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                    {/* Username */}
                    <Form.Group className="mb-3">
                        <Form.Label>Username</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <FaUser />
                            </InputGroup.Text>
                            <Form.Control
                                type="text"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </InputGroup>
                    </Form.Group>

                    {/* Password */}
                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>
                                <FaLock />
                            </InputGroup.Text>
                            <Form.Control
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <InputGroup.Text
                                style={{ cursor: "pointer" }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </InputGroup.Text>
                        </InputGroup>
                    </Form.Group>

                    {/* Remember Me */}
                    <Form.Group className="mb-3 d-flex align-items-center">
                        <Form.Check
                            type="checkbox"
                            label="Remember me"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                    </Form.Group>

                    <button type="submit" className="btn btn-primary w-100">
                        Login
                    </button>
                </Form>

                <p className="text-center mt-3 text-muted" style={{ fontSize: "0.85rem" }}>
                    Demo login: any username / password ≥ 4 chars
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
