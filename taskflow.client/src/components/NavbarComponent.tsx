import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarCheck, faCalendarDays, faClipboardList, faHouse, faListCheck } from '@fortawesome/free-solid-svg-icons'
import { getUserTag } from "../hooks/authStorage";

function NavbarComponent() {
    const userTag = getUserTag();


    return (
        <nav className="navbar navbar-expand-lg ">
            <div className="navbar-w">
            <div className="d-flex align-items-center justify-content-between"><a className="navbar-brand" href="#">TaskFlow</a>
                 <span className="user-tag">#{userTag}</span></div>
                
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse mt-4" id="navbarSupportedContent">
                    <ul className="navbar-nav flex-column me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <NavLink to="/"  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} aria-current="page">
                                <FontAwesomeIcon icon={faHouse} /> Anasayfa
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink to="/tasks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                              <FontAwesomeIcon icon={faClipboardList} />  Görevlerim
                            </NavLink>
                        </li>

                        
                        <li className="nav-item">
                            <NavLink to="/projects" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <FontAwesomeIcon icon={faListCheck} /> Projelerim
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/calendar" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <FontAwesomeIcon icon={faCalendarDays} /> Takvim
                            </NavLink>
                        </li>
                      
                        <li className="nav-item">
                            <NavLink to="/workspace-members" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <FontAwesomeIcon icon={faCalendarCheck} /> Üyeler
                            </NavLink>
                        </li>

                    </ul>
                </div> 
               
            </div>
           
        </nav>
    );
}

export default NavbarComponent;