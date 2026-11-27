import "express-session";

declare module "express-session" {
  interface SessionData {
    currentUser?: Record<string, unknown>;
  }
}
