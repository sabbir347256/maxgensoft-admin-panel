const email = process.env.ADMIN_EMAIL || "admin@maxgensoft.com";
const password = process.env.ADMIN_PASSWORD || "admin123";
const secret = process.env.AUTH_SECRET || "change-this-secret";

export function validateCredentials(inputEmail, inputPassword) {
  return inputEmail === email && inputPassword === password;
}

export function issueToken() {
  return Buffer.from(`${email}:${secret}`).toString("base64");
}

export function getAdminUser() {
  return { email, name: "Administrator" };
}

export function isAuthorized(request) {
  const header = request.headers.get("authorization") || "";
  return header === `Bearer ${issueToken()}`;
}
