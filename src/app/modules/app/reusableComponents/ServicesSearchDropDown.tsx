import { ICompanyService } from "../models/interfaces";
import Select from "react-select";

interface iProps {
  companyServices: ICompanyService[];
  onChange: any;
}
const ServicesSearchDropDown = ({ companyServices, onChange }: iProps) => {
  const getCompanyOptions = () => {
    const mappedCompanies = companyServices.map((c: ICompanyService) => ({
      value: c.getId(),
      label: c.getServiceName(),
    }));

    return [
      {
        value: "",
        label: "All Services",
      },
      ...mappedCompanies,
    ];
  };

  return (
    <Select
      options={getCompanyOptions()}
      onChange={(selectedOption: any) => {
        const companyServiceId = selectedOption ? selectedOption?.value : "0";
        onChange({ target: { value: companyServiceId } });
      }}
      placeholder="Select Company"
      isSearchable={true}
    />
  );
};

export default ServicesSearchDropDown;
