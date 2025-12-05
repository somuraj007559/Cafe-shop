import { useEffect, useState } from "react";

const WorkPage = () => {
    const [now, setNow] = useState<Date>(new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-xl font-semibold mb-4">Work / Notifications</h1>

            <div className="bg-white rounded p-4 shadow">
                <p className="text-sm text-gray-600 mb-2">Current time</p>
                <div className="text-lg font-mono">{now.toLocaleString()}</div>
            </div>
        </div>
    );
};

export default WorkPage;
