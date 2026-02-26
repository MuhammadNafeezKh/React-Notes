import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, searchKeyword = '', dataTestId = 'notes-list' }) {
  // TODO [Basic] validasi notes agar tidak kosong.(done)
  const hasNotes = notes && notes.length > 0;
  const groupNotesByMonth = (notes) => {
    return notes.reduce((groups, note) => {
      const date = new Date(note.createdAt);
      const month = date.getMonth();
      const year = date.getFullYear();
      const groupKey = `${month}-${year}`;
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(note);
      return groups;
    }, {});
  };

  const formatGroupHeader = (groupKey) => {
    const [month, year] = groupKey.split('-');
    const date = new Date(year, month, 1);
    return date.toLocaleDateString('id-ID', {
      month: 'long',
      year: 'numeric'
    });
  };

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. (done)*/}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Catatan Tidak Ada
        </p>
      </div>
    );
  }

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. (done)*/}
      {Object.entries(groupNotesByMonth(notes)).map(([groupKey, groupNotes]) => (
        <section
          key={groupKey}
          data-testid={`${groupKey}-group`}
          className="notes-group"
        >
          <h3>{formatGroupHeader(groupKey)}</h3>
          <span data-testid={`${groupKey}-group-count`}>
            {groupNotes.length} catatan
          </span>
          {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan.(done) */}
          {groupNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={onDelete}
              onArchive={onArchive}
              searchKeyword={searchKeyword}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export default NotesList;