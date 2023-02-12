export interface ICompanyRequest {
    // id: number;
    // userName: string;
    // mobile?: any;
    // email?: any;
    // fullName: string;
    // cnic?: any;
    // company: string;

    getId: () => number
    getUserName: () => string
    getMobile: () => string
    getEmail: () => string
    getFullName: () => string
    getCnic: () => string
    getCompany: () => string 
}