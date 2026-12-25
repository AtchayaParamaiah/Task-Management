
import { useParams, useNavigate } from "react-router-dom";
import useTaskForm from "../hooks/useTaskForm";
import TaskForm from "../Components/TaskForm";

function EditTask({ tasks, updateTask }) {

    const { id } = useParams();

    const navigate = useNavigate();

    const selectedTask = tasks.find(
        (task) => task.id === id
    );

    const {
        formData,
        errors,
        handleChange,
        handleReset,
        validateForm
    } = useTaskForm(

        selectedTask || {

            title: "",
            description: "",
            priority: "Medium",
            status: "Pending",
            dueDate: ""

        }

    );

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) return;

        const updatedTask = {

            ...formData,

            id: id

        };

        updateTask(updatedTask);

        navigate("/");

    };

    if (!selectedTask) {

        return (

            <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

                <div className="bg-white rounded-2xl shadow-sm p-8 text-center">

                    <h2 className="text-xl font-bold text-slate-800">

                        Task Not Found

                    </h2>

                    <p className="text-gray-500 mt-2">

                        The requested task does not exist.

                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                    >

                        Back to Dashboard

                    </button>

                </div>

            </div>

        );

    }

    return (

        <TaskForm
            formData={formData}
            errors={errors}
            handleChange={handleChange}
            handleReset={handleReset}
            handleSubmit={handleSubmit}
            handleCancel={() => navigate("/")}
            isEdit={true}
        />

    );

}

export default EditTask;
