import jwt from 'jsonwebtoken'
const jwt_SECRET_KEY = "aaashish"

export default function middleware(req, res, next) {
    const token = req.headers.token;

    
    const decodedInfo = jwt.verify(token, jwt_SECRET_KEY)
    // console.log(decodedInfo);
    
    
    if (decodedInfo.email) {
        req.email = decodedInfo.email
        console.log(req.email);
        
        next()
    }
    else {
        res.json({
            message: "You are not logged in!"
        })
    }


}

