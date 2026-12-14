import { Outlet } from "react-router";
import "./App.css"
import Navbar from "./shared/ui/Navbar";
export default function App() {
  return(
    <main className="main">
      <Navbar />
      <Outlet />
    </main>
  )
}