// Moved to the shared package; this path stays so existing imports keep working.
// Landing issues the shared gcode_session for every app: sign-in, sign-up,
// Google and role selection all end in startSession.
export * from "@globalcommunityofdomainexpert/session";
export { signSession, startSession } from "@globalcommunityofdomainexpert/session/sign";
