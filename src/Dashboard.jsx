import React, { useState } from 'react';
import './Dashboard.css';

export default function Dashboard({ onSelectTodo, onSelectJournal, onSelectMood }) {
  const [selectedOption, setSelectedOption] = useState(null);

  const options = [
    {
      id: 'todo',
      title: 'To Do List',
      emoji: '✅',
      description: 'Create and track your daily tasks and goals',
      color: '#e8d5c4',
      icon: '📋',
    },
    {
      id: 'journal',
      title: 'Journal',
      emoji: '📓',
      description: 'Write your thoughts, feelings, and reflections',
      color: '#f0e4d8',
      icon: '✏️',
    },
    {
      id: 'mood',
      title: 'Mood Tracker',
      emoji: '💭',
      description: 'Track your emotions and see patterns over time',
      color: '#ecd9c4',
      icon: '📊',
    },
  ];

  const handleOptionClick = (optionId) => {
    setSelectedOption(optionId);

    if (optionId === 'todo') {
      onSelectTodo?.();
    } else if (optionId === 'journal') {
      onSelectJournal?.();
    } else if (optionId === 'mood') {
      onSelectMood?.();
    }
  };

  return (
    <div className="dashboard-container">
      {/* Background decorative circles */}
      <div className="dashboard-bg-circle dashboard-bg-1"></div>
      <div className="dashboard-bg-circle dashboard-bg-2"></div>
      <div className="dashboard-bg-circle dashboard-bg-3"></div>

      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Your Wellness Hub 🌿</h1>
          <p className="dashboard-subtitle">
            Choose what you'd like to work on today
          </p>
        </div>

        {/* Options Grid */}
        <div className="options-grid">
          {options.map((option) => (
            <div
              key={option.id}
              className="option-card"
              onClick={() => handleOptionClick(option.id)}
              style={{
                backgroundColor: option.color,
              }}
            >
              {/* Top emoji */}
              <div className="option-emoji">{option.emoji}</div>

              {/* Title */}
              <h2 className="option-title">{option.title}</h2>

              {/* Description */}
              <p className="option-description">{option.description}</p>

              {/* Icon at bottom */}
              <div className="option-icon">{option.icon}</div>

              {/* Hover arrow */}
              <div className="option-arrow">→</div>
            </div>
          ))}
        </div>

        {/* Selected Option Message */}
        {selectedOption && (
          <div className="selected-message">
            <p>
              🎯 You selected:{' '}
              <strong>
                {options.find((o) => o.id === selectedOption).title}
              </strong>
            </p>
            <p className="message-hint">
              (This feature is coming soon! We're building it for you 💚)
            </p>
          </div>
        )}

        {/* Motivational footer */}
        <div className="dashboard-footer">
          <p>💚 Remember: Small steps lead to big changes</p>
          <p className="footer-subtext">
            Choose one thing to focus on today. You've got this!
          </p>
        </div>
      </div>
    </div>
  );
}
