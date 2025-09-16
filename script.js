function getNotes() {
    let notes = localStorage.getItem("notes");
    return notes ? JSON.parse(notes) : [];
}

    // Função para salvar notas no Local Storage
function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    const notesList = document.getElementById("notesList");
    notesList.innerHTML = "";

    const notes = getNotes();

    notes.forEach((note, index) => {
        const li = document.createElement("li");
        li.textContent = note.title;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remover";
        removeBtn.className = "removeBtn";
        removeBtn.onclick = () => {
        removeNote(index);
    };

        li.appendChild(removeBtn);
        notesList.appendChild(li);
    });
}

function addNote() {
    const input = document.getElementById("noteInput");
    const title = input.value.trim();

    if (title === "") {
        alert("Digite um título para a nota!");
        return;
    }

    let notes = getNotes();
    if (notes.some(note => note.title === title)) {
        alert("Já existe uma nota com esse título!");
        return;
    }

    notes.push({ title });
    saveNotes(notes);
    renderNotes();

    input.value = "";
}


function removeNote(index) {
    let notes = getNotes();
    notes.splice(index, 1);
    saveNotes(notes);
    renderNotes();
}


document.getElementById("addNoteBtn").addEventListener("click", addNote);

renderNotes();