
import express from 'express'
import signup from './src/signup.js'
import signin from './src/signin.js'
import meDetails from './src/meDetail.js'
import middleware from './src/middleware.js'
import cors from 'cors' 
const app = express()
const PORT = 3000
app.use(express.json())
app.use(cors())

app.post("/signup", signup)
app.post("/signin", signin)
app.post("/me", middleware,  meDetails)

app.listen(PORT, () => {
    console.log("Server is running...", PORT)
})


function logger(req, res, next) {
    console.log("Req Body:",req.body);
    next()
}

