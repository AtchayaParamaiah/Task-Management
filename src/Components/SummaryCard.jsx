
import {
    ClipboardList,
    Clock,
    LoaderCircle,
    CheckCircle
} from "lucide-react";

function SummaryCard({ title, count, color }) {

    const cardStyles = {

        "Total Tasks": {
            Icon: ClipboardList,
            background: "bg-blue-100",
            iconColor: "text-blue-600"
        },

        "Pending": {
            Icon: Clock,
            background: "bg-yellow-100",
            iconColor: "text-yellow-600"
        },

        "In Progress": {
            Icon: LoaderCircle,
            background: "bg-purple-100",
            iconColor: "text-purple-600"
        },

        "Completed": {
            Icon: CheckCircle,
            background: "bg-green-100",
            iconColor: "text-green-600"
        }

    };

    const {
        Icon,
        background,
        iconColor
    } = cardStyles[title] || cardStyles["Total Tasks"];

    return (

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">

            <div className="flex items-center justify-between">

                <h2 className="text-gray-500 font-medium">
                    {title}
                </h2>

                <div className={`${background} p-3 rounded-xl`}>

                    <Icon
                        size={24}
                        className={iconColor}
                    />

                </div>

            </div>

            <p className={`text-4xl font-bold mt-4 ${color}`}>
                {count}
            </p>

            <p className="text-xs text-gray-400 mt-2">
                {title === "Total Tasks"
                    ? "All your tasks"
                    : `${title} tasks`}
            </p>

        </div>

    );
}

export default SummaryCard;
