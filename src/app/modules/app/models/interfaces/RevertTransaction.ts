export interface RevertedTransactionFilter {
  startDate: string;
  endDate: string;
  pageIndex: number;
  pageSize: number;
  consumerNumber: string;
}

export interface RevertedTransactionResponse {
  consumerNumber: string;
  bank: string;
  transactionAmount: number;
  transactionAuthId: string;
  transactionDate: string;
  transactionTime: string;
  revertedDate: string;
  revertedBy: string;
}
