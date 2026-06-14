const TimesheetLegend: React.FC = () => {
    const items = [
        ['bg-timesheet-dayoff', 'выходной'],
        ['bg-timesheet-planned', 'запланировано'],
        ['bg-timesheet-done', 'выполнено'],
        ['bg-timesheet-absenteeism', 'невыход'],
        ['bg-timesheet-vacation', 'отпуск'],
        ['bg-timesheet-sickleave', 'больничный'],
        ['bg-timesheet-businesstrip', 'командировка'],
    ]

    return (
        <div className="mx-auto mt-3 w-full max-w-md rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Обозначения
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-600">
                {items.map(([colorClass, label]) => (
                    <div key={label} className="flex items-center gap-2">
                        <div
                            className={`size-2.5 rounded-full ${colorClass}`}
                        />
                        <span>{label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TimesheetLegend
