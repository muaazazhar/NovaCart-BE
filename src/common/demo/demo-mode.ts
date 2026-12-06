/**
 * Read-only demo accounts.
 *
 * Users flagged `isDemo` (the logins published on the portfolio) can read everything but
 * write nothing, apart from managing their own session (log in, refresh, log out).
 * Accounts without the flag are never affected.
 */
import { DEMO_ALLOWED_WRITES } from './demo-rules';

export const DEMO_READ_ONLY_MESSAGE =
  "You don't have access to make changes with this demo account. Please contact the admin for access.";

const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export interface DemoRequest {
  method: string;
  /** Express route path, e.g. "/api/users/:id". */
  path: string;
  isDemo?: boolean;
}

export function isDemoBlocked(
  req: DemoRequest,
  allowedWrites: RegExp[] = DEMO_ALLOWED_WRITES,
): boolean {
  if (!req.isDemo || READ_METHODS.has(req.method.toUpperCase())) return false;
  return !allowedWrites.some((re) => re.test(req.path));
}
