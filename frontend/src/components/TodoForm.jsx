import { useState } from 'react';
import { useCreateTodo } from '../hooks/useTodos';

export default function TodoForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const { mutate: createTodo, isPending } = useCreateTodo();

  function resetForm() {
    setTitle('');
    setDescription('');
    setDueDate('');
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    createTodo(
      {
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
      },
      {
        onSuccess: resetForm,
        onError: (err) => setError(err.message),
      }
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card todo-form">
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-row">
        <div className="form-group form-group-grow">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            maxLength={200}
            autoFocus
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? 'Adding...' : 'Add Task'}
        </button>
      </div>
      <div className="form-row form-row-collapsed">
        <div className="form-group form-group-grow">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            rows={2}
            maxLength={2000}
          />
        </div>
        <div className="form-group">
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>
    </form>
  );
}
