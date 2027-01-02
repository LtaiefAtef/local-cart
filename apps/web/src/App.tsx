import { Outlet, useLocation } from "react-router";
import "./App.css"
import Navbar from "./shared/ui/Navbar";
export default function App() {
  const location = useLocation();
  const hideNavBar = location.pathname.startsWith("/admin");

  return(
    <main className="main">
      {!hideNavBar && <Navbar />}
      <Outlet />
    </main>
  )
}