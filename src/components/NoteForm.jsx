import { useState, useEffect } from 'react';

export default function NoteForm({ onSubmit, editNote, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editNote]);

  const handleSubmit = () => {
    if (!title.trim()) return setError('Title is required!');
    if (!content.trim()) return setError('Content is required!');
    setError('');
    onSubmit({ title: title.trim(), content: content.trim() });
    onSubmit({ title: title.trim(), content: content.trim() });
    setSuccess('Note added successfully!');
    if (!editNote) {
      setTitle('');
      setContent('');
      
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#1e293b',
    background: '#f8fafc',
    marginBottom: '14px',
  };

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    }}>
      <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#1e293b' }}>
        {editNote ? '✏️ Edit Note' : '➕ Add New Note'}
      </h2>

      {error && (
        <div style={{
          background: '#fee2e2',
          color: '#dc2626',
          padding: '10px 14px',
          borderRadius: '8px',
          fontSize: '13px',
          marginBottom: '12px',
        }}>
          ⚠️ {error}
        </div>
      )}

      <input
        style={inputStyle}
        type="text"
        placeholder="Enter title of Note"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={100}
      />

      <textarea
        style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
        placeholder="Enter content of Note"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
      />

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={handleSubmit}
          style={{
            background: '#6366f1',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          {editNote ? '💾 Update Note' : '✅ Add Note'}
        </button>

        {editNote && (
          <button
            onClick={onCancelEdit}
            style={{
              background: 'transparent',
              color: '#64748b',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              border: '1.5px solid #e2e8f0',
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}