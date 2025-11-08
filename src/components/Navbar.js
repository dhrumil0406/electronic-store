import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    const navLinkStyles = ({ isActive }) =>
        isActive
            ? "text-blue-500 border-b-2 border-blue-500 pb-1"
            : "text-gray-700 hover:text-blue-500 transition";

    return (
        <nav className="flex items-center justify-between bg-slate-50 shadow-md px-6 py-4">
            <Link to="/" className="text-2xl font-bold text-blue-600">
                Electronic Store
            </Link>

            <div className="flex space-x-6">
                <NavLink to="/" className={navLinkStyles}>
                    Home
                </NavLink>
                <NavLink to="/purchaseItem" className={navLinkStyles}>
                    PurchaseItem
                </NavLink>
                <NavLink to="/purchasedItems" className={navLinkStyles}>
                    PurchasedItems
                </NavLink>
                <NavLink
                    to="/addItem"
                    className={({ isActive }) =>
                        isActive
                            ? "bg-blue-600 text-white px-3 py-1 rounded-md"
                            : "bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
                    }
                >
                    Add Item
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
