export const validateEmail = (email: string): boolean => {
  if (!email || email.trim().length === 0) return false;
  // Basic check for @ and domain
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  if (!password || password.trim().length === 0) return false;
  return password.length >= 6;
};
