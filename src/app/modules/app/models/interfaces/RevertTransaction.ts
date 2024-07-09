export interface RevertedTransactionFilter {
  startDate: string;
  endDate: string;
  pageIndex: number;
  pageSize: number;
  consumerNumber: string;
}

export interface RevertedTransactionResponse {
  psidId: number;
  consumerNumber: string;
  responseCode: string;
  billStatus: string;
  transactionDate: string;
  transactionTime: string;
  transactionAmount: number;
}
