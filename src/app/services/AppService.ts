import { endPoints } from "./endpoints"
import instance from "./service"



export const addCompanyService = (payload: any): Promise<any> => {
    return instance.post(endPoints.ADD_SERVICE_URL, payload)
}