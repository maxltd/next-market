export interface IReferralLinkResponse {
  success: boolean;
  data: {
    id: string;
    token: string;
    url: string;
  };
}
