import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import App from './App'

vi.mock('services/auth-service', () => ({
    default: {
        me: vi.fn().mockRejectedValue(new Error('Unauthorized')),
    },
}))

vi.mock('services/settings-service', () => ({
    default: {
        init: vi.fn(),
        settings: vi.fn().mockResolvedValue({
            deviceId: 'test-device',
            identificationCode: '12345',
            shopId: '',
        }),
    },
}))

test('renders application shell', async () => {
    window.history.pushState({}, 'Test page', '/unknown')

    const queryClient = new QueryClient()

    render(
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    )

    expect(await screen.findByText(/страница не найдена/i)).toBeInTheDocument()
})
