
import { useState } from "react";
import { validateTask } from "../utils/validateTask";

function useTaskForm(initialValues) {

    const [formData, setFormData] = useState(initialValues);

    const [errors, setErrors] = useState({});

    // Handle Input Changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));
    };

    // Validate Form

    const validateForm = () => {

        const validationErrors = validateTask(formData);

        setErrors(validationErrors);

        return Object.keys(validationErrors).length === 0;
    };

    // Reset Form

    const handleReset = () => {

        setFormData(initialValues);

        setErrors({});
    };

    return {
        formData,
        errors,
        handleChange,
        handleReset,
        validateForm
    };
}

export default useTaskForm;
