
import SummaryCard from "../Components/SummaryCard";
import TaskTable from "../Components/TaskTable";

function Home({ tasks }) {

    // Calculate Task Counts

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    return (
        <div className="min-h-screen w-full bg-slate-100 p-6">

            {/* Dashboard Heading */}

            <h1 className="text-3xl font-bold text-gray-800">
                Task Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
                Manage your tasks and track your progress.
            </p>

            {/* Summary Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                <SummaryCard
                    title="Total Tasks"
                    count={totalTasks}
                    color="text-blue-600"
                />

                <SummaryCard
                    title="Pending"
                    count={pendingTasks}
                    color="text-yellow-600"
                />

                <SummaryCard
                    title="In Progress"
                    count={inProgressTasks}
                    color="text-purple-600"
                />

                <SummaryCard
                    title="Completed"
                    count={completedTasks}
                    color="text-green-600"
                />

            </div>

            {/* Task Table - Outside the Grid */}

            <TaskTable tasks={tasks} />

        </div>
    );
}

export default Home;
