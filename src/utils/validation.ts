export const formatAadhar = (aadhar: string): string => {
  // Remove all non-digits
  const cleaned = aadhar.replace(/\D/g, '');
  // Add space after every 4 digits
  const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
  return formatted;
};

export const validateAadhar = (aadhar: string): boolean => {
  const cleaned = aadhar.replace(/\s/g, '');
  return /^\d{12}$/.test(cleaned);
};

export const validatePAN = (pan: string): boolean => {
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase());
};

export const validateGST = (gst: string): boolean => {
  return /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(gst.toUpperCase());
};

export const validatePhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\s|-/g, '');
  return /^[6-9]\d{9}$/.test(cleaned);
};

export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const checkPasswordStrength = (password: string): {
  strength: 'weak' | 'medium' | 'strong';
  message: string;
} => {
  if (password.length < 6) {
    return { strength: 'weak', message: 'Password must be at least 6 characters' };
  }

  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) {
    return { strength: 'weak', message: 'Weak password' };
  } else if (score <= 2) {
    return { strength: 'medium', message: 'Medium strength password' };
  } else {
    return { strength: 'strong', message: 'Strong password' };
  }
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
