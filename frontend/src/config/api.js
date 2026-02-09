// API endpoint configuration for form submissions, etc.
const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const endpoints = {
  contact: `${API_BASE}/contact`,
}

export default { endpoints }
