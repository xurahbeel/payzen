import { ICompanyService } from "./ICompanyService"

export interface ICompany {
    getId: () => number
    getCompanyName: () => string
    getServices:() => ICompanyService[]
}