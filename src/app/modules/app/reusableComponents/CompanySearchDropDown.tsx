import { ICompany } from "../models/interfaces";
import Select from "react-select";

interface iProps {
  companies: ICompany[];
  onChange: any;
  value: string | null;
}
const CompanySearchDropDown = ({ companies, onChange, value }: iProps) => {
  const getCompanyOptions = () => {
    const mappedCompanies = companies?.map((c: ICompany) => ({
      value: c.getId(),
      label: c.getCompanyName(),
    }));

    return [
      {
        value: "",
        label: "All Companies",
      },
      ...(mappedCompanies || []),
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
      id="company-search"
      value={
        value
          ? getCompanyOptions().find((company) =>
              value
                ? Number(company.value) === Number(value)
                : company.value === ""
            )
          : undefined
      }
    />
  );
};

export default CompanySearchDropDown;
