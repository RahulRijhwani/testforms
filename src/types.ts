export interface FormData {
  profilePhoto: string | null;
  name: string;
  email: string;
  phone: string;
  dob: Date;
  userType: string;
  gender: string;
}

export interface FormErrors {
  name: string;
  email: string;
  phone: string;
  dob: string;
  userType: string;
  gender: string;
  profilePhoto: string;
}

export interface UserTypeItem {
  label: string;
  value: string;
}

export interface ImagePickerResponse {
  assets?: Array<{
    uri?: string;
  }>;
}

export type MediaType = 'photo' | 'video' | 'mixed';

export type DatePickerEvent = {
  type: string;
  nativeEvent: {
    timestamp: number;
  };
};
