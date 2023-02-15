import moment from 'moment'
import React, { useEffect, useState, useMemo } from 'react'
import { useUpdateHeaderContext } from '../../../../contexts/HeaderContext'
import { dt } from '../../../../helpers/AppHelpers'
import { getCompanies, getCompanyServices, getPaymentTransactions } from '../../../../services/PsidService'
// import { useTable } from 'react-table'
// import { COLUMNS } from '../../../../utils/table/Column'
// import MOCK_DATA from '../../../../utils/table/MockData.json'
import { ICompany, ICompanyService, IPaymentTransactionResponse, IPsidFilter } from '../../models/interfaces'
// import '../../../../utils/table/table.css'
import AppTable from '../table'
import Pagination from '../table/pagination'

function PaymentTransaction() {
    const COLUMNS = [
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
          Header: "PITB charges",
          accessor: "pitbAmount",
        },
        {
          Header: "RUDA charges",
          accessor: "rudaAmount",
        },
        {
          Header: "1-link charges",
          accessor: "link1Amount",
        },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const columns: any = useMemo(() => COLUMNS, [])
    // const data = useMemo(() => MOCK_DATA, [])
    const updateHeaderContext = useUpdateHeaderContext()
    const _newDate = useMemo(() => moment(new Date()).format(dt.dbDateFormat), []);
    const [pageData, setPageData] = useState<any>({
        rowData: [],
        isLoading: false,
        totalPages: 10,
        totalRows: 0,
    })
    const [currentPage, setCurrentPage] = useState(1)
    const [companies, setCompanies] = useState<ICompany[]>([])
    const [companyServices, setCompanyServices] = useState<ICompanyService[]>([])
    const [filter, setFilter] = useState<IPsidFilter>({
        startDate: _newDate,
        endDate: _newDate,
        companyId: '0',
        serviceId: '0',
        pageIndex: currentPage-1,
        pageSize: 10,
        search: '',
        paymentStatus: 'PAID'
    })
    const [paymentTransaction, setPaymentTransaction] = useState<IPaymentTransactionResponse>()
    // const [startDate, setStartDate] = useState('')
    // const [endDate, setEndDate] = useState('')
    // const [company, setCompany] = useState<ICompany>()
    // const [service, setService] = useState<ICompanyService>()
    useEffect(() => {
        // console.log(paymentTransaction);
        updateHeaderContext({pageTitle: 'Payment Transactions'})
        getCompanyList()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(()=> {
        // console.log('useEffect :', filter)
        getReportData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage])

    // const _initFilter = () => {
    //     const _newDate = moment(new Date()).format(dt.dbDateFormat);
    //     setFilter({
    //         startDate: _newDate,
    //         endDate: _newDate,
    //         companyId: '0',
    //         serviceId: '0',
    //         pageIndex: currentPage-1,
    //         pageSize: 10,
    //         search: ''
    //     })
    // }

    

    const getCompanyList = async () => {
        const response = await getCompanies();
        setCompanies(response)
    }

    const getCompanyServiceList = async (companyId: number) => {
        const response = await getCompanyServices(companyId);
        setCompanyServices(response)
    }

    const getReportData = async () => {
        const response = await getPaymentTransactions(filter)
        if (response.status === 200) {
            const { content, totalAmount, totalRecord } = response.data
            const paymentTransactionObj: IPaymentTransactionResponse = content[0];
            setPaymentTransaction(paymentTransactionObj)
            console.log(totalAmount);
            setPageData((prevState: any) => ({
                ...prevState,
                isLoading: false,
                rowData: paymentTransactionObj ? paymentTransactionObj?.paymentTransactionResponseList : [],
                totalPages: 10,
                totalRows: Number(totalRecord),
            }));
        }
        
        
    }

    // OnChange Handler

    const onChangeStartDate = (e: any) => {
        setFilter((filter: any) => ({ ...filter, startDate: e.target.value }))
    }

    const onChangeEndDate = (e: any) => {
        setFilter((filter: any) => ({ ...filter, endDate: e.target.value }))
    }

    const companyChangeHandler = (e: any) => {
        let companyId = '0';
        if(e.target.value) {
            // const company = companies.find(c => c.getId() === e.target.value)
            // setCompany(company);
            companyId = e.target.value;
            getCompanyServiceList(e.target.value)
        } else {
            setCompanyServices([])
        }
        setFilter((filter: any) => ({ ...filter, companyId }))
    }

    const serviceChangeHandler = (e: any) => {
        let serviceId = '0';
        if(e.target.value) {
            // const service = companyServices.find(s => s.getId() === e.target.value);
            serviceId = e.target.value
            // setService(service)
        } else {
            // setService(undefined)
            setCompanyServices([])
        }
    
        setFilter((filter: any) => ({ ...filter, serviceId }))
    }

    const setPageIndex = (page: number) => {
        setCurrentPage(page);
        setFilter((filter: any) => ({ ...filter, pageIndex: page-1 }))
    }

    
    return (
        <div className="dashboard-middle-content">
            <div className="card mb-5 p-3">
                <h6>Filters</h6>
                <div className="row">
                    <div className="col-md-3">
                        <label className="filter-label">Start date</label>
                        <input className="dashboard-top-filter-input mb-2" type="date" value={filter?.startDate || ''} onChange={onChangeStartDate} />
                    </div>
                    <div className="col-md-3">
                        <label className="filter-label">End date</label>
                        <input className="dashboard-top-filter-input mb-2" type="date" value={filter?.endDate || ''} onChange={onChangeEndDate} />
                    </div>
                    <div className="col-md-3" v-if="getUserRole == 'ROLE_ADMIN' || getUserRole == 'PITB_FINANCE'">
                        <label className="filter-label">Company</label>
                        <select className='form-control' onChange={companyChangeHandler}>
                            <option value="">All Companies</option>
                            {
                                companies.map((c: ICompany) =>(<option key={c.getId()} value={c.getId()}>{c.getCompanyName()}</option>))
                            }
                        </select>
                    </div>
                    <div className="col-md-3">
                        <label className="filter-label">Services</label>
                        <select className='form-control' onChange={serviceChangeHandler}>
                            <option value="">All Services</option>
                            {
                                companyServices.map((cs:ICompanyService) =>(<option key={cs.getId()} value={cs.getId()}>{cs.getServiceName()}</option>))
                            }
                        </select>
                    </div>
                    <div className="col-md-6"></div>
                    <div className="col-md-3">
                        <button className="mt-8 dashboard-filter-buttonblue" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000" onClick={getReportData}>Filter</button>
                    
                    </div>
                    <div className="col-md-3">
                        <button className="mt-8 dashboard-filter-buttongrey" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000">Download Excel</button>
                    </div>

                </div>
            </div>
            { pageData?.rowData && (
                <div className="card p-3">
                <AppTable
                    columns={columns}
                    data={pageData.rowData}
                    isLoading={pageData.isLoading}
                    />
                <Pagination
                    totalRows={pageData.totalRows}
                    pageChangeHandler={setPageIndex}
                    rowsPerPage={10}
                    currentPage={currentPage}
                />
            </div>
            )}
      </div>
    )
}

export default PaymentTransaction


