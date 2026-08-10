export type HelloInput = {
  name: string;
  value: number;
};

export type HelloResult = {
  greeting: string;
  doubled: number;
};

export type HealthResponse = {
  ok: boolean;
  service?: string;
  persistence?: string;
};
