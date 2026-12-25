
import {
    ClipboardPlus,
    Pencil,
    RotateCcw,
    X,
    Save
} from "lucide-react";

function TaskForm({
    formData,
    errors,
    handleChange,
    handleReset,
    handleSubmit,
    handleCancel,
    isEdit = false
}) {

    const inputClass =
        "w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all";

    return (

        <div className="min-h-screen bg-slate-100 px-4 py-10">

            <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">

                {/* Form Header */}

                <div className="flex items-center gap-4 mb-6">

                    <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">

                        {isEdit
                            ? <Pencil size={26} />
                            : <ClipboardPlus size={26} />}

                    </div>

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">

                            {isEdit
                                ? "Edit Task"
                                : "Create New Task"}

                        </h1>

                        <p className="text-sm text-gray-500 mt-1">

                            {isEdit
                                ? "Update your task details."
                                : "Organize your work and stay productive."}

                        </p>

                    </div>

                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6 border-t border-gray-100 pt-6"
                >

                    {/* Task Title */}

                    <div>

                        <label
                            htmlFor="title"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >

                            Task Title
                            <span className="text-red-500 ml-1">*</span>

                        </label>

                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                            aria-invalid={Boolean(errors.title)}
                            aria-describedby={
                                errors.title ? "title-error" : undefined
                            }
                            className={`${inputClass} ${
                                errors.title
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        />

                        {errors.title && (

                            <p
                                id="title-error"
                                className="text-sm text-red-500 mt-2"
                            >

                                {errors.title}

                            </p>

                        )}

                    </div>

                    {/* Description */}

                    <div>

                        <label
                            htmlFor="description"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >

                            Description

                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your task..."
                            rows={4}
                            className={`${inputClass} border-gray-300 resize-y`}
                        />

                    </div>

                    {/* Priority and Status */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* Priority */}

                        <div>

                            <label
                                htmlFor="priority"
                                className="block text-sm font-semibold text-slate-700 mb-2"
                            >

                                Priority

                            </label>

                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className={`${inputClass} border-gray-300`}
                            >

                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>

                            </select>

                        </div>

                        {/* Status */}

                        <div>

                            <label
                                htmlFor="status"
                                className="block text-sm font-semibold text-slate-700 mb-2"
                            >

                                Status

                            </label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={`${inputClass} border-gray-300`}
                            >

                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>

                            </select>

                        </div>

                    </div>

                    {/* Due Date */}

                    <div>

                        <label
                            htmlFor="dueDate"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >

                            Due Date
                            <span className="text-red-500 ml-1">*</span>

                        </label>

                        <input
                            id="dueDate"
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            required
                            aria-invalid={Boolean(errors.dueDate)}
                            aria-describedby={
                                errors.dueDate ? "date-error" : undefined
                            }
                            className={`${inputClass} ${
                                errors.dueDate
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                        />

                        {errors.dueDate && (

                            <p
                                id="date-error"
                                className="text-sm text-red-500 mt-2"
                            >

                                {errors.dueDate}

                            </p>

                        )}

                    </div>

                    {/* Form Buttons */}

                    <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-100">

                        {/* Submit */}

                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                        >

                            <Save size={18} />

                            {isEdit
                                ? "Update Task"
                                : "Create Task"}

                        </button>

                        {/* Reset */}

                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 font-medium px-5 py-3 rounded-xl hover:bg-slate-200 transition-colors"
                        >

                            <RotateCcw size={18} />

                            Reset

                        </button>

                        {/* Cancel */}

                        <button
                            type="button"
                            onClick={handleCancel}
                            className="flex items-center justify-center gap-2 border border-gray-300 text-slate-600 font-medium px-5 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                        >

                            <X size={18} />

                            Cancel

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}

export default TaskForm;
