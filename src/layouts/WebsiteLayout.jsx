import { Outlet } from "react-router";

import Navbar from "../components/Navbar";

export default function WebsiteLayout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>
        </>
    );
}
