import moment from 'moment'
import React, { useEffect, useState, useMemo } from 'react'
import { useUpdateHeaderContext } from '../../../../contexts/HeaderContext'
import { dt } from '../../../../helpers/AppHelpers'
import { getTransactionSummary } from '../../../../services/PsidService'
import { ICompany, ITransactionSummaryResponse, ITransactionSummaryFilter, ICompanyTransactionSummary, IServiceSettlementResponse } from '../../models/interfaces'
import { useAuth } from '../../../auth/core/Auth'


function TransactionSummary() {
    const { auth } = useAuth()
    
    const updateHeaderContext = useUpdateHeaderContext()
    const _newDate = useMemo(() => moment(new Date()).format(dt.dbDateFormat), []);
    
    const [filter, setFilter] = useState<ITransactionSummaryFilter>({
        startDate: _newDate,
        endDate: _newDate
    })
    const [transactionSummary, setTransactionSummary] = useState<ITransactionSummaryResponse[]>()
    const [companyTransactionSummary, setCompanyTransactionSummary] = useState<ICompanyTransactionSummary[]>()
    const [totalChallanAmount, setTotalChallanAmount] = useState<Number>(0)
    const [totalPitbCharges, setTotalPitbCharges] = useState<Number>(0)
    useEffect(() => {
        updateHeaderContext({pageTitle: 'Transactions Summary'})
        getReportData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    

    // const isDepartmentAdmin = (): boolean => {
    //     return auth?.role?.roleType == 'ROLE_DEPARTMENT_ADMIN';
    // }


    const getReportData = async () => {
        setCompanyTransactionSummary([])
        setTotalChallanAmount(0)
        const response = await getTransactionSummary(filter)
        if (response.status === 200) {
            const { content } = response.data
            const transactionSummaryObj: ITransactionSummaryResponse[] = content;
            let totalChallan = 0;
            let totalCharges = 0;         
            setTransactionSummary(transactionSummaryObj)
            let companySummaryList: ICompanyTransactionSummary[] = [];
            if (transactionSummaryObj.length) {
                transactionSummaryObj.forEach((obj: ITransactionSummaryResponse, index) => {
                    const existedCompanySummary = companySummaryList.find(ecs => ecs.companyId == obj.companyId);
                    if (existedCompanySummary != null) {
                        existedCompanySummary.companyTotalChallanAmount = existedCompanySummary.companyTotalChallanAmount + Number(obj.challanAmount)
                        existedCompanySummary.companyTotalPitbCharges = existedCompanySummary.companyTotalPitbCharges + Number(obj.pitbCharges)
                        existedCompanySummary.serviceTransactionSummary.push({
                            serviceName: obj.serviceName,
                            settlementMode: obj.settlementMode,
                            challanAmount: obj.challanAmount,
                            pitbCharges: obj.pitbCharges
                        })
                    } else {
                        companySummaryList.push({
                            companyId: obj.companyId,
                            companyName: obj.companyName,
                            companyTotalChallanAmount: Number(obj.challanAmount),
                            companyTotalPitbCharges: Number(obj.pitbCharges),
                            serviceTransactionSummary: [{
                                serviceName: obj.serviceName,
                                settlementMode: obj.settlementMode,
                                challanAmount: obj.challanAmount,
                                pitbCharges: obj.pitbCharges
                            }]
                        });
                    }
                    totalChallan = totalChallan + (obj.challanAmount ? Number(obj.challanAmount) : 0)
                    totalCharges = totalCharges + (obj.pitbCharges ? Number(obj.pitbCharges) : 0)
                    setTotalChallanAmount(totalChallan)
                    setTotalPitbCharges(totalCharges)
                })
                setCompanyTransactionSummary(companySummaryList);
            }
        }
    }

    // OnChange Handler

    const onChangeStartDate = (e: any) => {
        setFilter((filter: any) => ({ ...filter, startDate: e.target.value }))
    }

    const onChangeEndDate = (e: any) => {
        setFilter((filter: any) => ({ ...filter, endDate: e.target.value }))
    }

    


    var rows = companyTransactionSummary && companyTransactionSummary.length > 0 && companyTransactionSummary.map((row: ICompanyTransactionSummary, index: any) => {
        return (<>
                    <tr key={index}>
                    {/* <td></td> */}
                    <td colSpan={4}><b>{row.companyName}</b></td>
                    </tr>
                    { row.serviceTransactionSummary && row.serviceTransactionSummary.length > 0 && row.serviceTransactionSummary.map((crow: IServiceSettlementResponse, cindex: any) => { 
                        return (
                        <tr key={cindex}>
                            {/* <td>{cindex + 1}</td> */}
                            <td></td>
                            <td>{crow.serviceName}</td>
                            <td>{Number(crow.challanAmount).toLocaleString()}</td>
                            <td>{Number(crow.pitbCharges).toLocaleString()}</td>
                        </tr>
                        )})
                    }
                    { row.serviceTransactionSummary && row.serviceTransactionSummary.length > 1 && (
                        <tr key={index}>
                            {/* <td></td> */}
                            <td colSpan={2} className='text-right'><b>Company Total</b></td>
                            <td>{row.companyTotalChallanAmount.toLocaleString()}</td>
                            <td>{row.companyTotalPitbCharges.toLocaleString()}</td>
                        </tr>
                    ) }
                </>
                )
      })
    

    

    return (
        <div className="dashboard-middle-content">
            <div className="card mb-5 p-3">
                <h6>Filters</h6>
                <div className="row">
                    <div className="col-md-3">
                        <label className="filter-label">From Date</label>
                        <input className="dashboard-top-filter-input mb-2" type="date" value={filter?.startDate || ''} onChange={onChangeStartDate} />
                    </div>
                    <div className="col-md-3">
                        <label className="filter-label">To Date</label>
                        <input className="dashboard-top-filter-input mb-2" type="date" value={filter?.endDate || ''} onChange={onChangeEndDate} />
                    </div>
                    
                    
                    <div className="col-md-3">
                        <button className="mt-8 dashboard-filter-buttonblue" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000" onClick={getReportData}>Filter</button>
                    
                    </div>

                </div>
            </div>
            { companyTransactionSummary?.length != undefined && (
                <div className="card p-3">
                    <div className='mt-5' data-aos="fade-up" data-aos-easing="ease-out-cubic" data-aos-duration="1000" style={{ margin: '20px' }}>
                    <table>
                        <thead>
                        <tr>
                            {/* <th>Sr. No</th> */}
                            <th>Company Name</th>
                            <th>Service Name</th>
                            <th>Company Charges</th>
                            <th>PITB Charges</th>
                        </tr>
                        </thead>
                        <tbody>
                        {rows}
                        { totalChallanAmount != 0 && (
                            <tr key={companyTransactionSummary && companyTransactionSummary?.length + 1}>
                                {/* <td></td> */}
                                <td colSpan={2} className='text-right'><b>Grand Total</b></td>
                                <td>{totalChallanAmount.toLocaleString()}</td>
                                <td>{totalPitbCharges.toLocaleString()}</td>
                            </tr>
                        ) }
                        { companyTransactionSummary?.length == 0 && (
                            <tr>
                                <td colSpan={4} className='text-center'>No Record Found</td>
                            </tr>
                        ) }
                        </tbody>
                    </table>
                    </div>
                </div>
            )}
      </div>
    )
}

export default TransactionSummary




