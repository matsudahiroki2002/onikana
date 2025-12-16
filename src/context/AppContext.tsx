import { createContext, useContext, useState, ReactNode } from 'react'
import { Advisor, Company, Request, Message, UserRole, MonetizationModel } from '@/types'
import { MOCK_ADVISORS, MOCK_COMPANIES, MOCK_REQUESTS, MOCK_MESSAGES } from '@/data/mock'

interface AppContextType {
    currentUserRole: UserRole
    toggleRole: () => void
    currentMonetizationModel: MonetizationModel
    toggleModel: () => void

    advisors: Advisor[]
    requests: Request[]
    messages: Message[]

    createRequest: (advisorId: string, message: string, dates: string[]) => void
    updateRequestStatus: (requestId: string, status: Request['status'], zoomUrl?: string) => void
    sendMessage: (requestId: string, content: string, type?: Message['type']) => void

    searchResults: Advisor[]
    searchAdvisors: (query: any) => void

    currentUser: Company // Simplified: always User C1 when in Company role
    mock_companies: Company[]
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentUserRole, setCurrentUserRole] = useState<UserRole>('COMPANY')
    const [currentMonetizationModel, setCurrentMonetizationModel] = useState<MonetizationModel>('MODEL_A')

    const [advisors] = useState<Advisor[]>(MOCK_ADVISORS)
    const [requests, setRequests] = useState<Request[]>(MOCK_REQUESTS)
    const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES)
    const [searchResults, setSearchResults] = useState<Advisor[]>(MOCK_ADVISORS)

    const currentUser = MOCK_COMPANIES[0]

    const toggleRole = () => setCurrentUserRole(prev => prev === 'COMPANY' ? 'ADVISOR' : 'COMPANY')
    const toggleModel = () => setCurrentMonetizationModel(prev => prev === 'MODEL_A' ? 'MODEL_B' : 'MODEL_A')

    const createRequest = (advisorId: string, message: string, dates: string[]) => {
        const newRequest: Request = {
            id: `req-${Date.now()}`,
            advisorId,
            companyId: currentUser.id,
            status: 'SENT',
            message,
            dates,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
        setRequests(prev => [newRequest, ...prev])
    }

    const updateRequestStatus = (requestId: string, status: Request['status'], zoomUrl?: string) => {
        setRequests(prev => prev.map(req =>
            req.id === requestId ? { ...req, status, zoomUrl, updatedAt: new Date().toISOString() } : req
        ))
    }

    const sendMessage = (requestId: string, content: string, type: Message['type'] = 'TEXT') => {
        const newMessage: Message = {
            id: `msg-${Date.now()}`,
            requestId,
            senderId: currentUserRole === 'COMPANY' ? 'company' : 'advisor',
            content,
            type,
            timestamp: new Date().toISOString()
        }
        setMessages(prev => [...prev, newMessage])
    }

    const searchAdvisors = (filters: any) => {
        // Basic filter logic
        let results = MOCK_ADVISORS
        if (filters.keyword) {
            const k = filters.keyword.toLowerCase()
            results = results.filter(a =>
                a.name.toLowerCase().includes(k) ||
                a.tags.some(t => t.toLowerCase().includes(k)) ||
                a.title.toLowerCase().includes(k)
            )
        }
        if (filters.region && filters.region !== '指定なし') {
            results = results.filter(a => a.region.includes(filters.region))
        }
        // ... more filters
        setSearchResults(results)
    }

    return (
        <AppContext.Provider value={{
            currentUserRole, toggleRole,
            currentMonetizationModel, toggleModel,
            advisors, requests, messages,
            createRequest, updateRequestStatus, sendMessage,
            searchResults, searchAdvisors,
            currentUser,
            mock_companies: MOCK_COMPANIES // Newly exposed
        }}>
            {children}
        </AppContext.Provider>
    )
}

export function useApp() {
    const context = useContext(AppContext)
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider')
    }
    return context
}
