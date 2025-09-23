import React from "react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function CandidateSignUp() {

    let navigate = useNavigate();
    

    const [user, setUser] = useState({
        name: "",
        surname: "",
        email: "",
        address: "",
        password: ""
    })



    const { name, surname, email, address, password } = user;

    const OnInputChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };



    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8080/signup/add_user",
                user,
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
            <>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title />
                <h1>Sign Up Applicant</h1>
                <form onSubmit={(e) => onSubmit(e)}>
                    <table>
                        <tbody>
                            <tr>
                                <td>Name</td>
                                <td>
                                    <input
                                        name="name"
                                        type="text"
                                        placeholder="Enter name"
                                        value={name}
                                        onChange={(e) => OnInputChange(e)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td>Surname</td>
                                <td>
                                    <input
                                        name="surname"
                                        type="text"
                                        placeholder="Enter surname"
                                        value={surname}
                                        onChange={(e) => OnInputChange(e)}

                                    />{" "}
                                </td>
                            </tr>
                            <tr>
                                <td>Email Address</td>
                                <td>
                                    <input
                                        name="email"
                                        type="text"
                                        placeholder="Enter email address"
                                        value={email}
                                        onChange={(e) => OnInputChange(e)}
                                    />{" "}
                                </td>
                            </tr>
                            <tr>
                                <td>Home Address</td>
                                <td>
                                    <input
                                        name="address"
                                        type="text"
                                        placeholder="Enter home address"
                                        value={address}
                                        onChange={(e) => OnInputChange(e)}
                                    />{" "}
                                </td>
                            </tr>
                            <tr>
                                <td>Password</td>
                                <td>
                                    <input
                                        name="password"
                                        type="password"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) => OnInputChange(e)}
                                    />{" "}
                                </td>
                            </tr>
                          
                        </tbody>
                    </table>
                    <button type="submit" className="action-btn">
                        Submit
                    </button>
                </form>
            </>

        </>
    );
}

export default CandidateSignUp