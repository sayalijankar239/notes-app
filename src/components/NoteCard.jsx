export default function NoteCard({ note, onEdit, onDelete }) {
  const cardStyle = {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '18px 20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  };

  const formatDate = (dateString) => {
    const d = new Date(dateString || Date.now());
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div style={cardStyle}>
      <div style={{ fontSize: '16px', fontWeight: '700', color: '#1e293b', wordBreak: 'break-word' }}>
        {note.title}
      </div>

      <div style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', wordBreak: 'break-word' }}>
        {note.content}
      </div>

      <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
        📅 {formatDate(note.createdAt)}
      </div>

      <div style={{
        display: 'flex',
        gap: '8px',
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #f1f5f9',
      }}>
        <button
          onClick={() => onEdit(note)}
          style={{
            padding: '6px 14px',
            background: '#e0e7ff',
            color: '#4f46e5',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(note.id)}
          style={{
            padding: '6px 14px',
            background: '#fee2e2',
            color: '#dc2626',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}