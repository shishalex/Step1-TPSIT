const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

// mostra la pagina Index.html su /post
app.get("/post", (req, res) => {
  res.sendFile(path.join(__dirname, "public.html", "Index.html"));
});

// salva nel file post.json nella root (socialPostit)
app.post("/post", (req, res) => {
  const filePath = path.join(__dirname, "post.json");

  fs.writeFileSync(filePath, JSON.stringify(req.body, null, 2));

  res.send("Salvato");
});

app.listen(PORT, () => {
  console.log("http://localhost:3000/post");
});
