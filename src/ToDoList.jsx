import React, { useState } from 'react';
import useStoredState from './useStoredState';
import './todolist.css';

export default function ToDoList({ onBack }) {
  const [listType, setListType] = useStoredState('motivationalApp.todo.listType', null);
  const [tasksByType, setTasksByType] = useStoredState('motivationalApp.todo.tasksByType', {
    daily: [],
    weekly: [],
    monthly: [],
  });
  const tasks = listType ? tasksByType[listType] || [] : [];

  const setCurrentTasks = (updater) => {
    if (!listType) return;

    setTasksByType((previousTasksByType) => {
      const currentTasks = previousTasksByType[listType] || [];
      const nextTasks =
        typeof updater === 'function' ? updater(currentTasks) : updater;

      return {
        ...previousTasksByType,
        [listType]: nextTasks,
      };
    });
  };
  const [newTask, setNewTask] = useState('');
  const [completedFlower, setCompletedFlower] = useState(null);

  const appreciationMessages = [
    "You're crushing it! 🌟",
    "Amazing work! Keep going! 💪",
    "Proud of you! 🎉",
    "You're doing great! 💚",
    "One step closer to your goals! 🚀",
    "Wonderful! You got this! ✨",
    "Beautiful progress! 🌈",
    "You're a star! ⭐",
  ];

  const flowers = ['🌼', '🌻', '🌷', '🌹', '🌺', '🌸', '💐', '🌾'];

  const listOptions = [
    { id: 'daily', label: 'Daily', emoji: '📅' },
    { id: 'weekly', label: 'Weekly', emoji: '📆' },
    { id: 'monthly', label: 'Monthly', emoji: '📋' },
  ];

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      setCurrentTasks([
        ...tasks,
        { id: Date.now(), text: newTask, completed: false },
      ]);
      setNewTask('');
    }
  };

  const handleCompleteTask = (taskId) => {
    setCurrentTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    );

    // Show flower and appreciation
    const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
    setCompletedFlower({
      flower: randomFlower,
      message: appreciationMessages[Math.floor(Math.random() * appreciationMessages.length)],
      id: Date.now(),
    });

    // Hide flower after 3 seconds
    setTimeout(() => setCompletedFlower(null), 3000);
  };

  const handleDeleteTask = (taskId) => {
    setCurrentTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  // Show list type selector if no type selected
  if (!listType) {
    return (
      <div className="todolist-container">
        <div className="todolist-bg-circle todolist-bg-1"></div>
        <div className="todolist-bg-circle todolist-bg-2"></div>
        <div className="todolist-bg-circle todolist-bg-3"></div>

        <div className="todolist-content">
          <button className="back-button" onClick={onBack}>
            Back to Menu
          </button>

          <div className="todolist-header">
            <h1 className="todolist-title">My To Do List 📝</h1>
            <p className="todolist-subtitle">
              Choose what kind of list you want to create
            </p>
          </div>

          <div className="list-type-grid">
            {listOptions.map((option) => (
              <button
                key={option.id}
                className="list-type-card"
                onClick={() => {
                  setListType(option.id);
                }}
              >
                <div className="list-type-emoji">{option.emoji}</div>
                <h2 className="list-type-label">{option.label} Tasks</h2>
                <p className="list-type-desc">
                  {option.id === 'daily' && 'Track your daily goals'}
                  {option.id === 'weekly' && 'Plan your weekly tasks'}
                  {option.id === 'monthly' && 'Organize monthly projects'}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Show the actual to-do list
  return (
    <div className="todolist-container">
      <div className="todolist-bg-circle todolist-bg-1"></div>
      <div className="todolist-bg-circle todolist-bg-2"></div>
      <div className="todolist-bg-circle todolist-bg-3"></div>

      <div className="todolist-content">
        <div style={{ alignSelf: 'stretch', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="back-button" onClick={onBack}>
            Back to Menu
          </button>
          <button
            className="back-button"
            onClick={() => {
              setListType(null);
            }}
          >
            Change List Type
          </button>
        </div>

        {/* Header */}
        <div className="todolist-header">
          <h1 className="todolist-title">
            {listOptions.find((o) => o.id === listType)?.emoji}{' '}
            {listOptions.find((o) => o.id === listType)?.label} Tasks
          </h1>
          <p className="todolist-subtitle">
            Complete your tasks and celebrate your progress! 🎉
          </p>
        </div>

        {/* Add Task Form */}
        <form className="add-task-form" onSubmit={handleAddTask}>
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit" className="add-task-btn">
            + Add Task
          </button>
        </form>

        {/* Tasks List */}
        <div className="tasks-list">
          {tasks.length === 0 ? (
            <p className="no-tasks">
              No tasks yet. Add one to get started! 🌟
            </p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => handleCompleteTask(task.id)}
                />
                <span className="task-text">{task.text}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Completion Stats */}
        {tasks.length > 0 && (
          <div className="completion-stats">
            <p>
              Completed: <strong>{tasks.filter((t) => t.completed).length}</strong> of{' '}
              <strong>{tasks.length}</strong>
            </p>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${(tasks.filter((t) => t.completed).length / tasks.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        )}

        {/* Appreciation Message & Flower */}
        {completedFlower && (
          <div className="appreciation-popup">
            <div className="flower-animation">{completedFlower.flower}</div>
            <p className="appreciation-message">{completedFlower.message}</p>
          </div>
        )}

        {/* Motivational Footer */}
        <div className="todo-footer">
          <p>💚 Remember: Every small task completed is a victory!</p>
        </div>
      </div>
    </div>
  );
}
