const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error('Cannot reach the API. Check that the backend is running.');
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    const validation = payload.errors?.map(item => item.message).join(' · ');
    throw new Error(validation || payload.message || `Request failed (${response.status})`);
  }
  return payload;
}

export const studentApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) query.set(key, value);
    });
    return request(`/students${query.toString() ? `?${query}` : ''}`);
  },
  get: id => request(`/students/${id}`),
  create: student => request('/students', { method: 'POST', body: JSON.stringify(student) }),
  update: (id, student) => request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(student) }),
  remove: id => request(`/students/${id}`, { method: 'DELETE' }),
  health: () => request('/health')
};