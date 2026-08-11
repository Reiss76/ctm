export type PrinterStatus = 'ready' | 'offline' | 'loading';

export interface PrintPayload {
  name: string;
  card_number: string;
  emboss: boolean;
}

export interface ApiStatusResponse {
  status: 'ready' | 'offline' | string;
}

export interface ApiPrintResponse {
  success: boolean;
  message?: string;
}

export type ToastType = 'success' | 'error';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}
