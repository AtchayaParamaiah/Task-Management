
import { NavLink } from "react-router-dom";
import {
    ListTodo,
    LayoutDashboard,
    Plus
} from "lucide-react";

function Navbar() {

    return (

        <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">

                {/* Logo */}

                <NavLink
                    to="/"
                    className="flex items-center gap-3"
                >

                    <div className="bg-blue-600 p-2.5 rounded-xl">

                        <ListTodo size={26} />

                    </div>

                    <div>

                        <h1 className="text-xl font-bold tracking-wide">
                            TaskFlow
                        </h1>

                        <p className="text-xs text-slate-400">
                            Manage. Track. Achieve.
                        </p>

                    </div>

                </NavLink>

                {/* Navigation Links */}

                <div className="flex items-center gap-3">

                    {/* Dashboard */}

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors ${
                                isActive
                                    ? "bg-slate-700 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`
                        }
                    >

                        <LayoutDashboard size={18} />

                        <span className="hidden sm:inline">
                            Dashboard
                        </span>

                        <span className="sm:hidden">
                            Home
                        </span>

                    </NavLink>

                    {/* Create Task */}

                    <NavLink
                        to="/create"
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                                isActive
                                    ? "bg-blue-700"
                                    : "bg-blue-600 hover:bg-blue-700"
                            }`
                        }
                    >

                        <Plus size={20} />

                        Create Task

                    </NavLink>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;
