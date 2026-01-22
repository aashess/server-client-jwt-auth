import { db, generateToken } from "./db.js";

export default function signin(req, res) {
  let token;
  let email = req.body.email;
  let password = req.body.password;

  let foundUser = null;

  try {
    for (let index = 0; index < db.length; index++) {
      if (db[index].email === email && db[index].password === password) {
        foundUser = db[index];
      }
    }

    if (foundUser) {
      token = generateToken(foundUser.email);
      // foundUser.token = token
      console.log("Token Generated");
      // console.log(db);
      res.header("token", token);
      res.status(200).json({ message: "Sign In Successfull", Token: token });
    } else
      res.status(500).json({
        message: "incorrect creditiants",
      });
  } catch (error) {
    console.error({ message: "Error occured in signinpage." });
  }
}
