import React, { useState } from 'react';
import useStoredState from './useStoredState';
import './mood-tracker.css';

export default function MoodTracker({ onBack, userName = 'Friend' }) {
  const [entries, setEntries] = useStoredState('motivationalApp.mood.entries', []);
  const [currentMood, setCurrentMood] = useState(null);
  const [energyLevel, setEnergyLevel] = useState(null);
  const [note, setNote] = useState('');
  const [showForm, setShowForm] = useState(true);

  const moods = [
    { emoji: '😄', label: 'Happy', color: '#FFD700' },
    { emoji: '😊', label: 'Calm', color: '#A8E6CF' },
    { emoji: '😐', label: 'Neutral', color: '#FFE5B4' },
    { emoji: '😔', label: 'Sad', color: '#B0E0E6' },
    { emoji: '😫', label: 'Stressed', color: '#FFB6C1' },
    { emoji: '😡', label: 'Angry', color: '#FF7F7F' },
  ];

  const energyLevels = [
    { label: 'Low', value: 'low', icon: '🪫' },
    { label: 'Medium', value: 'medium', icon: '🔋' },
    { label: 'High', value: 'high', icon: '⚡' },
  ];

  const handleAddEntry = () => {
    if (currentMood) {
      const newEntry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        mood: currentMood,
        energy: energyLevel,
        note: note,
        timestamp: new Date(),
      };

      setEntries([newEntry, ...entries]);
      setCurrentMood(null);
      setEnergyLevel(null);
      setNote('');
      setShowForm(false);

      // Show form again after 2 seconds
      setTimeout(() => setShowForm(true), 2000);
    }
  };

  const getTodayEntry = () => {
    const today = new Date().toISOString().split('T')[0];
    return entries.find((e) => e.date === today);
  };

  const getMostFrequentMood = () => {
    if (entries.length === 0) return null;
    const moodCounts = {};
    entries.forEach((e) => {
      moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
    });
    const mostFrequent = Object.keys(moodCounts).reduce((a, b) =>
      moodCounts[a] > moodCounts[b] ? a : b
    );
    return moods.find((m) => m.label === mostFrequent);
  };

  const getConsecutiveStreak = () => {
    if (entries.length === 0) return 0;
    let streak = 0;
    let currentDate = new Date();

    for (let i = 0; i < 365; i++) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const hasEntry = entries.some((e) => e.date === dateStr);

      if (hasEntry) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  const getReflections = () => {
    if (entries.length === 0) return [];

    const reflections = [];

    // Check streak
    const streak = getConsecutiveStreak();
    if (streak > 0) {
      if (streak === 1) {
        reflections.push(`🌱 You've started tracking your mood today!`);
      } else if (streak === 7) {
        reflections.push(`🎉 Amazing! You've been checking in for a whole week!`);
      } else if (streak > 7) {
        reflections.push(
          `🔥 You're on a ${streak}-day streak! Keep up the great work!`
        );
      }
    }

    // Check mood patterns
    const recentEntries = entries.slice(0, 7);
    const happyCount = recentEntries.filter((e) => e.mood === 'Happy').length;
    if (happyCount >= 5) {
      reflections.push(`😄 You've been feeling happy lately. That's wonderful!`);
    }

    const stressedCount = recentEntries.filter(
      (e) => e.mood === 'Stressed'
    ).length;
    if (stressedCount >= 4) {
      reflections.push(
        `💚 You seem stressed this week. Remember to take breaks and be kind to yourself.`
      );
    }

    // Energy pattern
    const highEnergyDays = recentEntries.filter(
      (e) => e.energy === 'high'
    ).length;
    if (highEnergyDays >= 4) {
      reflections.push(
        `⚡ You're full of energy! Channel it into things you love!`
      );
    }

    // Emotional consistency
    if (entries.length >= 10) {
      const lastTenMoods = entries.slice(0, 10).map((e) => e.mood);
      const uniqueMoods = new Set(lastTenMoods).size;
      if (uniqueMoods <= 3) {
        reflections.push(
          `🎯 You've been consistent with your moods. This helps identify patterns.`
        );
      }
    }

    return reflections.length > 0
      ? reflections
      : [
          `💭 Keep tracking your mood to discover patterns and insights about yourself.`,
        ];
  };

  const getCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Empty cells before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Days of month
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(
        i
      ).padStart(2, '0')}`;
      const entry = entries.find((e) => e.date === dateStr);
      days.push({
        day: i,
        date: dateStr,
        entry: entry,
        isToday:
          dateStr ===
          new Date().toISOString().split('T')[0],
      });
    }

    return days;
  };

  const todayEntry = getTodayEntry();
  const mostFrequentMood = getMostFrequentMood();
  const streak = getConsecutiveStreak();
  const reflections = getReflections();
  const calendarDays = getCalendarDays();

  return (
    <div className="mood-tracker-container">
      <div className="mood-bg-circle mood-bg-1"></div>
      <div className="mood-bg-circle mood-bg-2"></div>
      <div className="mood-bg-circle mood-bg-3"></div>

      <div className="mood-tracker-content">
        {/* Back button */}
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>

        {/* Header with username */}
        <div className="mood-header">
          <h1 className="mood-title">💭 Mood Tracker</h1>
          <p className="mood-greeting">
            Hi <span className="username">{userName}</span>! How are you feeling today?
          </p>
        </div>

        {/* Daily Check-In Form */}
        {entries.length === 0 ? (
          // Empty State
          <div className="empty-state">
            <div className="empty-icon">🌱</div>
            <h2>Start Your Journey</h2>
            <p>
              Track your mood daily and discover patterns in your emotional
              wellbeing.
            </p>
          </div>
        ) : null}

        {showForm && (
          <div className="daily-checkin-section">
            <h2 className="section-title">📝 Daily Check-In</h2>

            {/* Mood Selection */}
            <div className="checkin-part">
              <p className="checkin-label">How are you feeling right now?</p>
              <div className="mood-selector">
                {moods.map((mood) => (
                  <button
                    key={mood.label}
                    className={`mood-btn ${currentMood === mood.label ? 'active' : ''}`}
                    onClick={() => setCurrentMood(mood.label)}
                    style={{
                      backgroundColor:
                        currentMood === mood.label ? mood.color : 'white',
                    }}
                  >
                    <span className="mood-emoji">{mood.emoji}</span>
                    <span className="mood-label">{mood.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Energy Level */}
            {currentMood && (
              <div className="checkin-part">
                <p className="checkin-label">What's your energy level?</p>
                <div className="energy-selector">
                  {energyLevels.map((level) => (
                    <button
                      key={level.value}
                      className={`energy-btn ${energyLevel === level.value ? 'active' : ''}`}
                      onClick={() => setEnergyLevel(level.value)}
                    >
                      <span className="energy-icon">{level.icon}</span>
                      <span>{level.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Note */}
            {currentMood && (
              <div className="checkin-part">
                <p className="checkin-label">What's on your mind? (Optional)</p>
                <textarea
                  className="mood-note"
                  placeholder="Write your thoughts..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows="3"
                />
              </div>
            )}

            {/* Submit Button */}
            {currentMood && (
              <button
                className="checkin-submit-btn"
                onClick={handleAddEntry}
              >
                ✨ Save Check-In
              </button>
            )}
          </div>
        )}

        {/* Success Message */}
        {!showForm && todayEntry && (
          <div className="success-message">
            <div className="success-emoji">🎉</div>
            <p>Great job checking in today! You're taking care of yourself. 💚</p>
          </div>
        )}

        {/* Mood Calendar */}
        {entries.length > 0 && (
          <div className="calendar-section">
            <h2 className="section-title">📅 Mood Calendar</h2>
            <div className="calendar">
              <div className="calendar-header">
                <p>Sun</p>
                <p>Mon</p>
                <p>Tue</p>
                <p>Wed</p>
                <p>Thu</p>
                <p>Fri</p>
                <p>Sat</p>
              </div>
              <div className="calendar-grid">
                {calendarDays.map((day, index) => (
                  <div
                    key={index}
                    className={`calendar-day ${day?.isToday ? 'today' : ''}`}
                  >
                    {day ? (
                      <>
                        <span className="day-number">{day.day}</span>
                        {day.entry && (
                          <span
                            className="day-mood"
                            style={{
                              backgroundColor: moods.find(
                                (m) => m.label === day.entry.mood
                              )?.color,
                            }}
                          >
                            {moods.find((m) => m.label === day.entry.mood)
                              ?.emoji}
                          </span>
                        )}
                      </>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mood Statistics */}
        {entries.length > 0 && (
          <div className="stats-section">
            <h2 className="section-title">📈 Your Insights</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <p className="stat-label">Most Frequent Mood</p>
                <div className="stat-value">
                  <span>{mostFrequentMood?.emoji}</span>
                  <span>{mostFrequentMood?.label}</span>
                </div>
              </div>

              <div className="stat-card">
                <p className="stat-label">Current Streak</p>
                <div className="stat-value">
                  <span className="streak-number">{streak}</span>
                  <span className="streak-label">
                    {streak === 1 ? 'Day' : 'Days'}
                  </span>
                </div>
              </div>

              <div className="stat-card">
                <p className="stat-label">Total Entries</p>
                <div className="stat-value">
                  <span className="entry-count">{entries.length}</span>
                </div>
              </div>

              <div className="stat-card">
                <p className="stat-label">Tracking Since</p>
                <div className="stat-value">
                  <span className="tracking-date">
                    {entries.length > 0
                      ? new Date(
                          entries[entries.length - 1].timestamp
                        ).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })
                      : 'Today'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reflections Section */}
        {entries.length > 0 && (
          <div className="reflections-section">
            <h2 className="section-title">💭 Reflections</h2>
            <div className="reflections-list">
              {reflections.map((reflection, index) => (
                <div key={index} className="reflection-card">
                  <p>{reflection}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mood-footer">
          <p>
            {entries.length === 0
              ? "Start by checking in today to begin tracking your emotional wellbeing. 🌱"
              : `You're doing great, ${userName}! Keep checking in and watching your patterns emerge. 💚`}
          </p>
        </div>
      </div>
    </div>
  );
}
