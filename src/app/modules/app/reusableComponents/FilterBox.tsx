import { useEffect, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import FilterIcon from "../../../../assets/svgs/filterIcon.svg";
import styles from "./styles.module.css";

const FilterBox = ({
  _initFilters,
  getReportData,
  children,
  exportExcel,
}: any) => {
  const [showFilterBox, setShowFilterBox] = useState(false);
  const filterBoxRef = useRef<HTMLDivElement>(null);
  const toggleFilterBox = () => setShowFilterBox(!showFilterBox);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      filterBoxRef.current &&
      event.target instanceof Node &&
      !filterBoxRef.current?.contains(event.target)
    ) {
      setShowFilterBox(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const onFilterBoxClick = () => {
    getReportData();
    setShowFilterBox(false);
  };

  const onResetBoxClick = () => {
    _initFilters();
    setShowFilterBox(false);
  };

  return (
    <>
      {showFilterBox && <div className={styles.overlay}></div>}
      <div className="w-100 d-flex justify-content-end">
        <Button color="white" onClick={toggleFilterBox}>
          <img src={FilterIcon} alt="Filter" style={{ marginRight: "10px" }} />
          <span className={styles.filterButtonText}>Filter</span>
        </Button>
      </div>
      <div
        className={
          showFilterBox ? styles.filterBoxVisible : styles.filterBoxHidden
        }
        ref={filterBoxRef}
      >
        <div className={styles.flexBox}>{children}</div>
        <div className="w-100 mt-2">
          <button
            className="filterButton"
            onClick={onFilterBoxClick}
            style={{ width: "100%" }}
          >
            Apply Filter
          </button>
        </div>
        {_initFilters && (
          <div className="w-100 mt-2">
            <button
              className="diableResetButton"
              onClick={onResetBoxClick}
              style={{ width: "100%" }}
            >
              Reset
            </button>
          </div>
        )}
        {exportExcel && (
          <div className="w-100 mt-2">
            <button
              className="diableResetButton"
              onClick={exportExcel}
              style={{ width: "100%" }}
            >
              Download Excel
            </button>
          </div>
        )}
      </div>
      <div className="mb-4" />
    </>
  );
};

export default FilterBox;
