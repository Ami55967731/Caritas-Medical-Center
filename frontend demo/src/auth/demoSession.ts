export const demoRoleStorageKey = "caritas-clinic.demo-role";

export type DemoRole = "student" | "staff";

export function getDemoRole(): DemoRole | null {
  const isDemoRole = (role: string | null): role is DemoRole =>
    role === "student" || role === "staff";
  const localRole = window.localStorage.getItem(demoRoleStorageKey);
  if (isDemoRole(localRole)) return localRole;

  const sessionRole = window.sessionStorage.getItem(demoRoleStorageKey);
  return isDemoRole(sessionRole) ? sessionRole : null;
}

export function setDemoRole(role: DemoRole) {
  window.localStorage.setItem(demoRoleStorageKey, role);
  window.sessionStorage.removeItem(demoRoleStorageKey);
}

export function clearDemoRole() {
  window.localStorage.removeItem(demoRoleStorageKey);
  window.sessionStorage.removeItem(demoRoleStorageKey);
}
