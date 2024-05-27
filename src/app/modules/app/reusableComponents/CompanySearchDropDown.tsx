import { ICompany } from "../models/interfaces";
import Select from "react-select";

interface iProps {
  companies: ICompany[];
  onChange: any;
}
const CompanySearchDropDown = ({ companies, onChange }: iProps) => {
  const getCompanyOptions = () => {
    const mappedCompanies = companies.map((c: ICompany) => ({
      value: c.getId(),
      label: c.getCompanyName(),
    }));

    return [
      {
        value: "",
        label: "All Companies",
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

export default CompanySearchDropDown;
