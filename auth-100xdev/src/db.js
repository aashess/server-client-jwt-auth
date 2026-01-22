import  jwt from "jsonwebtoken";
const jwt_SECRET_KEY = "aaashish"
export let db = []
export default function  databaseArray(email, password) {
     db.push({
        "email": email,
        "password": password
    })

    return ({status: 200, message: db})
}

export function generateToken(email) {
    let token = jwt.sign({
        email: email
    }, jwt_SECRET_KEY)

    return token;
}

// export function tokenManaged(token, ) {
    
// }

generateToken();

