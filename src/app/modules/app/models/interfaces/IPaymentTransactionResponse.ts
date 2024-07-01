export interface IPaymentTransactionResponse {
  accountNumber: string;
  accountTitle: string;
  bank: string;
  companyTotalAmount: string;
  iban: string;
  link1TotalAmount: string;
  pitbTotalAmount: string;
  shouldShowBankInfo: false;
  paymentTransactionResponseList: Array<[]>;
}

export interface IPsidStatusDetails {
  isConfirmed: boolean;
  isIntimated: boolean;
}
