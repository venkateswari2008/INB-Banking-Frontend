// Auth Models
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  pan: string;
  aadhar: string;
  dateOfBirth: Date;
  gender: string;
  nationality: string;
  occupationType: string;
  incomeCategory: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

export interface User {
  userId: number;
  username: string;
  email: string;
  fullName: string;
  userRole: string;
  registrationStatus: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}
