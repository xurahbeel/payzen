export interface ICompanyService {
    // id: number
    // title: string
    // bankAccountNumber: string 
    // companyName: string
    // isAllowedPayment: boolean
    // serviceCode: string
    getId: () => number
    getServiceName: () => string
    getCompanyName: () => string
    getBankAccountNumber: () => string
    isPaymentAllowed: () => string
    getServiceCode: () => string
}