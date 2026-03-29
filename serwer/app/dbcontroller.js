import { connectToMongoDB } from "./dbconnect.js";

let db;
let collection;

const connect = async () => {
  db = await connectToMongoDB();
  console.log("+---------------- Connected to database!");

  collection = db.collection("notes"); // Upewnij się, że kolekcja jest przypisana
  console.log("+---------------- Collection 'notes' initialized!");
};

const saveNotes = async (notesArray) => {
  if (!collection) {
    console.error("Collection is not initialized. Call connect() first.");
    return;
  }

  try {
    deleteNotes();
    const result = await collection.insertMany(notesArray);
    console.log(
      `+---------------- Inserted ${result.insertedCount} documents!`
    );
    return result;
  } catch (error) {
    console.error("Error inserting documents:", error);
  }
};

const getNotes = async () => {
  if (!collection) {
    console.error("Collection is not initialized. Call connect() first.");
    return [];
  }

  try {
    const items = await collection.find({}).toArray();
    console.log("+---------------- Retrieved notes:", items);
    return items;
  } catch (error) {
    console.error("Error retrieving notes:", error);
    return [];
  }
};

const deleteNotes = async () => {
  const data = await collection.deleteMany({});
};

// Ważne! Upewnij się, że `connect()` jest wywołane przed eksportowaniem metod!
await connect();

export { connect, saveNotes, getNotes, deleteNotes };
