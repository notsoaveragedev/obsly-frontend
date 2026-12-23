// demo auth — swap for real API calls later
export const TOKEN_COOKIE = "obsly_token";

// off while the UI is being built, so every page opens without signing in; turn on with the backend
export const IS_GUARD_ON: boolean = false;

// first screen after signing in
export const APP_HOME = "/overview";

// routes reachable without a token
export const AUTH_ROUTES = ["/login", "/signup", "/forgot", "/reset", "/otp"];

// store a token client-side so the middleware guard lets the user in
export function setToken(token = "demo") {
  document.cookie = `${TOKEN_COOKIE}=${token}; path=/; max-age=604800`;
}

// clear the token on logout
export function clearToken() {
  document.cookie = `${TOKEN_COOKIE}=; path=/; max-age=0`;
}
