import { ShiftsProps } from 'models/shift'
import React from 'react'
import logo from 'assets/images/logo-full.svg'
import { SpinSceleton } from './ui/spin-skeleton'
import { Button } from './ui/button'
import { UserType } from 'models/user'

export const Shifts: React.FC<ShiftsProps> = (props) => {
    return (
        <SpinSceleton
            spinning={Number(props.isLoading)}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            children=<div className="space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                    <img
                        className="h-10 w-auto shrink-0"
                        src={logo}
                        alt="Ikorniy"
                    />
                    <div className="min-w-0 text-right">
                        <div className="truncate text-xl font-extrabold text-primary">
                            {props.shopName}
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                            {props.address}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                            Текущая смена
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                            Выберите сотрудника или откройте активную смену
                        </div>
                    </div>
                </div>

                {props.cashiers.map((cashier) => (
                    <div
                        key={cashier.user.id}
                        className={`rounded-lg border p-3 transition-colors ${
                            cashier.current
                                ? 'border-primary bg-gray-50'
                                : 'border-gray-200 bg-white'
                        }`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <button
                                type="button"
                                className={`min-w-0 text-left ${
                                    cashier.current
                                        ? 'cursor-pointer text-primary hover:underline'
                                        : 'cursor-default text-gray-500'
                                }`}
                                onClick={() => {
                                    if (cashier.current) {
                                        props.openAccountHandler(props.shopId)
                                    }
                                }}
                            >
                                <div className="truncate text-lg font-extrabold">
                                    {cashier.user.name}
                                </div>
                                <div className="mt-1 text-sm">
                                    {cashier.shiftStartTime
                                        ? `с ${cashier.shiftStartTime} по ${cashier.shiftEndTime}`
                                        : 'вне плана'}
                                </div>
                            </button>

                            <label className="flex shrink-0 items-center gap-2 text-sm text-gray-500">
                                <span>
                                    {cashier.current ? 'Активна' : 'Выбрать'}
                                </span>
                                <input
                                    className="h-5 w-5 accent-primary"
                                    type="radio"
                                    name="cashierRadio"
                                    id={cashier.user.id}
                                    checked={cashier.current}
                                    onChange={() =>
                                        props.cashierChangeHandler(
                                            cashier.user.name,
                                            props.shopId,
                                            UserType.CASHIER
                                        )
                                    }
                                />
                            </label>
                        </div>
                        {cashier.current === true ? (
                            <Button
                                className="mt-3 bg-red-600 text-sm font-medium hover:bg-red-700 focus:ring-red-200"
                                onClick={() => props.closeShiftHandler()}
                            >
                                Закрыть смену
                            </Button>
                        ) : (
                            <></>
                        )}
                    </div>
                ))}

                <div className="border-t border-gray-100 pt-3">
                    <a
                        href="###"
                        onClick={(e) => {
                            e.preventDefault()
                            props.cashierChangeHandler(
                                '',
                                props.shopId,
                                UserType.CASHIER
                            )
                        }}
                        className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                        Незапланированный выход
                    </a>
                </div>
            </div>
        ></SpinSceleton>
    )
}
