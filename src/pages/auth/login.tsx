import { useQueryClient } from '@tanstack/react-query'
import { Button } from 'components/ui/button'
import { useLogin } from 'hooks/use-login'
import { useUsers } from 'hooks/use-users'
import { IUser } from 'models/user'
import { CSSProperties, FC, useEffect, useState } from 'react'
import ReactCodeInput from 'react-code-input'
import { useNavigate } from 'react-router-dom'
import { Store } from 'store/store'

const codeInputStyle: CSSProperties = {
    width: '44px',
    height: '48px',
    margin: '0 4px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#f9fafb',
    color: '#1B1D2D',
    fontSize: '24px',
    fontWeight: 700,
    textAlign: 'center',
    boxSizing: 'border-box',
    outlineColor: '#1B1D2D',
}

const LoginPage: FC = () => {
    const store = Store((state) => state)
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [isLogin] = useState<boolean>(store.login === '')
    const [login, setLogin] = useState<string>(store.login)
    const [code, setCode] = useState<string>('')
    const loginHandler = useLogin({ login, code, shopId: store.shopId })

    const back = () => {
        navigate('/', { replace: true })
    }

    const users = useUsers(store.userType, login)
    const updateUsersDataHandler = (userlogin: string) => {
        setLogin(userlogin)
        store.setLogin(userlogin)
    }
    useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ['users'] })
    }, [queryClient, login])

    return (
        <form
            className="mx-auto w-full max-w-md p-4"
            onSubmit={(e) => {
                e.preventDefault()
                loginHandler.mutate()
            }}
        >
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <div className="border-b border-gray-100 pb-4">
                    <div className="text-xl font-extrabold text-primary">
                        Авторизация
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                        Введите сотрудника и код доступа для начала смены
                    </div>
                </div>

                <div className="mt-5 space-y-5">
                    {isLogin ? (
                        <div>
                            <label
                                className="mb-2 block text-sm font-semibold text-gray-600"
                                htmlFor="login"
                            >
                                Сотрудник
                            </label>
                            <input
                                type="login"
                                id="login"
                                onChange={(e) => {
                                    updateUsersDataHandler(e.target.value)
                                }}
                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-lg font-semibold text-primary outline-none transition-colors placeholder:text-gray-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-gray-200"
                                placeholder="Введите имя..."
                                list="datalistLogins"
                                required
                            />

                            <datalist id="datalistLogins">
                                {!users.isError && !users.isLoading ? (
                                    users.data?.data.data.map((user: IUser) => (
                                        <option
                                            key={user.id}
                                            value={user.name}
                                        ></option>
                                    ))
                                ) : (
                                    <></>
                                )}
                            </datalist>
                        </div>
                    ) : (
                        <div>
                            <div className="mb-2 text-sm font-semibold text-gray-600">
                                Сотрудник
                            </div>
                            <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-lg font-extrabold text-primary">
                                {login}
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="mb-3 block text-center text-sm font-semibold uppercase tracking-wide text-gray-600">
                            Код доступа
                        </label>
                        <div className="flex justify-center text-primary">
                            <ReactCodeInput
                                name="reactCode"
                                type="password"
                                inputMode="numeric"
                                fields={5}
                                inputStyle={codeInputStyle}
                                onChange={(e) => {
                                    setCode(e)
                                }}
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-1">
                        <Button
                            type="submit"
                            className="text-sm font-medium text-container-color"
                            disabled={loginHandler.isPending}
                        >
                            {loginHandler.isPending
                                ? 'Авторизация...'
                                : 'Авторизоваться'}
                        </Button>
                        <button
                            type="button"
                            className="w-full rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-100"
                            onClick={back}
                        >
                            К смене
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default LoginPage
