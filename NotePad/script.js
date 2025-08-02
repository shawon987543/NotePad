const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app");

getNotes().forEach((note) =>
{
    const noteEl = createNoteEl(note.id, note.content);
    appEl.insertBefore(noteEl, btnEl);
});

function createNoteEl(id, content) {
    const element = document.createElement("texttarea");
    element.classList.add("note");
    element.placeholder= "Empty Note";
    element.value = content;

    element.addEventListener("dblclick", () => {
        const warning = confirm("Are you sure you want to delete this note?");
        if (warning){
            deleteNote(id, element);
        }
    });

    element.addEventListener("input", () => {
        updateNote(id, element.value);
    });

    return element;
}

function deleteNote(id, element) {
    const notes = getNotes().filter((note) => note.id != id)
    saveNote(notes);
    appEl.removeChild(element)
}

function updateNote(id, content){
    const notes = getNotes();
    const target = notes.filter((note) => note.id == id)[0];
    target.contetn = content;
    saveNote(notes);
}

function addNote() {
    const notes = getNotes();
    const moteObj = {
        id:Math.floor(Math.random() * 100000),
        content: "",
    };
    const noteEl = createNoteEl(moteObj.id, moteObj.content);
    appEl.insertBefore(noteEl, btnEl);

    notes.push(moteObj);

    saveNote(notes);
}

function saveNote(notes) {
    localStorage.setItem("note-app", JSON.stringify(notes));
}

function getNotes() {
    localStorage.setItem("note-app", JSON.stringify(notes));
}

function getNotes() {
    return JSON.parse(localStorage.getItem("note-app") || "[]");
}

btnEl.addEventListener("click", addNote);