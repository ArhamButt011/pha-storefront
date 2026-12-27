export interface SubmitInquiryPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
