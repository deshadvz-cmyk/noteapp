// =========================
// ELEMENTS
// =========================

const notesContainer = document.getElementById("notesContainer");

const noteModal = document.getElementById("noteModal");

const openModalBtn = document.getElementById("openModalBtn");

const closeModalBtn = document.getElementById("closeModalBtn");

const cancelBtn = document.getElementById("cancelBtn");

const noteForm = document.getElementById("noteForm");

const noteTitle = document.getElementById("noteTitle");

const noteContent = document.getElementById("noteContent");

const searchInput = document.getElementById("searchInput");

const themeToggle = document.getElementById("themeToggle");

// =========================
// VARIABLES
// =========================

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editMode = false;

let editID = null;

// =========================
// MODAL
// =========================

function openModal() {
  noteModal.classList.remove("hidden");
  noteModal.classList.add("flex");
}

function closeModal() {
  noteModal.classList.add("hidden");
  noteModal.classList.remove("flex");

  noteForm.reset();

  editMode = false;

  editID = null;
}

openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);

// CLOSE WHEN CLICK OUTSIDE

noteModal.addEventListener("click", (e) => {
  if (e.target === noteModal) {
    closeModal();
  }
});

// =========================
// SAVE NOTES TO LOCALSTORAGE
// =========================

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// =========================
// SHOW TOAST
// =========================

function showToast(message) {
  const toast = document.createElement("div");

  toast.className = "toast";

  toast.innerHTML = `
    <i class="fa-solid fa-circle-check mr-2"></i>
    ${message}
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// =========================
// RENDER NOTES
// =========================

function renderNotes(data = notes) {
  notesContainer.innerHTML = "";

  // EMPTY STATE

  if (data.length === 0) {
    notesContainer.innerHTML = `
  <div class="col-span-full text-center py-20 px-5">

    <i class="fa-regular fa-note-sticky text-7xl text-gray-400 dark:text-gray-300 mb-5"></i>

    <h2 class="text-3xl font-bold text-gray-700 dark:text-white mb-3">
      No Notes Yet
    </h2>

    <p class="text-gray-500 dark:text-gray-400 text-sm">
      Create your first note to get started.
    </p>

  </div>
`;

    return;
  }

  // LOOP NOTES

  data.forEach((note) => {
    const card = document.createElement("div");

    card.className =
      "note-card bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-lg";

    card.innerHTML = `
      <div class="flex items-start justify-between mb-4">

        <h3 class="text-xl font-semibold text-gray-800 dark:text-white">
          ${note.title}
        </h3>

        <div class="flex gap-2">

          <button
            onclick="editNote(${note.id})"
            class="w-9 h-9 rounded-lg bg-yellow-100 text-yellow-600 hover:scale-110 transition"
          >
            <i class="fa-solid fa-pen"></i>
          </button>

          <button
            onclick="deleteNote(${note.id})"
            class="w-9 h-9 rounded-lg bg-red-100 text-red-600 hover:scale-110 transition"
          >
            <i class="fa-solid fa-trash"></i>
          </button>

        </div>

      </div>

      <p class="note-text text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
        ${note.content}
      </p>

      <div class="flex items-center justify-between">

        <span class="text-sm text-gray-400">
          ${note.date}
        </span>

        <span class="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
          Note
        </span>

      </div>
    `;

    notesContainer.appendChild(card);
  });
}

// =========================
// ADD / UPDATE NOTE
// =========================

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = noteTitle.value.trim();

  const content = noteContent.value.trim();

  // VALIDATION

  if (title === "" || content === "") {
    showToast("Please fill all fields");

    return;
  }

  // DATE

  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // EDIT MODE

  if (editMode) {
    notes = notes.map((note) => {
      if (note.id === editID) {
        return {
          ...note,
          title,
          content,
          date,
        };
      }

      return note;
    });

    showToast("Note Updated Successfully");
  }

  // ADD NEW NOTE

  else {
    const newNote = {
      id: Date.now(),
      title,
      content,
      date,
    };

    notes.unshift(newNote);

    showToast("Note Added Successfully");
  }

  saveNotes();

  renderNotes();

  closeModal();
});

// =========================
// DELETE NOTE
// =========================

function deleteNote(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this note?"
  );

  if (!confirmDelete) return;

  notes = notes.filter((note) => note.id !== id);

  saveNotes();

  renderNotes();

  showToast("Note Deleted");
}

// =========================
// EDIT NOTE
// =========================

function editNote(id) {
  const note = notes.find((note) => note.id === id);

  if (!note) return;

  noteTitle.value = note.title;

  noteContent.value = note.content;

  editMode = true;

  editID = id;

  openModal();
}

// =========================
// SEARCH
// =========================

searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(value) ||
      note.content.toLowerCase().includes(value)
    );
  });

  renderNotes(filteredNotes);
});

// =========================
// DARK MODE
// =========================

function loadTheme() {
  const darkMode = localStorage.getItem("darkMode");

  if (darkMode === "enabled") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  const isDark =
    document.documentElement.classList.contains("dark");

  if (isDark) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// =========================
// INIT
// =========================

loadTheme();

renderNotes();