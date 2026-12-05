
const notesContainer = document.getElementById("notes");

async function loadNotes() {
    try {
            const response = await fetch("/notes");
                    const notes = await response.json();

                            notesContainer.innerHTML = "";

                                    notes.forEach(note => {
                                                const div = document.createElement("div");
                                                            div.className = "note";

                                                                        const title = document.createElement("h3");
                                                                                    title.textContent = note.title;

                                                                                                const content = document.createElement("p");
                                                                                                            content.textContent = note.content;

                                                                                                                        const button = document.createElement("button");
                                                                                                                                    button.textContent = "Delete";
                                                                                                                                                button.className = "delete-btn";
                                                                                                                                                            button.onclick = () => deleteNote(note.id);

                                                                                                                                                                        div.append(title, content, button);
                                                                                                                                                                                    notesContainer.appendChild(div);
                                                                                                                                                                                            });
                                                                                                                                                                                                } catch (error) {
                                                                                                                                                                                                        console.error("Error loading notes:", error);
                                                                                                                                                                                                            }
                                                                                                                                                                                                            }

                                                                                                                                                                                                            async function addNote() {
                                                                                                                                                                                                                const title = document.getElementById("title").value.trim();
                                                                                                                                                                                                                    const content = document.getElementById("content").value.trim();

                                                                                                                                                                                                                        if (!title || !content) {
                                                                                                                                                                                                                                alert("Please fill all fields!");
                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                const response = await fetch("/notes", {
                                                                                                                                                                                                                                                        method: "POST",
                                                                                                                                                                                                                                                                headers: {
                                                                                                                                                                                                                                                                            "Content-Type": "application/json"
                                                                                                                                                                                                                                                                                    },
                                                                                                                                                                                                                                                                                            body: JSON.stringify({ title, content })
                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                    if (response.ok) {
                                                                                                                                                                                                                                                                                                            document.getElementById("title").value = "";
                                                                                                                                                                                                                                                                                                                    document.getElementById("content").value = "";
                                                                                                                                                                                                                                                                                                                            loadNotes();
                                                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                                                        alert("Could not save note");
                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                            async function deleteNote(id) {
                                                                                                                                                                                                                                                                                                                                                const response = await fetch(`/notes/${id}`, {
                                                                                                                                                                                                                                                                                                                                                        method: "DELETE"
                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                                if (response.ok) {
                                                                                                                                                                                                                                                                                                                                                                        loadNotes();
                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                            loadNotes();
                                                                                                                                                                                                                                                                                                                                                                            