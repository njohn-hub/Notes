import { useEffect, useState } from 'react'
import './App.css'
import NotesList from './Components/NotesList'
import { nanoid } from 'nanoid';
import Search from './Components/Search';
import Header from './Components/Header';

function App() {
  // ✅ initialize from localStorage first, fallback to demo notes
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('notes-data');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error("Error parsing localStorage data", err);
    }
    return [
      { id: nanoid(), text: "first note", date: "12/12/1212" },
      { id: nanoid(), text: "second note", date: "13/12/1212" },
      { id: nanoid(), text: "third note", date: "14/12/1212" },
      { id: nanoid(), text: "fourth note", date: "15/12/1212" },
    ];
  });

  const [searchText, setSearchText] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Save notes whenever they change
  useEffect(() => {
    console.log("Saving notes:", notes); // debug log
    localStorage.setItem('notes-data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    const date = new Date();
    const newNote = {
      id: nanoid(), // ✅ fixed: call nanoid()
      text,
      date: date.toLocaleDateString()
    };
    setNotes((prev) => [...prev, newNote]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className={`${darkMode && 'dark-mode'}`}>
      <div className='container'>
        <Header handleToggleDarkMode={setDarkMode} />
        <Search handleSearchNote={setSearchText} />
        <NotesList
          notes={notes.filter((note) =>
            note.text.toLowerCase().includes(searchText.toLowerCase()) // ✅ case-insensitive
          )}
          handleAddNote={addNote}
          handleDeleteNote={deleteNote}
        />
      </div>
    </div>
  )
}

export default App
