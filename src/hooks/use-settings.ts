import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { useAlert } from 'components'
import { SettingsResponseFail } from 'models/response/settings-response'
import SettingsService from 'services/settings-service'

export function useSettings() {
    const { data, isError, isLoading } = useQuery({
        queryKey: ['settings-get', 'settings'],
        queryFn: () => SettingsService.settings(),
        retry: false
    })

    return { data, isError, isLoading }
}
export function useSetSettings() {
    const queryClient = useQueryClient()
    const { message } = useAlert()

    return useMutation({
        mutationFn: () => {
            return SettingsService.setSettings()
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['settings-get'] })
        },
        onError: (error: AxiosError<SettingsResponseFail>) => {
            const mess =
                error.response?.data?.messages
                    ? error.response.data.messages[0]
                    : 'Не удалось установить настройки!'
            message({
                type: 'error',
                message: mess,
                duration: 3000,
            })
        },
    })
}
