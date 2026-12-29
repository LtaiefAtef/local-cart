import { createBrowserRouter } from "react-router"
import App from "./App";
import Login from "./pages/auth/Login";
import Home from "./pages/landing/Home";
import SignUp from "./pages/auth/SignUp";
import Catalog from "./pages/catalog/Catalog";
import CatalogLayout from "./pages/catalog/CatalogLayout";
import ProductDescription from "./pages/catalog/ProductDescription";
import AdminPage from "./pages/admin/AdminPage";

// Navbar links, filtered by the logged-in user's role
export const navItems : { to: string; label: string; roles: any[] }[] = [
    { to: "/", label: "Shops", roles: ["customer", "owner", "driver", "admin"]}
]

const routes = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children:[
            {
                index: true,
                path: "/",
                element: <Home />
            },
            {
                path: "login",
                element: <Login />
            },
            {
                path:"signup",
                element: <SignUp />
            },
            {
                path:"catalog",
                element: <CatalogLayout />,
                children: [
                    { index: true, element: <Catalog /> },
                    { path: ":productTitle/:productId", element: <ProductDescription /> }
                ]
            },
            {
                path: "admin",
                element: <AdminPage />,
            }
        ]
    },
])

export default routes;