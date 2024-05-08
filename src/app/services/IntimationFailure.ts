import axios from "axios";
import { IntimationFilter } from "../modules/app/models/interfaces/IntimationFailureReport";

const API_URL = process.env.REACT_APP_API_URL;

const INTIMATION_FAILURE_REPORT_URL = `${API_URL}/reporting/intimationFailureReport`;
const INTIMATION_TRIES_DETAIL_URL = `${API_URL}/reporting/intimationTriesDetail`;
const RESET_INTIMATIONS_URL = `${API_URL}/reporting/resetIntimations`;

export const getIntimationFailureReport = (
  payload: IntimationFilter
): Promise<any> => {
  return axios.post(INTIMATION_FAILURE_REPORT_URL, payload);
};

export const getIntimationTriesDetail = (id: number): Promise<any> => {
  return axios.post(INTIMATION_TRIES_DETAIL_URL, { id });
};

export const resetIntimations = (psids: number[]): Promise<any> => {
  return axios.post(RESET_INTIMATIONS_URL, { psids });
};
