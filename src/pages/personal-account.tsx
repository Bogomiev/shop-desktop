import React from 'react'
import GoToMain from 'components/goto-main'
import { useMe } from 'hooks/use-me'
import { TimesheetContainer } from 'modules/personal-account/timesheet'


const PersonalAccountPage: React.FC = () => {
    const { data: meData, isError } = useMe()
    const shopId = !isError && meData && meData.shift ? meData.shift.shopId : ''

    return (
        <div className="mx-auto w-full max-w-md p-4">
            <div className="mb-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Личный кабинет
                </div>
                <div className="mt-1 text-xl font-extrabold text-primary">
                    {meData?.user.name}
                </div>
            </div>

            <TimesheetContainer
                user={meData.user}
                shopId={shopId}
            ></TimesheetContainer>

            <GoToMain />
        </div>
    )
}

export default PersonalAccountPage
