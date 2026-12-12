// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export class ServiceExchangeError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, message: string, status = 422) {
    super(message);
    this.name = "ServiceExchangeError";
    this.code = code;
    this.status = status;
  }
}
