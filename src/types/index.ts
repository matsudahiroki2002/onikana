export type UserRole = 'COMPANY' | 'ADVISOR'
export type AdvisorStatus = 'OPEN' | 'FULL' | 'PAUSED'
export type RequestStatus = 'SENT' | 'APPROVED' | 'SCHEDULED' | 'DONE' | 'MATCHED'
export type MonetizationModel = 'MODEL_A' | 'MODEL_B'

export interface Advisor {
    id: string
    name: string
    title: string
    avatar?: string
    tags: string[]
    region: string
    status: AdvisorStatus
    stats: {
        rating: number
        reviews: number
        deals: number
    }
    bio: string
    strengths: string[]
    achievements: string[]
    pricing: string
    availableCompanies: { name: string; category: string; reason: string }[]
    reviews: Review[]
}

export interface Company {
    id: string
    name: string
    industry: string
    scale: string
    issues: string[]
    avatar?: string
}

export interface Review {
    id: string
    author: string
    rating: number
    comment: string
    date: string
}

export interface Request {
    id: string
    advisorId: string
    companyId: string
    status: RequestStatus
    message: string
    dates: string[]
    zoomUrl?: string
    createdAt: string
    updatedAt: string
}

export interface Message {
    id: string
    requestId: string
    senderId: string // 'company' or 'advisor' or 'system'
    content: string
    type: 'TEXT' | 'SYSTEM' | 'ACTION'
    timestamp: string
}
