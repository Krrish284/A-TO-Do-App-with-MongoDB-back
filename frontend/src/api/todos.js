import { api } from './client';

export function fetchTodos({ status = 'all', sort = 'createdAt', order = 'desc', page = 1, limit = 20 } = {}) {
  const params = new URLSearchParams({ status, sort, order, page, limit });
  return api.get(`/todos?${params}`);
}

export function fetchTodo(id) {
  return api.get(`/todos/${id}`);
}

export function createTodo(data) {
  return api.post('/todos', data);
}

export function updateTodo(id, data) {
  return api.put(`/todos/${id}`, data);
}

export function deleteTodo(id) {
  return api.delete(`/todos/${id}`);
}
