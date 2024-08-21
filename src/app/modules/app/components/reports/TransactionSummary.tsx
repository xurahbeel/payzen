import moment from "moment";
import { useEffect, useState, useMemo } from "react";
import { useUpdateHeaderContext } from "../../../../contexts/HeaderContext";
import { dt } from "../../../../helpers/AppHelpers";
import {
  getTransactionSummary,
  getTransactionSummaryAccountWise,
} from "../../../../services/PsidService";
import {
  ITransactionSummaryResponse,
  ITransactionSummaryFilter,
  ICompanyTransactionSummary,
  IServiceSettlementResponse,
} from "../../models/interfaces";
import { useAuth } from "../../../auth/core/Auth";
import { IServiceBifurcationResponse } from "../../models/interfaces/IServiceBifurcationResponse";
import FilterBox from "../../reusableComponents/FilterBox";

function TransactionSummary() {
  const { auth } = useAuth();

  const updateHeaderContext = useUpdateHeaderContext();
  const _newDate = useMemo(
    () => moment(new Date()).format(dt.dbDateFormat),
    []
  );

  const initialFilter = {
    startDate: _newDate,
    endDate: _newDate,
  };

  const [filter, setFilter] = useState<ITransactionSummaryFilter>({
    startDate: _newDate,
    endDate: _newDate,
  });

  const [transactionSummary, setTransactionSummary] =
    useState<ITransactionSummaryResponse[]>();
  const [companyTransactionSummary, setCompanyTransactionSummary] =
    useState<ICompanyTransactionSummary[]>();
  const [totalChallanAmount, setTotalChallanAmount] = useState<Number>(0);
  const [totalPitbCharges, setTotalPitbCharges] = useState<Number>(0);
  const [transactionBifurcation, setTransactionBifurcation] =
    useState<IServiceBifurcationResponse[]>();
  const [_, setServiceBifurcation] = useState<string>("");
  const [show, setShow] = useState(false);
  const [activeDetailServiceId, setActiveDetailServiceId] = useState<
    number | null
  >(null);

  useEffect(() => {
    updateHeaderContext({ pageTitle: "Transactions Summary" });
    getReportData();
  }, []);

  const getReportData = async (init: boolean = false) => {
    setCompanyTransactionSummary([]);
    setServiceBifurcation("");
    setShow(false);
    setTotalChallanAmount(0);
    const response = await getTransactionSummary(init ? initialFilter : filter);
    if (response.status === 200) {
      const { content } = response.data;
      const transactionSummaryObj: ITransactionSummaryResponse[] = content;
      let totalChallan = 0;
      let totalCharges = 0;
      setTransactionSummary(transactionSummaryObj);
      let companySummaryList: ICompanyTransactionSummary[] = [];
      if (transactionSummaryObj.length) {
        transactionSummaryObj.forEach(
          (obj: ITransactionSummaryResponse, index) => {
            const existedCompanySummary = companySummaryList.find(
              (ecs) => ecs.companyId == obj.companyId
            );
            if (existedCompanySummary != null) {
              existedCompanySummary.companyTotalChallanAmount =
                existedCompanySummary.companyTotalChallanAmount +
                Number(obj.challanAmount);
              existedCompanySummary.companyTotalPitbCharges =
                existedCompanySummary.companyTotalPitbCharges +
                Number(obj.pitbCharges);
              existedCompanySummary.serviceTransactionSummary.push({
                serviceName: obj.serviceName,
                settlementMode: obj.settlementMode,
                challanAmount: obj.challanAmount,
                pitbCharges: obj.pitbCharges,
                serviceId: obj.serviceId,
              });
            } else {
              companySummaryList.push({
                companyId: obj.companyId,
                companyName: obj.companyName,
                companyTotalChallanAmount: Number(obj.challanAmount),
                companyTotalPitbCharges: Number(obj.pitbCharges),
                serviceTransactionSummary: [
                  {
                    serviceName: obj.serviceName,
                    settlementMode: obj.settlementMode,
                    challanAmount: obj.challanAmount,
                    pitbCharges: obj.pitbCharges,
                    serviceId: obj.serviceId,
                  },
                ],
              });
            }
            totalChallan =
              totalChallan +
              (obj.challanAmount ? Number(obj.challanAmount) : 0);
            totalCharges =
              totalCharges + (obj.pitbCharges ? Number(obj.pitbCharges) : 0);
            setTotalChallanAmount(totalChallan);
            setTotalPitbCharges(totalCharges);
          }
        );
        setCompanyTransactionSummary(companySummaryList);
      }
    }
  };

  const handleShow = async (companyId: number) => {
    setTransactionBifurcation([]);
    // setServiceBifurcation(serviceName);
    const response = await getTransactionSummaryAccountWise({
      startDate: filter.startDate,
      endDate: filter.endDate,
      companyId: companyId,
    });
    if (response.status === 200) {
      const data = response.data.content;
      setTransactionBifurcation(data);
      // console.log(data);
      setShow(true);
      setActiveDetailServiceId(companyId);
    }
  };

  const _initFilters = () => {
    setFilter(initialFilter);
    getReportData(true);
  };

  const onChangeStartDate = (e: any) => {
    setFilter((filter: any) => ({ ...filter, startDate: e.target.value }));
  };

  const onChangeEndDate = (e: any) => {
    setFilter((filter: any) => ({ ...filter, endDate: e.target.value }));
  };

  const statusChangeHandler = (e: any) => {
    const transactionType = e.target.value;
    setFilter((filter: any) => ({ ...filter, transactionType }));
  };

  var rows =
    companyTransactionSummary &&
    companyTransactionSummary.length > 0 &&
    companyTransactionSummary.map(
      (row: ICompanyTransactionSummary, index: any) => {
        return (
          <>
            <tr
              key={index + 50}
              onClick={() => {
                if (activeDetailServiceId !== row.companyId)
                  handleShow(row.companyId);
                else if (activeDetailServiceId === row.companyId && !show)
                  handleShow(row.companyId);
                else setShow(false);
              }}
              style={{ cursor: "pointer" }}
            >
              <td>
                <b className="mr-4">{row.companyName}</b>
                {show && activeDetailServiceId === row.companyId ? (
                  <i className="fa fa-angle-up" aria-hidden="true"></i>
                ) : (
                  <i className="fa fa-angle-down" aria-hidden="true"></i>
                )}
              </td>
            </tr>
            {row.serviceTransactionSummary &&
              row.serviceTransactionSummary.length > 0 &&
              row.serviceTransactionSummary.map(
                (crow: IServiceSettlementResponse, cindex: any) => {
                  return (
                    <>
                      <tr key={cindex}>
                        <td></td>
                        <td>{crow.serviceName}</td>
                        <td>{Number(crow.challanAmount).toLocaleString()}</td>
                        <td>{Number(crow.pitbCharges).toLocaleString()}</td>
                      </tr>
                    </>
                  );
                }
              )}
            {show && activeDetailServiceId === row.companyId && (
              <tr>
                <td colSpan={4}>
                  <table>
                    <thead>
                      <tr>
                        <th>Account Name</th>
                        <th>Account Number</th>
                        <th>Settlement Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactionBifurcation?.length != undefined &&
                        transactionBifurcation.map(
                          (tbRow: IServiceBifurcationResponse, index: any) => (
                            <tr>
                              <td>{tbRow.accountTitle}</td>
                              <td>{tbRow.accountNumber}</td>
                              <td className="text-center">
                                {tbRow.challanAmount.toLocaleString()}
                              </td>
                            </tr>
                          )
                        )}
                      {transactionBifurcation?.length == 0 && (
                        <tr>
                          <td />
                          <div
                            style={{ textAlign: "center", marginTop: "20px" }}
                          >
                            No record found.
                          </div>
                          <td />
                        </tr>
                      )}
                    </tbody>
                  </table>
                  {/* <Button
                    className="btn-sm"
                    variant="secondary"
                    onClick={handleClose}
                    style={{
                      marginLeft: "90%",
                      marginTop: "-150px",
                      marginBottom: "0px",
                    }}
                  >
                    Close
                  </Button> */}
                </td>
              </tr>
            )}
            {row.serviceTransactionSummary &&
              row.serviceTransactionSummary.length > 1 && (
                <tr key={index}>
                  <td colSpan={2} className="text-right">
                    <b>Company Total</b>
                  </td>
                  <td>{row.companyTotalChallanAmount.toLocaleString()}</td>
                  <td>{row.companyTotalPitbCharges.toLocaleString()}</td>
                </tr>
              )}
          </>
        );
      }
    );

  return (
    <div className="dashboard-middle-content">
      <FilterBox _initFilters={_initFilters} getReportData={getReportData}>
        <div className="w-100">
          <input
            className="dashboard-top-filter-input"
            type="date"
            value={filter?.startDate || ""}
            onChange={onChangeStartDate}
          />
        </div>
        <div className="w-100">
          <input
            className="dashboard-top-filter-input"
            type="date"
            value={filter?.endDate || ""}
            onChange={onChangeEndDate}
          />
        </div>
      </FilterBox>
      {companyTransactionSummary?.length != undefined && (
        <div className="card">
          <div>
            <table>
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Service Name</th>
                  <th>Company Charges</th>
                  <th>PITB Charges</th>
                </tr>
              </thead>
              <tbody>
                {rows}
                {totalChallanAmount != 0 && (
                  <tr
                    key={
                      companyTransactionSummary &&
                      companyTransactionSummary?.length + 1
                    }
                  >
                    <td colSpan={2} className="text-right">
                      <b>Grand Total</b>
                    </td>
                    <td>{totalChallanAmount.toLocaleString()}</td>
                    <td>{totalPitbCharges.toLocaleString()}</td>
                  </tr>
                )}
                {companyTransactionSummary?.length == 0 && (
                  <tr>
                    <td colSpan={5} className="text-center">
                      No Record Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionSummary;
