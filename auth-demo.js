// auth-demo.js
// Very small demo auth: one hard-coded account for presentation/demo purposes.

// Demo credentials (hard-coded on purpose for demo)
const DEMO_ACCOUNT = {
  email: "eleneavalishvili333@gmail.com",
  password: "Elene123!",
  name: "Elene"
};

function setDemoSession(user) {
  localStorage.setItem("demo_session", JSON.stringify({
    email: user.email,
    name: user.name,
    loginAt: Date.now()
  }));
}

function getDemoSession() {
  try {
    return JSON.parse(localStorage.getItem("demo_session") || "null");
  } catch (e) { return null; }
}

function clearDemoSession() {
  localStorage.removeItem("demo_session");
}

// Render auth buttons / status in navbar .auth-buttons element
function renderAuthButtons() {
  const container = document.querySelector(".auth-buttons");
  if (!container) return;
  const session = getDemoSession();
  if (!session) {
    container.innerHTML = `
      <a href="login.html" class="auth-btn">Log In</a>
      <a href="signup.html" class="auth-btn highlight">Sign Up</a>
    `;
  } else {
    container.innerHTML = `
      <span style="color:#00ffff;padding:8px 12px">Hi, ${escapeHtml(session.name)}</span>
      <button class="auth-btn" id="demoLogout">Log Out</button>
    `;
    const btn = document.getElementById("demoLogout");
    if (btn) btn.addEventListener("click", () => { clearDemoSession(); renderAuthButtons(); location.reload(); });
  }
}

// simple escape
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }

// run on DOM ready if script is included
document.addEventListener("DOMContentLoaded", renderAuthButtons);
