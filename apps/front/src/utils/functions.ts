export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const hasPermission = (user, key) =>
  user?.role?.permissionsRoles?.some(p => p.permission.key === key);

export const hasRole = (user, key) =>
  user?.role?.name === key;
