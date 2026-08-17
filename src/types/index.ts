export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
};

export type HealthResponse = {
  ok: boolean;
  service?: string;
  persistence?: string;
};
