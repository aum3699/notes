// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const notesContainer = document.querySelector(".notes-container");
    const createBtn = document.querySelector(".btn");

    // Load notes from localStorage on page load
    function loadNotes() {
        const savedNotes = JSON.parse(localStorage.getItem('notes') || '[]');
        notesContainer.innerHTML = ''; // Clear existing notes
        
        savedNotes.forEach(noteText => {
            const inputBox = document.createElement("p");
            inputBox.className = "input-box";
            inputBox.setAttribute("contenteditable", "true");
            inputBox.textContent = noteText;
            
            const img = document.createElement("img");
            img.src = "images/delete.png";
            
            inputBox.appendChild(img);
            notesContainer.appendChild(inputBox);
        });
    }

    // Save all notes to localStorage
    function saveNotes() {
        const notesArray = Array.from(document.querySelectorAll('.input-box')).map(note => note.textContent);
        localStorage.setItem('notes', JSON.stringify(notesArray));
    }

    // Create a new note
    function createNote() {
        const inputBox = document.createElement("p");
        inputBox.className = "input-box";
        inputBox.setAttribute("contenteditable", "true");
        inputBox.textContent = ""; // Start with empty note
        
        const img = document.createElement("img");
        img.src = "images/delete.png";
        
        inputBox.appendChild(img);
        notesContainer.appendChild(inputBox);
        
        // Focus on the new note for immediate typing
        inputBox.focus();
        
        // Save to localStorage
        saveNotes();
    }

    // Event listener for adding new notes
    createBtn.addEventListener("click", createNote);

    // Event delegation for deleting notes
    notesContainer.addEventListener("click", function(e) {
        if (e.target.tagName === "IMG") {
            const noteToRemove = e.target.parentElement;
            noteToRemove.remove();
            saveNotes(); // Update localStorage after deletion
        }
    });

    // Save notes whenever content is edited
    notesContainer.addEventListener("input", function(e) {
        if (e.target.classList.contains("input-box")) {
            saveNotes();
        }
    });

    // Load existing notes on page load
    loadNotes();
});