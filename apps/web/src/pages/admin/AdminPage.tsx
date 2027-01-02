import "./AdminPage.css";
import AdminSideBar from "./Components/AdminSideBar";
import Overview from "./sections/Overview";

export default function AdminPage() {
    return (
        <main className="admin-container">
            <AdminSideBar />
            <Overview />
        </main>
    );
}