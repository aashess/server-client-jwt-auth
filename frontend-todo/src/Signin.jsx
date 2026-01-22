import axios from 'axios'
import React, { useState } from 'react'


function Signin() {
    const [signin, setSignin] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const onChangeEmail = (e) => {
        setEmail(e.target.value)
    }
    const onChangePassword = (e) => {
        setPassword(e.target.value)
    }

    const handleSubmit = async () => {
       try {
                    const response = await axios.post("http://localhost:3000/signin", {
                    email: email,
                    password: password
                })
                const finalResponse = response.data
                console.log(response.statusText);
                
                if (response.status === 200) {
                    localStorage.setItem('token', finalResponse.token);
                    setSignin(true) 
                    console.log("SignIn Successfull");
                                                         
                }

            } catch (error) {
                console.error("Unable to Fetch.", error);
                
            }
    }



    return (
        <>

        <div><h1>Signin</h1></div>
        <input  
            placeholder='Email'
            type='email'
            value={email}
            onChange={onChangeEmail}/>
        <input 
            placeholder='password'
            type='password'
            value={password}
            onChange={onChangePassword}/>
        <button onClick={handleSubmit}>Login</button>

     <div>   {signin ? <h1>Successful Login</h1> : null}</div>
        </>
  )
}

export default Signin

