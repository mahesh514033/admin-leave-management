import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Header />
        {children}
      </div>
    </div>
  );
}

export default Layout;