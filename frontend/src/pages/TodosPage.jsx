import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

export default function TodosPage() {
  const [filters, setFilters] = useState({
    status: 'all',
    sort: 'createdAt',
    order: 'desc',
    page: 1,
    limit: 20,
  });

  const { data, isLoading, isError, error } = useTodos(filters);

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  }

  function handlePageChange(page) {
    setFilters((prev) => ({ ...prev, page }));
  }

  return (
    <div className="todos-page">
      <div className="todos-header">
        <h2>My Tasks</h2>
      </div>

      <TodoForm />

      <div className="todos-controls">
        <div className="control-group">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="control-group">
          <label htmlFor="sort-by">Sort by</label>
          <select
            id="sort-by"
            value={filters.sort}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
          >
            <option value="createdAt">Created</option>
            <option value="dueDate">Due date</option>
            <option value="title">Title</option>
          </select>
        </div>
        <div className="control-group">
          <label htmlFor="sort-order">Order</label>
          <select
            id="sort-order"
            value={filters.order}
            onChange={(e) => handleFilterChange('order', e.target.value)}
          >
            <option value="desc">Newest</option>
            <option value="asc">Oldest</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="page-center">
          <div className="spinner" />
        </div>
      ) : isError ? (
        <div className="alert alert-error">{error.message}</div>
      ) : (
        <>
          <TodoList todos={data.data} />
          {data.pagination.pages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-ghost"
                disabled={filters.page <= 1}
                onClick={() => handlePageChange(filters.page - 1)}
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {data.pagination.page} of {data.pagination.pages}
              </span>
              <button
                className="btn btn-ghost"
                disabled={filters.page >= data.pagination.pages}
                onClick={() => handlePageChange(filters.page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
