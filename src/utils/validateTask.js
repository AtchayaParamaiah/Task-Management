
export const validateTask = (formData) => {

    const errors = {};

    // Title Validation

    if (!formData.title.trim()) {
        errors.title = "Task title is required";
    } else if (formData.title.trim().length < 3) {
        errors.title = "Title must contain at least 3 characters";
    }

    // Due Date Validation

    if (!formData.dueDate) {
        errors.dueDate = "Due date is required";
    }

    return errors;
};
