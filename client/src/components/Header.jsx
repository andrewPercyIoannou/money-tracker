import DateSearch from "./DateSearch";

export default function Header() {
  return (
    <div className="header">
      <DateSearch />
      <span className="header-icon"></span>
      <h1>
        <span className="money">Money</span>
        <span className="tracker"> Tracker</span>
      </h1>
      <p>{new Date().toLocaleDateString("en-GB")}</p>
    </div>
  );
}
