import { db } from "./db.js";

async function meDetails(req, res) {
  let foundUser = db.find((user) => user.email === req.email);

  if (foundUser) {
    todo(req, foundUser);
    res.json(db);
  } else {
    return res.status(404).json({ message: "User not found" });
  }
}

export default meDetails;

function todo(req, foundUser) {
  const newToDo = {
    tittle: req.body.tittle,
    completed: false,
  };
  foundUser.todos = foundUser.todos || [];
  foundUser.todos.push(newToDo);
}

// db = [
//   {
//     email: "aashish@gmail.com",
//     password: "123",

//       title: "hello world"
//     }
//   },
//   {
//     email: "aashish@gmail.com",
//     password: "123"
//   }
// ]
