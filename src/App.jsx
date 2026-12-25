
import { useState, useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Navbar from "./Components/navbar";

import Home from "./Pages/Home";
import CreateTask from "./Pages/CreateTask";
import EditTask from "./Pages/EditTask";
import DeleteTask from "./Pages/DeleteTask";

function App() {

    // Retrieve Tasks from LocalStorage

    const [tasks, setTasks] = useState(() => {

        try {

            const savedTasks = localStorage.getItem("tasks");

            const parsedTasks = savedTasks
                ? JSON.parse(savedTasks)
                : [];

            return Array.isArray(parsedTasks)
                ? parsedTasks
                : [];

        } catch (error) {

            console.error("Unable to load tasks:", error);

            return [];
        }

    });

    // Save Tasks to LocalStorage

    useEffect(() => {

        try {

            localStorage.setItem(
                "tasks",
                JSON.stringify(tasks)
            );

        } catch (error) {

            console.error("Unable to save tasks:", error);
        }

    }, [tasks]);

    // Create Task

    const addTask = (newTask) => {

        setTasks((prevTasks) => [
            ...prevTasks,
            newTask
        ]);

    };

    // Update Task

    const updateTask = (updatedTask) => {

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === updatedTask.id
                    ? updatedTask
                    : task
            )
        );

    };

    // Delete Task

    const deleteTask = (id) => {

        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        );

    };

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* Home Page */}

                <Route
                    path="/"
                    element={<Home tasks={tasks} />}
                />

                {/* Create Task Page */}

                <Route
                    path="/create"
                    element={
                        <CreateTask addTask={addTask} />
                    }
                />

                {/* Edit Task Page */}

                <Route
                    path="/edit/:id"
                    element={
                        <EditTask
                            tasks={tasks}
                            updateTask={updateTask}
                        />
                    }
                />

                {/* Delete Task Page */}

                <Route
                    path="/delete/:id"
                    element={
                        <DeleteTask
                            tasks={tasks}
                            deleteTask={deleteTask}
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
