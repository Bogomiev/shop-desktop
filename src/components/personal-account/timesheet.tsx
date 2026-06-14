import { BiSolidLeftArrow, BiSolidRightArrow } from 'react-icons/bi'
import { ITimesheetProps, TimesheetDayColor } from 'models/timesheet'
import { SpinSceleton } from '../ui/spin-skeleton'

const timesheetDayColorClass: Record<TimesheetDayColor, string> = {
    'timesheet-dayoff': 'bg-timesheet-dayoff',
    'timesheet-planned': 'bg-timesheet-planned',
    'timesheet-done': 'bg-timesheet-done',
    'timesheet-absenteeism': 'bg-timesheet-absenteeism',
    'timesheet-vacation': 'bg-timesheet-vacation',
    'timesheet-sickleave': 'bg-timesheet-sickleave',
    'timesheet-businesstrip': 'bg-timesheet-businesstrip',
}

export const Timesheet: React.FC<ITimesheetProps> = (
    props: ITimesheetProps
) => {
    return (
        <SpinSceleton
            spinning={Number(props.isLoading)}
            children=<div className="mx-auto w-full max-w-md">
                <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                        <button
                            type="button"
                            className="flex size-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-primary focus:outline-none focus:ring-4 focus:ring-gray-100"
                            onClick={() => props.changePeriodHandler(-1)}
                            aria-label="Предыдущий месяц"
                        >
                            <BiSolidLeftArrow />
                        </button>

                        <div className="text-center">
                            <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Табель
                            </div>
                            <div className="mt-1 text-lg font-extrabold text-primary">
                                {props.periodPresentation}
                            </div>
                        </div>

                        <button
                            type="button"
                            className="flex size-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-primary focus:outline-none focus:ring-4 focus:ring-gray-100"
                            onClick={() => props.changePeriodHandler(1)}
                            aria-label="Следующий месяц"
                        >
                            <BiSolidRightArrow />
                        </button>
                    </div>

                    <div className="mt-4 grid grid-cols-7 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                        <div>Пн</div>
                        <div>Вт</div>
                        <div>Ср</div>
                        <div>Чт</div>
                        <div>Пт</div>
                        <div>Сб</div>
                        <div>Вс</div>
                    </div>

                    <div className="mt-2 grid grid-cols-7 gap-1 rounded-lg bg-gray-100 p-1 text-sm">
                        {props.days.map((day) => (
                            <div
                                key={day.date.toString()}
                                className="flex aspect-square items-center justify-center rounded-md bg-white"
                            >
                                {day.currentMonth ? (
                                    <button
                                        type="button"
                                        className={`${timesheetDayColorClass[props.colorOfDay(day)]} flex size-8 items-center justify-center rounded-full text-xs font-extrabold text-primary transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-200`}
                                    >
                                        <time dateTime="#_">{day.day}</time>
                                    </button>
                                ) : (
                                    <div className="size-8" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ></SpinSceleton>
    )
}
