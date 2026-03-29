import express, { json } from "express";
import { connect, saveNotes, getNotes } from "./app/dbcontroller.js";

const app = express();
const PORT = 3000;
app.use(json());

app.get("/restoreBackup", async (req, res) => {
  let notes = await getNotes();
  console.log(notes);
  res.status(200).json(notes);
});

app.post("/makeBackup", async (req, res) => {
  await saveNotes(req.body);
  res.status(200);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
