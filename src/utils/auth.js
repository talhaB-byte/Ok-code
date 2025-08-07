// utils/auth.js
export function getUser() {
  const raw = localStorage.getItem("user");

  if (!raw || raw === "undefined") return null;

  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("❌ Invalid user in localStorage:", err);
    return null;
  }
}

export function isLoggedIn() {
  return !!getUser();
}

export function logout() {
  localStorage.removeItem("user");
}
