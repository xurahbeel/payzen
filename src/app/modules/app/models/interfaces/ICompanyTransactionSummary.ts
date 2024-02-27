import { IServiceSettlementResponse } from "./IServiceSettlementResponse"

export interface ICompanyTransactionSummary {
    companyId: number
    companyName: string
    companyTotalChallanAmount: number
    companyTotalPitbCharges: number
    serviceTransactionSummary: IServiceSettlementResponse[]
}