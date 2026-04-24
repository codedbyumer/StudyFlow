import React, { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';

const TAG_COLORS = {
  Cybersecurity: { bg: '#eef1fd', color: '#2d5be3' },
  React: { bg: '#eef1fd', color: '#2d5be3' },
  'Web Dev': { bg: '#eef1fd', color: '#2d5be3' },
  Lecture: { bg: '#f0efe9', color: '#6b6b62' },
  Project: { bg: '#fef3e2', color: '#b35e0a' },
  Draft: { bg: '#fef3e2', color: '#b35e0a' },
  Quiz: { bg: '#fef3e2', color: '#b35e0a' },
  Database: { bg: '#e8f5ee', color: '#1a7a4a' },
  Algorithms: { bg: '#f3eeff', color: '#7c3aed' },
  Cheatsheet: { bg: '#f3eeff', color: '#7c3aed' },
  Misc: { bg: '#f0efe9', color: '#6b6b62' },
};

function Tag({ label }) {
  const style = TAG_COLORS[label] || TAG_COLORS.Misc;
  return (
    <span style={{
      background: style.bg, color: style.color,
      fontSize: 10, padding: '2px 7px', borderRadius: 5, fontWeight: 500,
    }}>{label}</span>
  );
}

export default function Notes({ notes, setNotes, activeNote, setActiveNote }) {
  const [search, setSearch] = useState('');

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.body.toLowerCase().includes(search.toLowerCase())
  );
  const current = notes.find(n => n.id === activeNote);

  function addNote() {
    const id = Date.now();
    const newNote = { id, title: 'Untitled Note', body: '', tags: ['Misc'], updatedAt: 'Just now' };
    setNotes([newNote, ...notes]);
    setActiveNote(id);
  }

  function updateNote(field, val) {
    setNotes(notes.map(n => n.id === activeNote ? { ...n, [field]: val, updatedAt: 'Just now' } : n));
  }

  function deleteNote() {
    const remaining = notes.filter(n => n.id !== activeNote);
    setNotes(remaining);
    setActiveNote(remaining[0]?.id);
  }

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '280px 1fr',
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 12, overflow: 'hidden', minHeight: 560,
    }}>
      {/* List panel */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 14px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>
              Notes <span style={{ color: 'var(--muted)', fontWeight: 400 }}>({filtered.length})</span>
            </span>
            <button onClick={addNote} style={{
              background: 'var(--accent)', color: 'white', border: 'none',
              borderRadius: 7, padding: '5px 10px', fontSize: 12, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Plus size={12} /> New
            </button>
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              style={{
                width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 7, padding: '7px 10px 7px 28px', fontSize: 12.5, fontFamily: 'inherit',
                color: 'var(--text)', outline: 'none',
              }}
              placeholder="Search notes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: '0 8px 8px' }}>
          {filtered.map(n => (
            <div
              key={n.id}
              onClick={() => setActiveNote(n.id)}
              style={{
                padding: '10px', borderRadius: 8, cursor: 'pointer', marginBottom: 3,
                background: activeNote === n.id ? 'var(--accent-light)' : 'transparent',
                border: `1.5px solid ${activeNote === n.id ? 'var(--accent)' : 'transparent'}`,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{n.title}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {n.body.slice(0, 55)}
              </div>
              <div style={{ display: 'flex', gap: 4, marginTop: 5, flexWrap: 'wrap', alignItems: 'center' }}>
                {n.tags.slice(0, 2).map(t => <Tag key={t} label={t} />)}
                <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--muted)' }}>{n.updatedAt}</span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, padding: '32px 0' }}>No notes found</div>
          )}
        </div>
      </div>

      {/* Editor panel */}
      {current ? (
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 5 }}>
              {current.tags.map(t => <Tag key={t} label={t} />)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--muted)' }}>{current.updatedAt}</span>
              <button onClick={deleteNote} style={{
                background: 'none', border: '1px solid var(--border)', borderRadius: 6,
                padding: '4px 10px', cursor: 'pointer', color: 'var(--red)',
                fontSize: 11, display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'inherit',
              }}>
                <Trash2 size={11} /> Delete
              </button>
            </div>
          </div>
          <input
            style={{
              fontSize: 20, fontWeight: 600, border: 'none', outline: 'none',
              background: 'transparent', fontFamily: 'inherit', color: 'var(--text)',
              letterSpacing: '-0.5px', width: '100%',
            }}
            value={current.title}
            onChange={e => updateNote('title', e.target.value)}
            placeholder="Note title..."
          />
          <div style={{ height: 1, background: 'var(--border)' }} />
          <textarea
            style={{
              flex: 1, border: 'none', outline: 'none', background: 'transparent',
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'var(--text)',
              resize: 'none', lineHeight: 1.8, minHeight: 400,
            }}
            value={current.body}
            onChange={e => updateNote('body', e.target.value)}
            placeholder="Start writing your notes here..."
          />
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 13 }}>
          Select a note or create a new one
        </div>
      )}
    </div>
  );
}
