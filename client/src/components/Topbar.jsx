
function Topbar() {
  return (
    <header className="topbar">
      <div>
        <span className="breadcrumb">
          Workspace / Dashboard
        </span>
      </div>

      <div className="topbar-right">
        <span className="system-status">
          <span className="status-dot"></span>
          System connected
        </span>
      </div>
    </header>
  );
}

export default Topbar;
