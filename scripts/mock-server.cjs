const http = require('http')
const { URL } = require('url')

const host = process.env.MOCK_HOST || '127.0.0.1'
const port = Number(process.env.MOCK_PORT || 4174)

const users = [
    {
        id: 'user-cashier-1',
        name: 'ivanova',
        surname: 'Иванова',
        firstname: 'Анна',
        patronymic: 'Сергеевна',
        type: 'CASHIER',
    },
    {
        id: 'user-cashier-2',
        name: 'petrov',
        surname: 'Петров',
        firstname: 'Иван',
        patronymic: 'Алексеевич',
        type: 'CASHIER',
    },
    {
        id: 'user-manager-1',
        name: 'manager',
        surname: 'Смирнова',
        firstname: 'Мария',
        patronymic: 'Игоревна',
        type: 'TERRITORIAL_MANAGER',
    },
]

let currentUserId = users[0].id
let unplannedUserId = null

const ok = (data = {}) => ({
    resultCode: 0,
    messages: [],
    data,
})

const fail = (message, resultCode = 1) => ({
    resultCode,
    messages: [message],
})

const send = (res, status, body) => {
    res.writeHead(status, {
        'Access-Control-Allow-Origin': 'http://localhost:5173',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Allow-Headers':
            'Content-Type, Authorization, TokenAuthorization',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Content-Type': 'application/json; charset=utf-8',
    })
    res.end(JSON.stringify(body))
}

const readJson = (req) =>
    new Promise((resolve, reject) => {
        let body = ''

        req.on('data', (chunk) => {
            body += chunk
        })

        req.on('end', () => {
            if (!body) {
                resolve({})
                return
            }

            try {
                resolve(JSON.parse(body))
            } catch (error) {
                reject(error)
            }
        })
    })

const normalizePath = (pathname) =>
    pathname.replace(/^\/api\/v1\/?/, '').replace(/^\/+/, '')

const createAuthData = () => ({
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
})

const getCurrentUser = () => users.find((user) => user.id === currentUserId)

const findUserByName = (username) =>
    users.find(
        (item) => item.name.toLowerCase() === String(username).toLowerCase()
    )

const createUnplannedUser = (username) => {
    const normalizedName = String(username).trim()
    const id = `user-unplanned-${Date.now()}`
    const user = {
        id,
        name: normalizedName,
        surname: '',
        firstname: normalizedName,
        patronymic: '',
        type: 'CASHIER',
    }

    users.push(user)
    return user
}

const createMe = () => {
    const currentUser = getCurrentUser()

    if (!currentUser) {
        return null
    }

    return {
        user: currentUser,
        isCashier: currentUser.type === 'CASHIER',
        isTerritorialManager: currentUser.type === 'TERRITORIAL_MANAGER',
        shift: {
            id: 'shift-current',
            shopId: 'shop-001',
        },
    }
}

const createShifts = () => {
    const plannedCashiers = [
        {
            user: users[0],
            current: currentUserId === users[0].id,
            shiftStartTime: '09:00',
            shiftEndTime: '21:00',
        },
        {
            user: users[1],
            current: currentUserId === users[1].id,
            shiftStartTime: '10:00',
            shiftEndTime: '18:00',
        },
    ]

    const unplannedUser = users.find((user) => user.id === unplannedUserId)

    if (unplannedUser) {
        plannedCashiers.push({
            user: unplannedUser,
            current: currentUserId === unplannedUser.id,
            shiftStartTime: '',
            shiftEndTime: '',
        })
    }

    return {
        shopId: 'shop-001',
        shopName: 'Mock Shop Владивосток',
        address: 'ул. Светланская, 1',
        cashiers: plannedCashiers,
    }
}

const createTimesheet = (monthParam) => {
    const current = monthParam ? new Date(monthParam) : new Date()
    const year = current.getFullYear()
    const month = current.getMonth()

    return [2, 3, 4, 7, 8, 10, 11, 14, 15, 16].map((dayNumber, index) => {
        const day = new Date(year, month, dayNumber)
        const fact = index % 4 === 0 ? 0 : 12

        return {
            day,
            shopId: 'shop-001',
            shopName: 'Mock Shop Владивосток',
            plan: 12,
            fact,
            shiftStartTime: '09:00',
            shiftEndTime: '21:00',
            shiftStartTimeFact: fact ? '09:05' : '',
            shiftEndTimeFact: fact ? '20:55' : '',
        }
    })
}

const server = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
        send(res, 204, {})
        return
    }

    const url = new URL(req.url, `http://${req.headers.host}`)
    const route = normalizePath(url.pathname)

    try {
        if (req.method === 'GET' && route === 'auth/me') {
            const me = createMe()

            if (!me) {
                send(res, 401, fail('Не авторизован'))
                return
            }

            send(res, 200, ok(me))
            return
        }

        if (req.method === 'POST' && route === 'auth/login') {
            const body = await readJson(req)

            if (!body.username || !body.password) {
                send(res, 400, fail('Введите логин и код доступа'))
                return
            }

            const user =
                findUserByName(body.username) ||
                createUnplannedUser(body.username)

            if (![users[0].id, users[1].id].includes(user.id)) {
                unplannedUserId = user.id
            }

            currentUserId = user.id

            send(res, 200, ok(createAuthData()))
            return
        }

        if (req.method === 'POST' && route === 'auth/refresh') {
            send(res, 200, ok(createAuthData()))
            return
        }

        if (req.method === 'POST' && route === 'auth/logout') {
            send(res, 200, ok({}))
            return
        }

        if (req.method === 'GET' && route === 'settings') {
            send(res, 200, ok({ shopId: 'shop-001' }))
            return
        }

        if (req.method === 'POST' && route === 'settings') {
            send(res, 200, ok({ shopId: 'shop-001' }))
            return
        }

        if (req.method === 'GET' && route === 'shifts') {
            send(res, 200, ok(createShifts()))
            return
        }

        if (req.method === 'POST' && route === 'closeshift') {
            currentUserId = null
            send(res, 200, ok({ shiftId: 'shift-current' }))
            return
        }

        if (req.method === 'GET' && route === 'users') {
            const term = url.searchParams.get('term')?.toLowerCase() || ''
            const filteredUsers = users.filter((user) =>
                user.name.toLowerCase().includes(term)
            )

            send(res, 200, ok(filteredUsers))
            return
        }

        if (req.method === 'GET' && route === 'timesheet') {
            send(res, 200, ok(createTimesheet(url.searchParams.get('month'))))
            return
        }

        send(res, 404, fail(`Mock route not found: ${req.method} ${route}`))
    } catch (error) {
        send(res, 500, fail(error.message || 'Mock server error'))
    }
})

server.listen(port, host, () => {
    console.log(`Mock API is running at http://${host}:${port}/api/v1`)
})
