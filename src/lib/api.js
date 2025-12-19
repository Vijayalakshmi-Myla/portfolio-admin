const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function authHeader() {
  return {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };
}

/* AUTH */
export async function login(data) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

/* SKILLS */
export const getSkills = () =>
  fetch(`${API_URL}/skills`).then(r => r.json());

export const addSkill = data =>
  fetch(`${API_URL}/skills`, {
    method: "POST",
    headers: authHeader(),
    body: JSON.stringify(data)
  });

/* PROJECTS */
export const getProjects = () =>
  fetch(`${API_URL}/projects`).then(r => r.json());

export const addProject = data =>
  fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: authHeader(),
    body: JSON.stringify(data)
  });

export const deleteProject = id =>
  fetch(`${API_URL}/projects/${id}`, {
    method: "DELETE",
    headers: authHeader()
  });

/* CONTACT */
export const getContact = () =>
  fetch(`${API_URL}/contact`).then(r => r.json());

export const updateContact = data =>
  fetch(`${API_URL}/contact`, {
    method: "PUT",
    headers: authHeader(),
    body: JSON.stringify(data)
  });
