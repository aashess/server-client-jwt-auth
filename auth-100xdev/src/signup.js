import databaseArray from "./db.js";


export default async function  signup(req,res) {
    const email = req.body.email;
    const password = req.body.password;
    const response =  databaseArray(email, password)
    
    if (response.status === 200) {
        console.log("SignUp Successfull");
        
        res.json({"Message": "Signup succussfull", "Cause": response.message})
    }
    else {
        res.json({"Message": "SignUp failed."})
    }
    }