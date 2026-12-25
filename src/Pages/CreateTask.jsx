
import { useNavigate } from "react-router-dom";
import useTaskForm from "../hooks/useTaskForm";
import TaskForm from "../Components/TaskForm";

function CreateTask({ addTask }) {

    const navigate = useNavigate();

    const {
        formData,
        errors,
        handleChange,
        handleReset,
        validateForm
    } = useTaskForm({

        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: ""

    });

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) return;

        const newTask = {

            id: crypto.randomUUID(),

            ...formData

        };

        addTask(newTask);

        navigate("/");

    };

    return (

        <TaskForm
            formData={formData}
            errors={errors}
            handleChange={handleChange}
            handleReset={handleReset}
            handleSubmit={handleSubmit}
            handleCancel={() => navigate("/")}
            isEdit={false}
        />

    );

}

export default CreateTask;
