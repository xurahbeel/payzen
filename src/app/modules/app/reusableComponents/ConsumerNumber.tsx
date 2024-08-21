import classes from "./styles.module.css";

const ConsumerNumber = ({ search, onSearchChange }: any) => {
  const onChange = (e: any) => {
    const value = e.target.value.trim();
    if (value === "" || (/^\d+$/.test(value) && value.length <= 14)) {
      onSearchChange(value);
    }
  };
  return (
    <div className="input-group">
      <div className="input-group-prepend">
        <span
          className={`input-group-text ${classes.consumerNumber1}`}
          id="basic-addon1"
        >
          #
        </span>
      </div>
      <input
        className="form-control"
        type="text"
        value={search || ""}
        onChange={onChange}
        placeholder="Consumer Number"
        maxLength={14}
        style={{ borderLeftWidth: "0px", outline: "none" }}
      />
    </div>
  );
};

export default ConsumerNumber;
