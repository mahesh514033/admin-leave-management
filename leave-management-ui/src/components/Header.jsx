import {
 FaBell,
 FaEnvelope,
 FaWrench,
 FaBars
}
from "react-icons/fa";

function Header(){

 return(

  <div className="header">

   <FaBars size={25}/>

   <div className="search-section">

    <button>
      All Candidates
    </button>

    <input
      placeholder="Search..."
    />

   </div>

   <div className="top-icons">

    <FaBell/>

    <FaWrench/>

    <FaEnvelope/>

   </div>

  </div>

 );
}

export default Header;
