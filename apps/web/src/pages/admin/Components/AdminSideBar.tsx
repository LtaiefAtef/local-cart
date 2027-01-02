import { Link, NavLink } from "react-router";
import "./AdminSideBar.css"
import logo from "../../../assets/logo.svg"
import { Button } from "@mui/material";
import clientAnalytics from "../../../assets/admin-page/clients-analytics.svg"
import ordersRequests from "../../../assets/admin-page/orders-requests.svg"
import overview from "../../../assets/admin-page/overview.svg"
import reports from "../../../assets/admin-page/reports.svg"
import logout from "../../../assets/admin-page/logout.svg"
export default function AdminSideBar() {
    const Navlinks = [
        { value: "Overview", to: "/admin", icon: overview },
        { value: "Clients analytics", to: "admin/clients-analytics", icon: clientAnalytics },
        { value: "Orders & Requests", to: "admin/orders-requests", icon: ordersRequests },
        { value: "Reports", to: "admin/reports", icon: reports },
    ];
    return (
        <div className="admin-sidebar-container">
            <div className="sidebar-header">
                <Link to="/" ><img src={logo} width={200} /></Link>
            </div>
            <div className="sidebar-links">
                {Navlinks.map((link, index) => (
                    <NavLink
                        key={index}
                        to={link.to}
                        end={link.to === "admin"}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <img src={link.icon} alt="" />
                        <span>{link.value}</span>
                    </NavLink>
                ))}
            </div>
            <div className="sidebar-authentication">
                <div className="user-profile">
                    <div className="avatar"><p>G</p></div>
                    <div className="username">Guest</div>
                </div>
                <div className="user-logout">
                    <span>Log Out</span>
                    <img src={logout} />
                </div>
            </div>
        </div>
    );
}