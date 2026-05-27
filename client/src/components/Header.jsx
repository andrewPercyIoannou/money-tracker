import DateSearch from "./DateSearch";

export default function Header({ onLogout }) {
  return (
    <div className="header">
      <span className="header-icon">€</span>
      <h1>
        <span className="money">Money</span>
        <span className="tracker"> Tracker</span>
      </h1>
      <p>{new Date().toLocaleDateString("en-GB")}</p>
      <DateSearch />
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
