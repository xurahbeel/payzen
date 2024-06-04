import moment from "moment";
import React, { useEffect, useState, useMemo } from "react";
import { useUpdateHeaderContext } from "../../../../contexts/HeaderContext";
import { dt } from "../../../../helpers/AppHelpers";
import {
  getCompanies,
  getCompanyServices,
  getPaymentTransactions,
} from "../../../../services/PsidService";
import {
  ICompany,
  ICompanyService,
  IPaymentTransactionResponse,
  IPsidFilter,
} from "../../models/interfaces";
import AppTable from "../table";
import Pagination from "../table/pagination";
import { useAuth } from "../../../auth/core/Auth";
import CompanySearchDropDown from "../../reusableComponents/CompanySearchDropDown";
import ServicesSearchDropDown from "../../reusableComponents/ServicesSearchDropDown";

function PaymentTransaction() {
  const { auth } = useAuth();
  let COLUMNS = [
    {
      Header: "S.No.",
      accessor: "srno",
    },
    {
      Header: "PSID",
      accessor: "consumerNumber",
    },
    {
      Header: "CNIC",
      accessor: "cnic",
    },
    {
      Header: "Consumer Name",
      accessor: "consumerName",
    },
    {
      Header: "Challan #",
      accessor: "challanNumber",
    },
    {
      Header: "Service",
      accessor: "serviceName",
    },
    {
      Header: "Bank",
      accessor: "bank",
    },
    {
      Header: "Transaction Amount",
      accessor: "transactionAmount",
    },
    {
      Header: "Transaction ID",
      accessor: "transactionAuthId",
    },
    {
      Header: "Transaction Date",
      accessor: "transactionDate",
    },
    {
      Header: "Transaction Time",
      accessor: "transactionTime",
    },
    {
      Header: "Challan Amount",
      accessor: "rudaAmount",
    },
  ];
  if (
    ["ROLE_PITB_ADMIN", "ROLE_ADMIN", "PITB_FINANCE"].includes(
      auth?.role?.roleType
    )
  ) {
    COLUMNS.push({
      Header: "PITB charges",
      accessor: "pitbAmount",
    });
    COLUMNS.push({
      Header: "1-link charges",
      accessor: "link1Amount",
    });
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  let columns: any = useMemo(() => COLUMNS, []);

  // const data = useMemo(() => MOCK_DATA, [])
  const updateHeaderContext = useUpdateHeaderContext();
  const _newDate = useMemo(
    () => moment(new Date()).format(dt.dbDateFormat),
    []
  );
  // const [columns, setColumns] = useState(COLUMNS);
  const [pageData, setPageData] = useState<any>({
    rowData: [],
    isLoading: false,
    totalPages: 10,
    totalRows: 0,
  });
  const [totalAmount, setTotalAmount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [companies, setCompanies] = useState<ICompany[]>([]);
  const [companyServices, setCompanyServices] = useState<ICompanyService[]>([]);
  const [filter, setFilter] = useState<IPsidFilter>({
    startDate: _newDate,
    endDate: _newDate,
    companyId: "0",
    serviceId: "0",
    pageIndex: currentPage - 1,
    pageSize: pageSize,
    search: "",
    paymentStatus: "PAID",
  });
  const [paymentTransaction, setPaymentTransaction] =
    useState<IPaymentTransactionResponse>();
  useEffect(() => {
    updateHeaderContext({ pageTitle: "Payment Transactions" });
    getCompanyList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getReportData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageSize]);

  // useEffect(()=> {
  //     console.log(auth?.role?.roleType);
  // }, [paymentTransaction])

  const showCompanyDropdown = (): boolean => {
    return ["ROLE_PITB_ADMIN", "ROLE_ADMIN", "PITB_FINANCE"].includes(
      auth?.role?.roleType
    );
  };

  const isDepartmentAdmin = (): boolean => {
    return auth?.role?.roleType == "ROLE_DEPARTMENT_ADMIN";
  };

  const getCompanyList = async () => {
    if (auth?.role.roleType == "ROLE_DEPARTMENT_ADMIN") {
      getCompanyServiceList(auth?.companyId);
    } else {
      const response = await getCompanies();
      setCompanies(response);
    }
  };

  const getCompanyServiceList = async (companyId: number) => {
    const response = await getCompanyServices(companyId);
    setCompanyServices(response);
  };

  const getReportData = async () => {
    const response = await getPaymentTransactions(filter);
    if (response.status === 200) {
      const { content, totalAmount, totalRecord } = response.data;
      setTotalAmount(totalAmount);
      const paymentTransactionObj: IPaymentTransactionResponse = content[0];
      setPaymentTransaction(paymentTransactionObj);
      let rowData = paymentTransactionObj
        ? paymentTransactionObj?.paymentTransactionResponseList
        : [];
      rowData = rowData.map((rd: any, i) => {
        rd.srno = (currentPage - 1) * pageSize + i + 1;
        rd.transactionAmount = Number(rd.transactionAmount).toLocaleString();
        if (rd.rudaAmount) {
          rd.rudaAmount = Number(rd.rudaAmount).toLocaleString();
        }
        if (rd.pitbAmount) {
          rd.pitbAmount = Number(rd.pitbAmount).toLocaleString();
        }
        if (rd.link1Amount) {
          rd.link1Amount = Number(rd.link1Amount).toLocaleString();
        }
        return rd;
      });
      if (Number(totalRecord) <= filter.pageSize) {
        setCurrentPage(1);
      }
      setPageData((prevState: any) => ({
        ...prevState,
        isLoading: false,
        rowData: rowData,
        totalPages: 10,
        totalRows: Number(totalRecord),
      }));
    }
  };

  // OnChange Handler

  const onChangeStartDate = (e: any) => {
    setCurrentPage(1);
    setFilter((filter: any) => ({
      ...filter,
      startDate: e.target.value,
      pageIndex: 0,
    }));
  };

  const onChangeEndDate = (e: any) => {
    setCurrentPage(1);
    setFilter((filter: any) => ({
      ...filter,
      endDate: e.target.value,
      pageIndex: 0,
    }));
  };

  const companyChangeHandler = (e: any) => {
    let companyId = "0";
    if (e.target.value) {
      // const company = companies.find(c => c.getId() === e.target.value)
      // setCompany(company);
      companyId = e.target.value;
      getCompanyServiceList(e.target.value);
    } else {
      setCompanyServices([]);
    }
    setCurrentPage(1);
    setFilter((filter: any) => ({
      ...filter,
      companyId,
      serviceId: "0",
      pageIndex: 0,
    }));
  };

  function onSearchChange(e: any) {
    const value = e.target.value;
    if (value.length < 2) {
      setFilter((filter: any) => ({
        ...filter,
        search: value,
        pageIndex: 0,
        companyId: "0",
        serviceId: "0",
      }));
    } else if (value.length > 2 && value.length < 15) {
      const serviceCode =
        value.length < 14
          ? value[1] + value[2]
          : value[1] + value[2] + value[3];
      let companyId_ = "0";
      let serviceId_ = "0";
      let count = 0;
      companies?.forEach((company) => {
        company?.getServices().forEach((service: ICompanyService) => {
          if (service?.getServiceCode() === serviceCode) {
            serviceId_ = String(service.getId());
            companyId_ = String(company.getId());
            count += 1;
            return;
          }
        });
      });
      console.log("company Id_ ", companyId_);
      console.log("value : ", value);
      if (
        companies?.some((company) => company.getId() === Number(companyId_))
      ) {
        getCompanyServiceList(Number(companyId_));
        if (companyId_ !== "0" && serviceId_ !== "0") {
          setFilter((filter: any) => ({
            ...filter,
            search: value,
            pageIndex: 0,
            companyId: companyId_,
          }));
          if (count === 1) {
            setFilter((filter: any) => ({
              ...filter,
              search: value,
              pageIndex: 0,
              serviceId: serviceId_,
            }));
          }
        }
      } else {
        setFilter((filter: any) => ({
          ...filter,
          search: value,
          pageIndex: 0,
        }));
      }
    } else {
      setFilter((filter: any) => ({
        ...filter,
        search: value,
        pageIndex: 0,
      }));
    }
  }

  const serviceChangeHandler = (e: any) => {
    let serviceId = "0";
    if (e.target.value) {
      // const service = companyServices.find(s => s.getId() === e.target.value);
      serviceId = e.target.value;
      // setService(service)
    }
    setCurrentPage(1);
    setFilter((filter: any) => ({ ...filter, serviceId, pageIndex: 0 }));
  };

  const setPageIndex = (page: number) => {
    setCurrentPage(page);
    setFilter((filter: any) => ({ ...filter, pageIndex: page - 1 }));
  };

  const onLoadPageItems = (pageItem: number) => {
    setCurrentPage(1);
    setPageSize(pageItem);
    setFilter((filter: any) => ({
      ...filter,
      pageSize: pageItem,
      pageIndex: 0,
    }));
  };

  function exportExcel(): void {
    if (pageData.totalRows > 0) {
      const payload = {
        startDate: filter.startDate,
        endDate: filter.endDate,
        companyId: filter.companyId,
        serviceId: filter.serviceId,
        search: -1,
        totalItems: pageData.totalRows,
      };

      const userName: any = auth?.username;
      // console.log("Token", userName);
      window.location.assign(
        process.env.REACT_APP_API_URL +
          "/reporting/download/paymentTransactions/" +
          payload.startDate +
          "/" +
          payload.endDate +
          "/" +
          payload.serviceId +
          "/" +
          payload.companyId +
          "/" +
          payload.search +
          "/" +
          payload.totalItems +
          "/" +
          btoa(userName)
      );
    }
  }

  return (
    <div className="dashboard-middle-content">
      <div className="card mb-5 p-3">
        <h6>Filters</h6>
        <div className="row">
          <div className="col-md-3">
            <label className="filter-label">Search</label>
            <input
              className="form-control"
              type="text"
              value={filter?.search || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (
                  value === "" ||
                  (/^\d+$/.test(value) && value.length <= 14)
                ) {
                  onSearchChange(e);
                }
              }}
              placeholder="Consumer Number"
              maxLength={14}
            />
          </div>

          {showCompanyDropdown() && (
            <div className="col-md-3">
              <label className="filter-label">Company</label>
              {/* <select className="form-control" onChange={companyChangeHandler}>
                <option value="">All Companies</option>
                {companies.map((c: ICompany) => (
                  <option key={c.getId()} value={c.getId()}>
                    {c.getCompanyName()}
                  </option>
                ))}
              </select> */}
              <CompanySearchDropDown
                companies={companies}
                onChange={companyChangeHandler}
                value={filter.companyId}
              />
            </div>
          )}

          {!showCompanyDropdown() && <div className="col-md-3"></div>}

          <div className="col-md-3">
            <label className="filter-label">Services</label>
            {/* <select className="form-control" onChange={serviceChangeHandler}>
              <option value="">All Services</option>
              {companyServices.map((cs: ICompanyService) => (
                <option key={cs.getId()} value={cs.getId()}>
                  {cs.getServiceName()}
                </option>
              ))}
            </select> */}
            <ServicesSearchDropDown
              companyServices={companyServices}
              onChange={serviceChangeHandler}
              value={filter.serviceId}
            />
          </div>
          <div className="col-md-3"></div>
          <div className="col-md-3">
            <label className="filter-label">Start date</label>
            <input
              className="dashboard-top-filter-input mb-2"
              type="date"
              value={filter?.startDate || ""}
              onChange={onChangeStartDate}
            />
          </div>
          <div className="col-md-3">
            <label className="filter-label">End date</label>
            <input
              className="dashboard-top-filter-input mb-2"
              type="date"
              value={filter?.endDate || ""}
              onChange={onChangeEndDate}
            />
          </div>
          <div className="col-md-3">
            <button
              className="mt-8 dashboard-filter-buttonblue"
              data-aos="flip-left"
              data-aos-easing="ease-out-cubic"
              data-aos-duration="2000"
              onClick={getReportData}
            >
              Filter
            </button>
          </div>
          <div className="col-md-3">
            <button
              className="mt-8 dashboard-filter-buttongrey"
              data-aos="flip-left"
              data-aos-easing="ease-out-cubic"
              data-aos-duration="2000"
              onClick={exportExcel}
            >
              Download Excel
            </button>
          </div>
        </div>
      </div>
      {pageData?.rowData && (
        <div className="card p-3">
          <AppTable
            columns={columns}
            data={pageData.rowData}
            isLoading={pageData.isLoading}
          />
          <Pagination
            totalRows={pageData.totalRows}
            pageChangeHandler={setPageIndex}
            rowsPerPage={filter.pageSize}
            currentPage={currentPage}
            pageItemChangeHandler={onLoadPageItems}
          />
          <div className="row no___margin">
            <div className="col-md-6">
              {(auth?.role.roleType === "ROLE_ADMIN" ||
                auth?.role.roleType === "ROLE_PITB_ADMIN") && (
                <div>
                  <span>
                    <b>Overall Charges : </b>
                    {Number(totalAmount).toLocaleString()} PKR
                  </span>
                </div>
              )}
              <div>
                <span>
                  <b>Company Charges : </b>
                  {Number(
                    paymentTransaction?.companyTotalAmount
                  ).toLocaleString()}{" "}
                  PKR
                </span>
              </div>
              {!isDepartmentAdmin() && (
                <div>
                  <div>
                    <span>
                      <b>PITB Total Charges :</b>{" "}
                      {Number(
                        paymentTransaction?.pitbTotalAmount
                      ).toLocaleString()}{" "}
                      PKR
                    </span>
                  </div>
                  <div>
                    <span>
                      <b>1-Link Total Charges :</b>{" "}
                      {Number(
                        paymentTransaction?.link1TotalAmount
                      ).toLocaleString()}{" "}
                      PKR{" "}
                    </span>
                  </div>
                </div>
              )}
            </div>
            {paymentTransaction?.shouldShowBankInfo && (
              <div className="col-md-6">
                <div>
                  <span>
                    <b>Account Title : </b>
                    {paymentTransaction?.accountTitle}
                  </span>
                </div>
                <div>
                  <span>
                    <b>Account Number :</b> {paymentTransaction?.accountNumber}
                  </span>
                </div>
                <div>
                  <span>
                    <b>IBAN :</b> {paymentTransaction?.iban}
                  </span>
                </div>
                <div>
                  <span>
                    <b>Bank Name :</b> {paymentTransaction?.bank}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentTransaction;
