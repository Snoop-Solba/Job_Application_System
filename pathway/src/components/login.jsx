import React, { useState } from "react";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CandidateSignUp() {

    let navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


     const onSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8080/login",
                {email, password},
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

               alert(response.data); 
            navigate("/hr_dashboard");

        } catch (err) {
           alert(err.response?.data || "Login failed");
        }


    }



    return <>
        <>
            <title>Page Title</title>
            <h1> Login Page </h1>
            <form onSubmit={onSubmit}>
                <table>
                    <tbody>
                        <tr>
                            <td>Username</td>
                            <td>
                                <input
                                    name="username"
                                    type="text"
                                    placeholder="Enter username"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </td>
                        </tr>
                        <tr></tr>
                        <tr>
                            <td>Password</td>
                            <td>
                                <input
                                    name="name"
                                    type="password"
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </td>
                        </tr>
                        <tr></tr>
                    </tbody>
                </table>
                <button type="submit" className="action-btn">
                    Login
                </button>
            </form>
            <div className="switch-form">
                Don't have an account? <Link to="/candidate_sign"> Create account</Link> Candidate
            </div>
            <div className="switch-form">
                Don't have an account? <Link to="/hr_signup"> Create account</Link>  Recruiter
            </div>
        </>

    </>
}

export default CandidateSignUp