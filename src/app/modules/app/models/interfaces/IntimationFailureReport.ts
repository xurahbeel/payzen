export interface IntimationFilter {
  startDate: string;
  endDate: string;
  companyServiceId: string;
  pageIndex: number;
  pageSize: number;
  consumerNumber: string;
}

export interface IntimationFailureResponse {
  id: number;
  consumerNumber: string;
  challanNumber: string;
  transactionAmount: string;
  transactionDate: string;
  transactionTime: string;
  companyService: string;
  bank: string;
}

export interface IntimationTriesDetailResponse {
  intimationTime: string;
  request: string;
  requestURL: string;
  response: string;
}
