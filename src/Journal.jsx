import React, { useState } from 'react';
import useStoredState from './useStoredState';
import './journal.css';

export default function Journal({ onBack }) {
  const [entries, setEntries] = useStoredState('motivationalApp.journal.entries', []);
  const [noteText, setNoteText] = useState('');
  const [selectedStickers, setSelectedStickers] = useState([]);
  const [selectedColor, setSelectedColor] = useState('pink');

  // Pastel colors for entries
  const pastelColors = {
    pink: '#FFB6D9',
    blue: '#B6E5FC',
    green: '#C8E6C9',
    yellow: '#FFF9C4',
    purple: '#E1BEE7',
    peach: '#FFCCBC',
  };

  // Sticker collections
  const stickerCategories = {
    moods: ['😊', '😌', '😢', '😤', '😍', '🤔', '😴', '🥰', '🤗', '😇'],
    nature: ['🌸', '🌻', '🌷', '🌹', '🍀', '🌿', '🌾', '🌼', '🌺', '🌻'],
    objects: ['📝', '📖', '💭', '✨', '💚', '⭐', '🎀', '☕', '📚', '💫'],
    activities: ['🧘', '🚶', '🎨', '📚', '💪', '🎵', '🎯', '🕯️', '🎪', '🎭'],
    hearts: ['💚', '💛', '💜', '🧡', '❤️', '🤍', '💖', '💝', '💗', '💓'],
    stars: ['⭐', '✨', '🌟', '💫', '🌠', '⚡', '🔆', '💥', '🎆', '🎇'],
  };

  const allStickers = Object.values(stickerCategories).flat();

  const handleAddEntry = () => {
    if (noteText.trim()) {
      const newEntry = {
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        time: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        text: noteText,
        stickers: selectedStickers,
        color: selectedColor,
      };

      setEntries([newEntry, ...entries]);
      setNoteText('');
      setSelectedStickers([]);
      setSelectedColor('pink');
    }
  };

  const handleAddSticker = (sticker) => {
    setSelectedStickers([...selectedStickers, sticker]);
  };

  const handleRemoveSticker = (index) => {
    setSelectedStickers(selectedStickers.filter((_, i) => i !== index));
  };

  const handleDeleteEntry = (entryId) => {
    setEntries(entries.filter((entry) => entry.id !== entryId));
  };

  return (
    <div className="journal-pastel-container">
      <div className="pastel-bg-circle pastel-bg-1"></div>
      <div className="pastel-bg-circle pastel-bg-2"></div>
      <div className="pastel-bg-circle pastel-bg-3"></div>

      <div className="journal-pastel-content">
        {/* Back button */}
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>

        {/* Header */}
        <div className="pastel-header">
          <h1 className="pastel-title">📓 My Journal</h1>
          <p className="pastel-subtitle">
            Write freely. Express yourself. Add stickers. ✨
          </p>
        </div>

        {/* Write Section */}
        <div className="pastel-write-section">
          {/* Color Picker */}
          <div className="color-picker-section">
            <p className="color-label">Choose your entry color:</p>
            <div className="color-picker">
              {Object.entries(pastelColors).map(([colorName, colorValue]) => (
                <button
                  key={colorName}
                  className={`color-btn ${selectedColor === colorName ? 'active' : ''}`}
                  style={{ backgroundColor: colorValue }}
                  onClick={() => setSelectedColor(colorName)}
                  title={colorName}
                ></button>
              ))}
            </div>
          </div>

          {/* Selected Stickers Display */}
          {selectedStickers.length > 0 && (
            <div className="selected-stickers-pastel">
              <p className="sticker-count">Stickers: {selectedStickers.length}</p>
              <div className="stickers-display">
                {selectedStickers.map((sticker, index) => (
                  <div key={index} className="sticker-with-remove">
                    <span className="sticker-emoji">{sticker}</span>
                    <button
                      className="remove-sticker-pastel"
                      onClick={() => handleRemoveSticker(index)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Text Area Preview */}
          <div
            className="entry-preview"
            style={{ backgroundColor: pastelColors[selectedColor] }}
          >
            <textarea
              className="pastel-input"
              placeholder="Write your thoughts, feelings, and dreams... ✨"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              style={{ backgroundColor: 'rgba(255,255,255,0.6)' }}
            />

            {/* Live Sticker Preview */}
            {selectedStickers.length > 0 && (
              <div className="preview-stickers">
                {selectedStickers.slice(0, 6).map((sticker, index) => (
                  <span key={index} className="preview-sticker">
                    {sticker}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Sticker Picker */}
          <div className="sticker-picker-pastel">
            <p className="sticker-picker-title">✨ Add Unlimited Stickers!</p>
            <div className="sticker-categories">
              {Object.entries(stickerCategories).map(([category, stickers]) => (
                <div key={category} className="sticker-category-pastel">
                  <p className="category-label">
                    {category === 'moods' && '😊 Moods'}
                    {category === 'nature' && '🌸 Nature'}
                    {category === 'objects' && '✨ Objects'}
                    {category === 'activities' && '🎯 Activities'}
                    {category === 'hearts' && '💚 Hearts'}
                    {category === 'stars' && '⭐ Stars'}
                  </p>
                  <div className="sticker-grid-pastel">
                    {stickers.map((sticker) => (
                      <button
                        key={sticker}
                        className="sticker-btn-pastel"
                        onClick={() => handleAddSticker(sticker)}
                      >
                        {sticker}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            className="save-btn-pastel"
            onClick={handleAddEntry}
            disabled={!noteText.trim()}
          >
            💾 Save Entry
          </button>
        </div>

        {/* Entries Grid */}
        <div className="pastel-entries-section">
          <h2 className="entries-title">📖 Your Entries</h2>

          {entries.length === 0 ? (
            <p className="no-entries-pastel">
              No entries yet. Start journaling! 🌟
            </p>
          ) : (
            <div className="entries-grid">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="pastel-entry-card"
                  style={{ backgroundColor: pastelColors[entry.color] }}
                >
                  {/* Delete Button */}
                  <button
                    className="delete-btn-pastel"
                    onClick={() => handleDeleteEntry(entry.id)}
                  >
                    ✕
                  </button>

                  {/* Entry Date & Time */}
                  <div className="entry-meta">
                    <p className="entry-date-pastel">{entry.date}</p>
                    <p className="entry-time-pastel">{entry.time}</p>
                  </div>

                  {/* Entry Text */}
                  <p className="entry-text-pastel">{entry.text}</p>

                  {/* Entry Stickers */}
                  {entry.stickers.length > 0 && (
                    <div className="entry-stickers-pastel">
                      {entry.stickers.map((sticker, index) => (
                        <span key={index} className="card-sticker">
                          {sticker}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Sticker Count Badge */}
                  <div className="sticker-badge">
                    {entry.stickers.length} stickers ✨
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pastel-footer">
          <p>💚 This is your safe space. Write freely. Be yourself. ✨</p>
        </div>
      </div>
    </div>
  );
}
