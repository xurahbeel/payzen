import { endPoints } from './endpoints';
import instance from "./service";
import { CompanySettlement } from '../modules/app/models/interfaces/CompanySettlement';

export const getCompanyTransactionsSummary = (
  payload: CompanySettlement
): Promise<any> => {
  return instance.post(endPoints.COMPANY_TRANSACTIONS_SUMMARY_URL, payload);
};
