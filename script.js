const addBtn = document.getElementById('add-entry-btn');
const entriesContainer = document.getElementById('journal-entries');

// تحميل المذكرات القديمة عند فتح الصفحة
window.addEventListener('DOMContentLoaded', loadEntries);

addBtn.addEventListener('click', addJournalEntry);

function addJournalEntry(titleValue = '', contentValue = '') {
    const newEntry = document.createElement('div');
    newEntry.classList.add('journal-entry');

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.classList.add('entry-title');
    titleInput.placeholder = 'Entry Title';
    titleInput.value = titleValue;

    const contentTextarea = document.createElement('textarea');
    contentTextarea.classList.add('entry-content');
    contentTextarea.placeholder = 'Write your thoughts here...';
    contentTextarea.value = contentValue;

    const btnContainer = document.createElement('div');
    btnContainer.classList.add('entry-buttons');

    const saveBtn = document.createElement('button');
    saveBtn.textContent = '√ Save';
    saveBtn.classList.add('save-btn');

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = '×';
    cancelBtn.classList.add('cancel-btn');

    btnContainer.appendChild(saveBtn);
    btnContainer.appendChild(cancelBtn);

    newEntry.appendChild(titleInput);
    newEntry.appendChild(contentTextarea);
    newEntry.appendChild(btnContainer);

    entriesContainer.insertBefore(newEntry, entriesContainer.firstChild);

    // عند الضغط على "Save"
    saveBtn.addEventListener('click', () => {
        saveEntry(titleInput.value, contentTextarea.value);
    });

    // عند الضغط على "×"
    cancelBtn.addEventListener('click', () => {
        newEntry.remove();
    });
}

// حفظ المذكرات في localStorage
function saveEntry(title, content) {
    const entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
    const newEntry = { title, content, date: new Date().toLocaleString() };
    entries.unshift(newEntry);
    localStorage.setItem('journalEntries', JSON.stringify(entries));
}

// تحميل المذكرات من localStorage
function loadEntries() {
    const entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
    entries.forEach(entry => {
        addJournalEntry(entry.title, entry.content);
    });
}