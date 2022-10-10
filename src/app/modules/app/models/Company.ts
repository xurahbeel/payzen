import { ICompany } from "./interfaces"

export class Company implements ICompany {
    id!: number
    title!: string

    constructor(values: Object = {}) {
        Object.assign(this, values)
    }
    
    getId(): number {
        return this.id
    }
    getCompanyName(): string {
        return this.title
    }
}