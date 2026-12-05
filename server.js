
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "notes.json");

app.use(express.json());
app.use(express.static("public"));

function readNotes() {
    if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, "[]");
                }
                    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
                    }

                    function saveNotes(notes) {
                        fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
                        }

                        app.get("/notes", (req, res) => {
                            res.json(readNotes());
                            });

                            app.post("/notes", (req, res) => {
                                const notes = readNotes();
                                    const note = {
                                            id: Date.now().toString(),
                                                    title: req.body.title,
                                                            content: req.body.content
                                                                };

                                                                    if (!note.title || !note.content) {
                                                                            return res.status(400).json({ error: "Fill all fields" });
                                                                                }

                                                                                    notes.push(note);
                                                                                        saveNotes(notes);
                                                                                            res.status(201).json(note);
                                                                                            });

                                                                                            app.delete("/notes/:id", (req, res) => {
                                                                                                const notes = readNotes();
                                                                                                    const updated = notes.filter(n => n.id !== req.params.id);

                                                                                                        if (updated.length === notes.length) {
                                                                                                                return res.status(404).json({ error: "Note not found" });
                                                                                                                    }

                                                                                                                        saveNotes(updated);
                                                                                                                            res.json({ message: "Note deleted" });
                                                                                                                            });

                                                                                                                            app.listen(PORT, () => {
                                                                                                                                console.log(`Server running on port ${PORT}`);
                                                                                                                                });
                                                                                                                                