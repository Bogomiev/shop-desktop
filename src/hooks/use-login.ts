import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { AuthResponseFail } from 'models/response/auth-response'
import { ShiftResponse } from 'models/response/shift-response'
import { ILogin } from 'models/user'
import { useNavigate } from 'react-router-dom'
import AuthService from 'services/auth-service'
import { useAlert } from 'components'
import { AxiosResponse } from 'axios'


export function useLogin(props: ILogin) {
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const { message } = useAlert()

    return useMutation({
        mutationFn: () => {
            return AuthService.login(props.login, props.code, props.shopId)
        },
        onSuccess: async (data) => {
            AuthService.setToken(data.data.data.accessToken, data.data.data.refreshToken)
            queryClient.setQueryData<AxiosResponse<ShiftResponse>>(
                ['shifts'],
                (current) => {
                    if (!current) return current

                    return {
                        ...current,
                        data: {
                            ...current.data,
                            data: {
                                ...current.data.data,
                                cashiers: current.data.data.cashiers.map(
                                    (cashier) => ({
                                        ...cashier,
                                        current:
                                            cashier.user.name === props.login,
                                    })
                                ),
                            },
                        },
                    }
                }
            )
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['me'] }),
                queryClient.invalidateQueries({ queryKey: ['shifts'] }),
                queryClient.invalidateQueries({ queryKey: ['users'] }),
            ])
            navigate('/', { replace: true })
        },
        onError: (error: AxiosError<AuthResponseFail>) => {
            const mess =
                error.response?.data?.messages
                    ? error.response.data.messages[0]
                    : 'Сеть недоступна!'
            message({
                type: 'error',
                message: mess,
                duration: 7000,
            })
        },
    })
}
