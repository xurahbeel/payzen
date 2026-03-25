import { endPoints } from './endpoints';
import instance from "./service";

export const getPsidStatusDetail = (consumerNumber: string): Promise<any> => {
  return instance.post(endPoints.PSID_STATUS_DETAILS_URL, { consumerNumber });
};
