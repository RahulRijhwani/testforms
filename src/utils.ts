import { validationMessages } from './constants';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const formatDate = (date: Date): string => {
  try {
    return new Date(date).toLocaleDateString();
  } catch {
    return '';
  }
};

export interface ValidationErrors {
  name: string;
  email: string;
  phone: string;
  dob: string;
  userType: string;
  gender: string;
  profilePhoto: string;
}

export interface FormData {
  profilePhoto: string | null;
  name: string;
  email: string;
  phone: string;
  dob: Date;
  userType: string;
  gender: string;
}

export const validateForm = (
  formData: FormData,
  maxDob: Date,
): { isValid: boolean; errors: ValidationErrors } => {
  const errors: ValidationErrors = {
    name: '',
    email: '',
    phone: '',
    dob: '',
    userType: '',
    gender: '',
    profilePhoto: '',
  };

  let isValid = true;

  if (!formData.name.trim()) {
    errors.name = validationMessages.name.required;
    isValid = false;
  } else if (formData.name.trim().length < 2) {
    errors.name = validationMessages.name.minLength;
    isValid = false;
  }

  if (!formData.email.trim()) {
    errors.email = validationMessages.email.required;
    isValid = false;
  } else if (!validateEmail(formData.email)) {
    errors.email = validationMessages.email.invalid;
    isValid = false;
  }

  if (!formData.phone.trim()) {
    errors.phone = validationMessages.phone.required;
    isValid = false;
  } else if (!validatePhone(formData.phone)) {
    errors.phone = validationMessages.phone.invalid;
    isValid = false;
  }

  if (formData.dob > maxDob) {
    errors.dob = validationMessages.dob.age;
    isValid = false;
  }

  if (!formData.userType) {
    errors.userType = validationMessages.userType.required;
    isValid = false;
  }

  if (!formData.gender) {
    errors.gender = validationMessages.gender.required;
    isValid = false;
  }

  if (!formData.profilePhoto) {
    errors.profilePhoto = validationMessages.profilePhoto.required;
    isValid = false;
  }

  return { isValid, errors };
};

export const clearError = (
  errors: ValidationErrors,
  field: keyof ValidationErrors,
): ValidationErrors => {
  return { ...errors, [field]: '' };
};

export const clearAllErrors = (): ValidationErrors => {
  return {
    name: '',
    email: '',
    phone: '',
    dob: '',
    userType: '',
    gender: '',
    profilePhoto: '',
  };
};
