import { isDemoBlocked } from './demo-mode';

describe('read-only demo accounts', () => {
  const allowed = [/\/auth\/(login|refresh|logout)$/];
  const req = (method: string, path: string, isDemo = true) =>
    isDemoBlocked({ method, path, isDemo }, allowed);

  it('lets demo accounts read and manage their session', () => {
    expect(req('GET', '/api/users/:id')).toBe(false);
    expect(req('POST', '/api/auth/refresh')).toBe(false);
    expect(req('POST', '/api/auth/logout')).toBe(false);
  });

  it('blocks every other write from a demo account', () => {
    expect(req('POST', '/api/auth/change-password')).toBe(true);
    expect(req('PATCH', '/api/companies/:id')).toBe(true);
    expect(req('DELETE', '/api/users/:id')).toBe(true);
    expect(req('put', '/api/roles/:id/permissions')).toBe(true);
  });

  it('never affects accounts without the flag', () => {
    expect(req('DELETE', '/api/users/:id', false)).toBe(false);
  });
});
