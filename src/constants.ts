export const colors = {
  primary: '#007bff',
  primaryLight: '#e3f2fd',
  danger: '#e74c3c',
  light: '#f8f9fa',
  dark: '#333',
  muted: '#666',
  border: '#ddd',
  borderLight: '#f0f0f0',
  white: '#fff',
};

export const userTypes = [
  { label: 'Student', value: 'Student' },
  { label: 'Professional', value: 'Professional' },
  { label: 'Business Owner', value: 'Business Owner' },
  { label: 'Other', value: 'Other' },
];

export const genderOptions = ['Male', 'Female', 'Other'];

export const validationMessages = {
  name: {
    required: 'Name is required',
    minLength: 'Name must be at least 2 characters',
  },
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
  },
  phone: {
    required: 'Phone number is required',
    invalid: 'Please enter a valid phone number',
  },
  dob: {
    required: 'Date of birth is required',
    age: 'You must be at least 13 years old',
  },
  userType: {
    required: 'Please select a user type',
  },
  gender: {
    required: 'Please select your gender',
  },
  profilePhoto: {
    required: 'Profile photo is required',
  },
};

export const imagePickerOptions = {
  mediaType: 'photo' as const,
  quality: 0.8 as const,
  includeBase64: false,
};

export const getMaxDateOfBirth = () => {
  const today = new Date();
  return new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
};

export const FONT_SIZE_BASE = 850;
