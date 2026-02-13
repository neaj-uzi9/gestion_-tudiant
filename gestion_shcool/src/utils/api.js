const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function apiFetch(path, options = {}) {
    const token = localStorage.getItem('token');
    const headers = Object.assign({}, options.headers || {});
    // default JSON header when body present
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API}${path}`, Object.assign({}, options, { headers }));
    if (!res.ok) {
        let err = { message: res.statusText };
        try { err = await res.json(); } catch(e){}
        throw new Error(err.message || `Request failed: ${res.status}`);
    }
    // some endpoints return empty body (204)
    const text = await res.text();
    try { return text ? JSON.parse(text) : null; } catch(e) { return text; }
}

export const auth = {
    register: (data) => apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data) => apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
};

export const dashboard = () => apiFetch('/api/dashboard');

export const students = {
    list: () => apiFetch('/api/students'),
    get: (id) => apiFetch(`/api/students/${id}`),
    create: (data) => apiFetch('/api/students', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/students/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/students/${id}`, { method: 'DELETE' }),
};

export const teachers = {
    list: () => apiFetch('/api/teachers'),
    get: (id) => apiFetch(`/api/teachers/${id}`),
    create: (data) => apiFetch('/api/teachers', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/teachers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/teachers/${id}`, { method: 'DELETE' }),
};

export const subjects = {
    list: () => apiFetch('/api/subjects'),
    get: (id) => apiFetch(`/api/subjects/${id}`),
    create: (data) => apiFetch('/api/subjects', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/subjects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/subjects/${id}`, { method: 'DELETE' }),
};

export const classes = {
    list: () => apiFetch('/api/classes'),
    get: (id) => apiFetch(`/api/classes/${id}`),
    create: (data) => apiFetch('/api/classes', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/classes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/classes/${id}`, { method: 'DELETE' }),
};

export const absences = {
    list: () => apiFetch('/api/absences'),
    get: (id) => apiFetch(`/api/absences/${id}`),
    create: (data) => apiFetch('/api/absences', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/absences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/absences/${id}`, { method: 'DELETE' }),
};

export const notes = {
    list: () => apiFetch('/api/notes'),
    get: (id) => apiFetch(`/api/notes/${id}`),
    create: (data) => apiFetch('/api/notes', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => apiFetch(`/api/notes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id) => apiFetch(`/api/notes/${id}`, { method: 'DELETE' }),
};

export default { auth, dashboard, students, teachers, subjects, classes, absences, notes };
