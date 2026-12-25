
import { useParams, useNavigate } from "react-router-dom";
import {
    Trash2,
    AlertTriangle,
    ArrowLeft,
    CalendarDays,
    Flag,
    CircleCheck
} from "lucide-react";

function DeleteTask({ tasks, deleteTask }) {

    const { id } = useParams();

    const navigate = useNavigate();

    // Find Selected Task

    const selectedTask = tasks.find(
        (task) => task.id === id
    );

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

    // Delete Task

    const handleDelete = () => {

        deleteTask(id);

        navigate("/");

    };

    // Task Not Found

    if (!selectedTask) {

        return (

            <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">

                    <AlertTriangle
                        size={40}
                        className="text-yellow-500 mx-auto mb-4"
                    />

                    <h2 className="text-xl font-bold text-slate-800">

                        Task Not Found

                    </h2>

                    <p className="text-gray-500 mt-2">

                        The requested task does not exist.

                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="inline-flex items-center gap-2 mt-6 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                    >

                        <ArrowLeft size={18} />

                        Back to Dashboard

                    </button>

                </div>

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-slate-100 px-4 py-10">

            <div className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">

                {/* Delete Header */}

                <div className="text-center mb-8">

                    <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-5">

                        <Trash2 size={36} />

                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">

                        Delete Task?

                    </h1>

                    <p className="text-gray-500 text-sm mt-2">

                        Are you sure you want to delete this task?

                    </p>

                </div>

                {/* Task Details */}

                <div className="bg-slate-50 border border-gray-200 rounded-xl p-5 mb-6">

                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">

                        Task Details

                    </p>

                    {/* Task Title */}

                    <h2 className="text-lg font-bold text-slate-800 break-words">

                        {selectedTask.title}

                    </h2>

                    {/* Description */}

                    <p className="text-sm text-gray-500 mt-2 break-words">

                        {selectedTask.description ||
                            "No description provided."}

                    </p>

                    {/* Additional Details */}

                    <div className="border-t border-gray-200 mt-5 pt-5 space-y-4">

                        {/* Priority */}

                        <div className="flex items-center justify-between gap-3">

                            <div className="flex items-center gap-2 text-gray-600">

                                <Flag size={17} />

                                <span className="text-sm">

                                    Priority

                                </span>

                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    priorityStyles[selectedTask.priority] ||
                                    "bg-gray-100 text-gray-700"
                                }`}
                            >

                                {selectedTask.priority}

                            </span>

                        </div>

                        {/* Status */}

                        <div className="flex items-center justify-between gap-3">

                            <div className="flex items-center gap-2 text-gray-600">

                                <CircleCheck size={17} />

                                <span className="text-sm">

                                    Status

                                </span>

                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    statusStyles[selectedTask.status] ||
                                    "bg-gray-100 text-gray-700"
                                }`}
                            >

                                {selectedTask.status}

                            </span>

                        </div>

                        {/* Due Date */}

                        <div className="flex items-center justify-between gap-3">

                            <div className="flex items-center gap-2 text-gray-600">

                                <CalendarDays size={17} />

                                <span className="text-sm">

                                    Due Date

                                </span>

                            </div>

                            <span className="text-sm font-medium text-slate-700">

                                {selectedTask.dueDate}

                            </span>

                        </div>

                    </div>

                </div>

                {/* Warning Message */}

                <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4 mb-6">

                    <AlertTriangle
                        size={21}
                        className="text-red-600 shrink-0 mt-0.5"
                    />

                    <div>

                        <p className="text-sm font-semibold text-red-700">

                            This action cannot be undone.

                        </p>

                        <p className="text-xs text-red-600 mt-1">

                            The task will be permanently removed
                            from your task list.

                        </p>

                    </div>

                </div>

                {/* Action Buttons */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {/* Cancel */}

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="flex items-center justify-center gap-2 border border-gray-300 text-slate-700 font-medium px-5 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                    >

                        <ArrowLeft size={18} />

                        Cancel

                    </button>

                    {/* Confirm Delete */}

                    <button
                        type="button"
                        onClick={handleDelete}
                        className="flex items-center justify-center gap-2 bg-red-600 text-white font-medium px-5 py-3 rounded-xl hover:bg-red-700 transition-colors"
                    >

                        <Trash2 size={18} />

                        Delete Task

                    </button>

                </div>

            </div>

        </div>

    );

}

export default DeleteTask;
