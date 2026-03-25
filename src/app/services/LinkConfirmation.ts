import { ILinkConfirmation } from '../modules/app/models/interfaces/ILinkConfirmation';
import { endPoints } from './endpoints';
import instance from "./service";

export const getLinkConfirmationDetails = (
  payload: ILinkConfirmation
): Promise<any> => {
  return instance.post(endPoints.LINK_CONFIRMATION_URL, payload);
};