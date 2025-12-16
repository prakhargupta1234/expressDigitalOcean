import express from "express";

const app = express();
const port = 4000;

//display message
// app.get("/", (req, res) => {
//   res.send("hello this side prakhar");
// });

// app.get("/ice-tea", (req, res) => {
//   res.send("what ice tea you prefer?");
// });

// app.get("/linkedin", (req, res) => {
//   res.send("erprakhargupta");
// });

//add a new tea data
app.use(express.json());
let teaData = [];
let nextId = 1;

app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

//get all tea
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

//get a tea with id
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found");
  }
  return res.status(200).send(tea);
});

//update tea
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found");
  }
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.status(200).send(tea);
});

//delete tea
app.delete("/teas/:id", (req, res) => {
  console.log("delete");
  console.log(req.params.id);
  const idx = teaData.find((t) => t.id === parseInt(req.params.id));
  if (idx === -1) {
    return res.status(404).send("Tea not found");
  }
  teaData.splice(idx, 1);
  return res.status(200).send("deleted");
});

app.listen(port, () => {
  console.log(`server is running at ${port} ...`);
});
