

const BASE_URL = "https://57.159.29.179:8080/auth";

// --- Signup API ---
export async function signup({ username, email, password, firstname, lastname }) {
  try {
    const res = await fetch("http://57.159.29.179:8080/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, firstname, lastname }),

    });

    return await res.json(); 
  } catch (error) {
    console.error("Signup error:", error);
    throw error;
  }
}

// --- Login API ---
export async function login({ username, password }) {
  try {
    const res = await fetch("http://57.159.29.179:8080/auth/sign-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    return await res.json();
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}
