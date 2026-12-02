// Mock user database supporting 3 roles: admin, staff, user
const USERS = [
  { username: "admin", password: "123", role: "admin" },
  { username: "staff", password: "123", role: "staff" },
  { username: "user",  password: "123", role: "user" }
];

// Map each role to its respective dashboard path (relative to root)
const ROLE_DASHBOARDS = {
  admin: "pages/admin.html",
  staff: "pages/staff.html",
  user:  "pages/user.html"
};

/**
 * Authenticates credentials and redirects to the role-specific dashboard.
 */
function login(username, password) {
  const account = USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (!account) {
    return false;
  }

  localStorage.setItem("currentUser", JSON.stringify(account));
  window.location.href = ROLE_DASHBOARDS[account.role];
  return true;
}

/**
 * Redirects already logged-in users away from the login page to their dashboard.
 */
function redirectIfAuthenticated() {
  const rawUser = localStorage.getItem("currentUser");
  if (!rawUser) return;

  const currentUser = JSON.parse(rawUser);
  if (ROLE_DASHBOARDS[currentUser.role]) {
    window.location.href = ROLE_DASHBOARDS[currentUser.role];
  }
}

/**
 * Protects dashboard pages. Redirects if unauthenticated or unauthorized.
 */
function requireRole(allowedRole) {
  const rawUser = localStorage.getItem("currentUser");

  if (!rawUser) {
    window.location.href = "../index.html";
    return;
  }

  const currentUser = JSON.parse(rawUser);

  if (currentUser.role !== allowedRole) {
    // Redirect to their actual allowed dashboard if they try to access another role's page
    window.location.href = "../" + ROLE_DASHBOARDS[currentUser.role];
  }
}

/**
 * Clears session and returns to the login page.
 */
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html";
}