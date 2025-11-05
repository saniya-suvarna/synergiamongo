const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const uri = "mongodb+srv://sanvith:sanvith123@cluster0.azkfdts.mongodb.net/?appName=Cluster0";

// MongoDB client setup
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// connect once on server start
async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Connected to MongoDB!");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
  }
}
run();



// -----------------------------
// EVENTS COLLECTION ROUTES
// -----------------------------
app.get("/events", async (req, res) => {
  try {
    const database = client.db("synergia");
    const eventsCollection = database.collection("events");
    const events = await eventsCollection.find().toArray();
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching events" });
  }
});

app.post("/events/add", async (req, res) => {
  const { eventname, eventdate, location } = req.body;
  if (!eventname || !eventdate || !location) {
    return res.status(400).json({ message: "Please provide eventname, eventdate, and location" });
  }

  try {
    const database = client.db("synergia");
    const eventsCollection = database.collection("events");
    const result = await eventsCollection.insertOne({ eventname, eventdate, location });
    res.status(201).json({ message: "Event added successfully", eventId: result.insertedId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding event" });
  }
});

app.get("/event/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const eventsCollection = database.collection("events");
    const event = await eventsCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching event" });
  }
});

app.put("/event/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const eventsCollection = database.collection("events");
    const updatedData = req.body;
    const result = await eventsCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updatedData }
    );
    if (result.matchedCount === 0) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating event" });
  }
});

app.delete("/event/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const eventsCollection = database.collection("events");
    const result = await eventsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting event" });
  }
});

// -----------------------------
// BOOKINGS COLLECTION ROUTES
// -----------------------------
app.get("/api/bookings", async (req, res) => {
  try {
    const database = client.db("synergia");
    const bookingCollection = database.collection("bookings");
    const bookings = await bookingCollection.find().toArray();
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

app.post("/api/bookings", async (req, res) => {
  const { eventId, participant, email } = req.body;
  if (!eventId || !participant || !email) {
    return res.status(400).json({ message: "Please provide eventId, participant, and email" });
  }

  try {
    const database = client.db("synergia");
    const bookingCollection = database.collection("bookings");
    const result = await bookingCollection.insertOne({ eventId, participant, email });
    res.status(201).json({ message: "Booking added successfully", bookingId: result.insertedId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding booking" });
  }
});

app.get("/api/bookings/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const bookingCollection = database.collection("bookings");
    const booking = await bookingCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching booking" });
  }
});

app.put("/api/bookings/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const bookingCollection = database.collection("bookings");
    const updatedData = req.body;
    const result = await bookingCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updatedData }
    );
    if (result.matchedCount === 0) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating booking" });
  }
});

app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const database = client.db("synergia");
    const bookingCollection = database.collection("bookings");
    const result = await bookingCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting booking" });
  }
});

// -----------------------------
// START SERVER
// -----------------------------
app.listen(3005, () => {
  console.log(" Server started on port 3005");
});
