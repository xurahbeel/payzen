import React, { useState, useEffect } from "react";
import { DashboardFilter } from "../models/DashboardFilter";
import moment from "moment";
import { dt } from "../../../helpers/AppHelpers";
import { getDashboardStats } from "../../../services/PsidService";
import { useUpdateHeaderContext } from "../../../contexts/HeaderContext";
import { useAuth } from "../../auth/core/Auth";
import DashboardBox from "../reusableComponents/DashboardBox";
import Dashboard1 from "../../../../assets/images/dashboard1.png";
import Dashboard2 from "../../../../assets/images/dashboard2.png";
import DashboardServiceBox from "../reusableComponents/DashboardServiceBox";
import FilterBox from "../reusableComponents/FilterBox";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";

export default function Dashbord() {
  const { auth } = useAuth();
  const updateHeaderContext = useUpdateHeaderContext();
  const _newDate = moment(new Date()).format(dt.dbDateFormat);
  const [filter, setFilter] = useState<any>({
    startDate: _newDate,
    endDate: _newDate,
  });
  const [loading, setLoading] = useState(false);
  const [totalTransactions, setTotalTransactions] = useState<Number>(0);
  const [totalRevenue, setTotalRevenue] = useState<Number>(0);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    getStats();
    updateHeaderContext({ pageTitle: "Dashboard" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    prepareStats();
  }, [stats]);

  const _initFilters = () => {
    setFilter({
      startDate: _newDate,
      endDate: _newDate,
    });
    getStats(true);
  };

  const onChangeStartDate = (e: any) => {
    setFilter((filter: any) => ({
      ...filter,
      startDate: e.target.value,
    }));
  };

  const onChangeEndDate = (e: any) => {
    setFilter((filter: any) => ({
      ...filter,
      endDate: e.target.value,
    }));
  };

  const getStats = async (init: boolean = false) => {
    setLoading(true);
    const payload: DashboardFilter = {
      startDate: filter.startDate,
      endDate: filter.endDate,
    };
    const initPayload = {
      startDate: _newDate,
      endDate: _newDate,
    };
    const response = await getDashboardStats(init ? initPayload : payload);
    if (response.status === 200) {
      const stats = response.data.content?.length ? response.data.content : [];
      setStats(stats);
    }
    setLoading(false);
  };

  const prepareStats = () => {
    let totalTransactions = 0;
    let totalRevenue = 0;
    if (stats.length > 0) {
      stats.forEach((s: any) => {
        totalTransactions += Number(s.transactionCount);
        totalRevenue += parseFloat(s.transactionAmount);
      });
    }
    setTotalTransactions(totalTransactions);
    setTotalRevenue(totalRevenue);
  };

  const onDragEnd = (result: any) => {
    const { destination, source } = result;
    if (!destination) {
      return;
    }
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newStats = Array.from(stats);
    const [removed] = newStats.splice(source.index, 1);
    newStats.splice(destination.index, 0, removed);

    setStats(newStats);
  };

  return (
    <div className="dashboard-middle-content">
      <FilterBox getReportData={getStats} _initFilters={_initFilters}>
        <div className="w-100">
          <input
            className="dashboard-top-filter-input"
            type="date"
            value={filter?.startDate || ""}
            onChange={onChangeStartDate}
            onClick={(e: React.MouseEvent<HTMLInputElement>) => {
              e.currentTarget.focus();
            }}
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
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "60vh",
          }}
        >
          <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-4">
            <DashboardBox
              title={"Number of Transaction"}
              value={totalTransactions.toLocaleString()}
              iconPath={Dashboard1}
            />
          </div>
          <div className="col-md-4">
            <DashboardBox
              title={"Revenue Collected"}
              value={totalRevenue.toLocaleString()}
              iconPath={Dashboard2}
              backgroundColor={`#e9f8f2`}
            />
          </div>
          <div className="col-md-4"></div>
          <div className=" mt-4 row">
            {stats.map((s: any, index) => (
              <div className="col-md-4 mb-4">
                <DashboardServiceBox
                  key={index}
                  title={s.serviceName}
                  amountCollected={Number(s.transactionAmount).toLocaleString()}
                  nOfTransactions={Number(s.transactionCount).toLocaleString()}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
