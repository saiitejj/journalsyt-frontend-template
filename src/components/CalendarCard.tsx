const CalendarCard = () => {
    // This is a simplified representation. A real calendar would have more logic.
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dates = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <div className="bg-[#161a27] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Calendar</h3>
            <div className="grid grid-cols-7 gap-2 text-center">
                {days.map(day => <div key={day} className="text-xs text-gray-400">{day}</div>)}
                {/* Dummy placeholders for alignment */}
                <div /> 
                {dates.map(date => (
                    <div key={date} className="p-2 rounded-md text-sm cursor-pointer hover:bg-blue-500">
                       {date}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarCard;