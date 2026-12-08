export interface BaseModel<T = any> {
  code: string;
  message: string;
  response: T;
  status: boolean;
}