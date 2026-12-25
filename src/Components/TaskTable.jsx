
import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Search } from "lucide-react";

function TaskTable({ tasks }) {

    // Search, Filter and Sort States

    const [searchTerm, setSearchTerm] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("Default");

    // Pagination State

    const [currentPage, setCurrentPage] = useState(1);

    const tasksPerPage = 5;

    // Priority Styles

    const priorityStyles = {
        Low: "bg-green-100 text-green-700",
        Medium: "bg-yellow-100 text-yellow-700",
        High: "bg-red-100 text-red-700"
    };

    // Status Styles

    const statusStyles = {
        Pending: "bg-yellow-100 text-yellow-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Completed: "bg-green-100 text-green-700"
    };

    const statusDots = {
        Pending: "bg-yellow-500",
        "In Progress": "bg-blue-500",
        Completed: "bg-green-500"
    };

    // Search and Filter Tasks

    const filteredTasks = tasks.filter((task) => {

        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            (task.description || "").toLowerCase().includes(search);

        const matchesPriority =
            priorityFilter === "All" ||
            task.priority === priorityFilter;

        const matchesStatus =
            statusFilter === "All" ||
            task.status === statusFilter;

        return (
            matchesSearch &&
            matchesPriority &&
            matchesStatus
        );

    });

    // Sort Tasks

    const sortedTasks = [...filteredTasks].sort((a, b) => {

        switch (sortBy) {

            case "TitleAZ":
                return a.title.localeCompare(b.title);

            case "TitleZA":
                return b.title.localeCompare(a.title);

            case "DateAsc":
                return new Date(a.dueDate) - new Date(b.dueDate);

            case "DateDesc":
                return new Date(b.dueDate) - new Date(a.dueDate);

            default:
                return 0;

        }

    });

    // Pagination Calculations

    const totalPages = Math.max(
        1,
        Math.ceil(sortedTasks.length / tasksPerPage)
    );

    const activePage = Math.min(currentPage, totalPages);

    const lastTaskIndex = activePage * tasksPerPage;

    const firstTaskIndex = lastTaskIndex - tasksPerPage;

    const currentTasks = sortedTasks.slice(
        firstTaskIndex,
        lastTaskIndex
    );

    // Clear Filters

    const clearFilters = () => {

        setSearchTerm("");
        setPriorityFilter("All");
        setStatusFilter("All");
        setSortBy("Default");
        setCurrentPage(1);

    };

    return (

        <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 mt-8">

            {/* Table Heading */}

            <div className="mb-6">

                <h2 className="text-xl font-bold text-slate-800">
                    All Tasks
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    View, organize and manage your tasks.
                </p>

            </div>

            {/* Search, Filter and Sort */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">

                {/* Search Input */}

                <div className="relative">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search tasks..."
                        aria-label="Search tasks"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

                {/* Priority Filter */}

                <select
                    aria-label="Filter by priority"
                    value={priorityFilter}
                    onChange={(e) => {
                        setPriorityFilter(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >

                    <option value="All">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>

                </select>

                {/* Status Filter */}

                <select
                    aria-label="Filter by status"
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >

                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>

                </select>

                {/* Sorting */}

                <select
                    aria-label="Sort tasks"
                    value={sortBy}
                    onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >

                    <option value="Default">Sort By</option>
                    <option value="TitleAZ">Title A-Z</option>
                    <option value="TitleZA">Title Z-A</option>
                    <option value="DateAsc">Earliest Due Date</option>
                    <option value="DateDesc">Latest Due Date</option>

                </select>

                {/* Clear Filters */}

                <button
                    onClick={clearFilters}
                    className="bg-slate-100 text-slate-700 font-medium rounded-lg p-3 hover:bg-slate-200 transition-colors"
                >
                    Clear Filters
                </button>

            </div>

            {/* Task Table */}

            <div className="w-full overflow-x-auto border border-gray-100 rounded-xl">

                <table className="w-full text-left border-collapse">

                    {/* Table Header */}

                    <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider">

                        <tr>

                            <th className="p-4">Title</th>
                            <th className="p-4">Description</th>
                            <th className="p-4">Priority</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 whitespace-nowrap">Due Date</th>
                            <th className="p-4">Actions</th>

                        </tr>

                    </thead>

                    {/* Table Body */}

                    <tbody>

                        {currentTasks.length === 0 ? (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="text-center p-12 text-gray-500"
                                >

                                    <Search
                                        size={36}
                                        className="mx-auto mb-3 text-gray-300"
                                    />

                                    <p className="font-medium">

                                        {tasks.length === 0
                                            ? "No tasks available"
                                            : "No matching tasks found"}

                                    </p>

                                    <p className="text-sm mt-2">

                                        {tasks.length === 0
                                            ? "Create a task to get started."
                                            : "Try changing your search or filters."}

                                    </p>

                                </td>

                            </tr>

                        ) : (

                            currentTasks.map((task) => (

                                <tr
                                    key={task.id}
                                    className="border-b border-gray-100 hover:bg-slate-50 transition-colors"
                                >

                                    {/* Title */}

                                    <td className="p-4 font-semibold text-slate-800">

                                        {task.title}

                                    </td>

                                    {/* Description */}

                                    <td className="p-4 text-sm text-gray-500">

                                        {task.description || "—"}

                                    </td>

                                    {/* Priority Badge */}

                                    <td className="p-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                                                priorityStyles[task.priority] ||
                                                "bg-gray-100 text-gray-700"
                                            }`}
                                        >

                                            {task.priority}

                                        </span>

                                    </td>

                                    {/* Status Badge */}

                                    <td className="p-4">

                                        <span
                                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                                                statusStyles[task.status] ||
                                                "bg-gray-100 text-gray-700"
                                            }`}
                                        >

                                            <span
                                                className={`w-2 h-2 rounded-full ${
                                                    statusDots[task.status] ||
                                                    "bg-gray-500"
                                                }`}
                                            />

                                            {task.status}

                                        </span>

                                    </td>

                                    {/* Due Date */}

                                    <td className="p-4 text-sm text-gray-600 whitespace-nowrap">

                                        {task.dueDate}

                                    </td>

                                    {/* Action Buttons */}

                                    <td className="p-4">

                                        <div className="flex items-center gap-3">

                                            {/* Edit */}

                                            <Link
                                                to={`/edit/${task.id}`}
                                                title="Edit Task"
                                                aria-label={`Edit ${task.title}`}
                                                className="bg-blue-50 text-blue-600 p-2.5 rounded-lg hover:bg-blue-100 transition-colors"
                                            >

                                                <Pencil size={18} />

                                            </Link>

                                            {/* Delete */}

                                            <Link
                                                to={`/delete/${task.id}`}
                                                title="Delete Task"
                                                aria-label={`Delete ${task.title}`}
                                                className="bg-red-50 text-red-600 p-2.5 rounded-lg hover:bg-red-100 transition-colors"
                                            >

                                                <Trash2 size={18} />

                                            </Link>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            {/* Pagination Section */}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">

                {/* Task Count */}

                <p className="text-sm text-gray-500">

                    Showing{" "}

                    {sortedTasks.length === 0
                        ? 0
                        : firstTaskIndex + 1}

                    {" "}-{" "}

                    {Math.min(
                        lastTaskIndex,
                        sortedTasks.length
                    )}

                    {" "}of {sortedTasks.length} matching tasks

                </p>

                {/* Pagination Buttons */}

                <div className="flex flex-wrap items-center justify-center gap-2">

                    {/* Previous */}

                    <button
                        onClick={() => setCurrentPage(activePage - 1)}
                        disabled={activePage === 1}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >

                        Previous

                    </button>

                    {/* Page Numbers */}

                    {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                    ).map((page) => (

                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            aria-current={
                                activePage === page
                                    ? "page"
                                    : undefined
                            }
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                activePage === page
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "border border-gray-200 hover:bg-gray-100"
                            }`}
                        >

                            {page}

                        </button>

                    ))}

                    {/* Next */}

                    <button
                        onClick={() => setCurrentPage(activePage + 1)}
                        disabled={activePage === totalPages}
                        className="border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >

                        Next

                    </button>

                </div>

            </div>

        </div>

    );
}

export default TaskTable;
