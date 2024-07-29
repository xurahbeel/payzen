export interface IServiceSettlementResponse {
    serviceName: string
    settlementMode: string
    challanAmount: string
    pitbCharges: string
    serviceId: number
    transactionDate?: string;
}