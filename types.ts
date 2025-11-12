
export interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  reason: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  reason?: string;
}
