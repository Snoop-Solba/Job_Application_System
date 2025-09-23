import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";



function RecruiterSignUp() {

    let navigate = useNavigate();
    const [hr, setHR] = useState({
        name: "",
        surname: "",
        company: "",
        email: "",
        password: "",
    });

    const { name, surname, company , email, password } = hr;

    const OnInputChange = (e) => {
        setHR({ ...hr, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault()



        try {
            const response = await axios.post(
                "http://localhost:8080/signup/add_recruiter",
                hr,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            alert("User saved successfully! " + JSON.stringify(response.data));
            navigate("/");

        } catch (error) {
            console.error("Error saving user ", error)
            alert("Falied to save user")
        }


    }

    return (
        <>
            <div className="main_content">
                <div className="header">
                    <h1>Recruiter Sign up</h1>
                </div>
                <div className="hr_sign_form">
                    <form onSubmit={(e) => onSubmit(e)}>
                        <table>
                            <tbody>
                                <tr>
                                    <td>Name</td>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="Enter name"
                                            name="name"
                                            value={name}
                                            onChange={(e) => OnInputChange(e)}

                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Surname</td>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="Enter surname"
                                            name="surname"
                                            value={surname}
                                            onChange={(e) => OnInputChange(e)}

                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Email Address</td>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="Enter email address"
                                            name="email"
                                            value={email}
                                            onChange={(e) => OnInputChange(e)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Company Name</td>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="Enter company name"
                                            name="company"
                                            value={company}
                                            onChange={(e) => OnInputChange(e)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Password</td>
                                    <td>
                                        <input
                                            type="password"
                                            placeholder="Enter password"
                                            name="password"
                                            value={password}
                                            onChange={(e) => OnInputChange(e)}
                                        />
                                    </td>
                                </tr>

                            </tbody>

                        </table>
                        <button type="submit" className="action-btn">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default RecruiterSignUp
