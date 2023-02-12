import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL

export const ADD_SERVICE_URL = `${API_URL}/addCompanyService`

export const addCompanyService = (payload: any): Promise<any> => {
    return axios.post(ADD_SERVICE_URL, payload)
}