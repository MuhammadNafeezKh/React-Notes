import React from 'react';
import { getInitialData } from '../utils';
import NoteInput from './NoteInput';
import NotesList from './NotesList';
import NoteSearch from './NoteSearch';

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // TODO [Basic] simpan data catatan dari util getInitialData supaya daftar awal langsung tampil.(done)
      notes: getInitialData(),

      // TODO [Skilled] sediakan state untuk kata kunci pencarian.(done)
      searchKeyword: '',
    };

    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onSearchHandler = this.onSearchHandler.bind(this);
  }

  onAddNoteHandler({ title, body }) {
    // TODO [Basic] tambahkan catatan baru ke state.notes gunakan spread operator dan +new Date() sebagai id.(done)
    // TODO [Advanced] setelah menambahkan, pastikan catatan baru muncul pada daftar aktif.(done)
    const newNote = {
      id: +new Date(),
      title: title,
      body: body,
      createdAt: new Date().toISOString(),
      archived: false,
    };

    this.setState((prevState) => ({
      notes: [...prevState.notes, newNote]
    }));
  }
 onDeleteHandler(id) {
    // TODO [Basic] gunakan array.filter untuk menghapus catatan berdasarkan id.(done)
    this.setState((prevState) => ({
        notes: prevState.notes.filter(note => note.id !== id)
    }));
}

 onArchiveHandler(id) {
    // TODO [Advanced] gunakan array.map untuk toggle nilai archived catatan sesuai id dan pisahkan daftar aktif/arsip.(done)
    this.setState((prevState) => ({
        notes: prevState.notes.map(note => 
            note.id === id 
                ? { ...note, archived: !note.archived }
                : note
        )
    }));
}

onSearchHandler(keyword) {
    // TODO [Skilled] simpan keyword ke state dan manfaatkan untuk memfilter catatan.(done)
    this.setState({ searchKeyword: keyword });
}
  render() {
    const { notes, searchKeyword } = this.state;

    // TODO [Skilled] filter catatan berdasarkan searchKeyword (case-insensitive).(done)
    const filteredNotes = notes.filter(note => {
        const keyword = searchKeyword.toLowerCase();
        return note.title.toLowerCase().includes(keyword) || 
               note.body.toLowerCase().includes(keyword);
    });
    
    // TODO [Advanced] pisahkan catatan aktif dan arsip menggunakan array.filter, lalu urutkan berdasarkan tanggal terbaru.(done)
    const activeNotes = filteredNotes
        .filter(note => !note.archived)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
    const archivedNotes = filteredNotes
        .filter(note => note.archived)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return (
      <div className="note-app" data-testid="note-app">
        <div className="note-app__header" data-testid="note-app-header">
          <h1>Notes</h1>
        </div>
        <div className="note-app__body" data-testid="note-app-body">
          <NoteSearch onSearch={this.onSearchHandler} />
          <NoteInput addNote={this.onAddNoteHandler} />
          <section
            aria-labelledby="active-notes-title"
            data-testid="active-notes-section"
          >
            <h2 id="active-notes-title">Catatan Aktif</h2>
            <NotesList
              notes={activeNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              searchKeyword={searchKeyword}
              dataTestId="active-notes-list"
            />
          </section>
          <section
            aria-labelledby="archived-notes-title"
            data-testid="archived-notes-section"
          >
            <h2 id="archived-notes-title">Arsip</h2>
            <NotesList
              notes={archivedNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              searchKeyword={searchKeyword}
              dataTestId="archived-notes-list"
            />
          </section>
        </div>
      </div>
    );
  }
}

export default App;