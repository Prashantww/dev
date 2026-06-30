// create server

const express = require("express");
const noteModel = require("./models/note.model");

const app = express(); // Server Created on Calling express()

// middleware
app.use(express.json()); // gives js ability to read json file

// POST

app.post("/notes", async (req, res) => {
  //   console.log(req.body);
  const { title, description } = req.body;

  const note = await noteModel.create({
    title: title,
    description: description,
  });

  res.status(201).json({
    message: "Note Created Successfully",
    note,
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "notes fetched successfully",
    notes,
  });
});

app.patch("/notes/:index", async (req, res) => {
  const id = req.params.index;

  const description = req.body.description;

  await noteModel.findByIdAndUpdate(id, {
    description: description,
  });

  res.status(200).json({
    message: "Note Updated Successfully",
  });
});

app.delete("/notes/:index", async (req, res) => {
  const id = req.params.index;

  await noteModel.findByIdAndDelete(id);

  res.sendStatus(204); //The request was successful, but there's no content to return.
});

module.exports = app;
