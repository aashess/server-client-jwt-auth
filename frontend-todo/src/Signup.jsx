import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post("http://localhost:3000/signup", {
        email: email,
        password: password,
      });

      const finalResponse = await response.data;
      console.log("FinalResponse: ", finalResponse);

      if (response.ok) {
        console.log(finalResponse.Message);
      }
    } catch (error) {
      console.error("Error Occureddddddd. ", error);
    }
  };

  const login = () => {
    navigate("/signin");
  };

  return (
    <>
      <h1>Sign Up Page</h1>
      <input
        value={email}
        onChange={handleEmail}
        placeholder="Email"
        type="text"
      />

      <input
        value={password}
        onChange={handlePassword}
        placeholder="Password"
        type="password"
      />

      <button onClick={handleSubmit}>Submit</button>
      <div>
        <button onClick={login}>Sigin</button>
      </div>
    </>
  );
}

export default Signup;
