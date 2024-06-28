export interface ILinkConfirmation {
  consumerNumber: string;
  billType: string;
}

export interface LinkConformationResponse {
  Response_Code: string;
  Consumer_No: string;
  Consumer_Detail: string;
  Initiator_Bank: string;
  Date_Paid: string;
  Amount_Paid: string;
  Tran_Auth_Id: string;
  Reserved: string;
}
