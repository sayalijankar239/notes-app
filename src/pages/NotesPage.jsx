import { useState, useEffect } from 'react';
import NoteForm from '../components/NoteForm';
import NoteCard from '../components/NoteCard';

const STORAGE_KEY = 'notes_app_data';

export default function NotesPage() {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [editNote, setEditNote] = useState(null);
  const [search, setSearch] = useState('');

  // Notes change hone par localStorage update karo
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = ({ title, content }) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
  };

  const handleUpdateNote = ({ title, content }) => {
    setNotes(notes.map((n) =>
      n.id === editNote.id ? { ...n, title, content } : n
    ));
    setEditNote(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure? This note will be deleted.')) {
      setNotes(notes.filter((n) => n.id !== id));
    }
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '28px 20px' }}>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#1e293b', marginBottom: '4px' }}>
          📝 My Notes
        </h1>
        
      </div>

      {/* Form */}
      <NoteForm
        onSubmit={editNote ? handleUpdateNote : handleAddNote}
        editNote={editNote}
        onCancelEdit={() => setEditNote(null)}
      />

      {/* Search */}
      <input
        style={{
          width: '100%',
          padding: '10px 16px',
          border: '1.5px solid #e2e8f0',
          borderRadius: '10px',
          fontSize: '14px',
          background: '#ffffff',
          marginBottom: '16px',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        }}
        type="text"
        placeholder="🔍 Search your notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Stats */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{
          background: '#e0e7ff',
          color: '#4f46e5',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '600',
        }}>
          {filteredNotes.length} notes
        </span>
        {search && (
          <span style={{ fontSize: '13px', color: '#64748b' }}>
            "{search}" ke results
          </span>
        )}
      </div>

      {/* Notes Grid ya Empty State */}
      {filteredNotes.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
          <p style={{ fontSize: '16px', fontWeight: '600', color: '#475569' }}>
            {search ? 'Koi note nahi mila' : 'Abhi tak koi note nahi hai'}
          </p>
          <p style={{ fontSize: '14px', marginTop: '4px' }}>
            {search ? 'Alag keyword try karo' : 'Upar form se pehla note add karo!'}
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
        }}>
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={setEditNote}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}