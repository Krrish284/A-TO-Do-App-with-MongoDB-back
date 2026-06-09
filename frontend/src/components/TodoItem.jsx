import { useState } from 'react';
import { useUpdateTodo, useDeleteTodo } from '../hooks/useTodos';

export default function TodoItem({ todo }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editDueDate, setEditDueDate] = useState(
    todo.dueDate ? todo.dueDate.split('T')[0] : ''
  );

  const { mutate: updateTodo } = useUpdateTodo();
  const { mutate: deleteTodo, isPending: isDeleting } = useDeleteTodo();

  function handleToggleComplete() {
    updateTodo({ id: todo._id, data: { completed: !todo.completed } });
  }

  function handleDelete() {
    if (window.confirm('Delete this task?')) {
      deleteTodo(todo._id);
    }
  }

  function handleSave() {
    if (!editTitle.trim()) return;
    updateTodo({
      id: todo._id,
      data: {
        title: editTitle.trim(),
        description: editDescription.trim(),
        dueDate: editDueDate || null,
      },
    });
    setEditing(false);
  }

  function handleCancel() {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditDueDate(todo.dueDate ? todo.dueDate.split('T')[0] : '');
    setEditing(false);
  }

  if (editing) {
    return (
      <div className="card todo-item">
        <div className="todo-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            maxLength={200}
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
            maxLength={2000}
          />
          <input
            type="date"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
          />
          <div className="todo-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
            <button className="btn btn-ghost" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isOverdue =
    todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div className={`card todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
        />
        <span className="checkmark" />
      </label>
      <div className="todo-content">
        <div className="todo-title">{todo.title}</div>
        {todo.description && <div className="todo-desc">{todo.description}</div>}
        <div className="todo-meta">
          {todo.dueDate && (
            <span className={`todo-due ${isOverdue ? 'overdue' : ''}`}>
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
          <span className="todo-date">
            Created: {new Date(todo.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="todo-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setEditing(true)}
          title="Edit"
        >
          Edit
        </button>
        <button
          className="btn btn-ghost btn-sm btn-danger"
          onClick={handleDelete}
          disabled={isDeleting}
          title="Delete"
        >
          {isDeleting ? '...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
