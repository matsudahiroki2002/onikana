import { useApp } from "@/context/AppContext"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { Avatar } from "@/components/ui/avatar"
import { MessageSquare, Video, CheckCircle2, Clock, Check, MoreHorizontal } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function RequestListPage() {
    const { requests, advisors, currentUserRole, updateRequestStatus, mock_companies } = useApp()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'ACTIVE' | 'COMPLETED'>('ALL')

    const getAdvisor = (id: string) => advisors.find(a => a.id === id)

    // Status Logic
    const getStatusCategory = (status: string) => {
        if (status === 'SENT') return 'PENDING'
        if (['APPROVED', 'SCHEDULED'].includes(status)) return 'ACTIVE'
        if (['DONE', 'MATCHED'].includes(status)) return 'COMPLETED'
        return 'ALL'
    }

    const filteredRequests = requests.filter(req => {
        if (activeTab === 'ALL') return true
        return getStatusCategory(req.status) === activeTab
    })

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'SENT': return <Badge variant="outline" className="bg-yellow-50/50 text-yellow-700 border-yellow-200 gap-1"><Clock className="h-3 w-3" /> 申請中</Badge>
            case 'APPROVED': return <Badge variant="outline" className="bg-blue-50/50 text-blue-700 border-blue-200 gap-1"><CheckCircle2 className="h-3 w-3" /> 承認済み</Badge>
            case 'SCHEDULED': return <Badge className="bg-green-600 gap-1 hover:bg-green-700"><Video className="h-3 w-3" /> 面談確定</Badge>
            case 'DONE': return <Badge variant="secondary" className="gap-1">面談終了</Badge>
            case 'MATCHED': return <Badge className="bg-purple-600 gap-1 hover:bg-purple-700"><Check className="h-3 w-3" /> マッチング成立</Badge>
            default: return <Badge variant="outline">{status}</Badge>
        }
    }

    const tabs = [
        { id: 'ALL', label: 'すべて' },
        { id: 'PENDING', label: '申請中' },
        { id: 'ACTIVE', label: '進行中' },
        { id: 'COMPLETED', label: '完了' },
    ]

    return (
        <div className="p-4 md:p-8 max-w-5xl mx-auto h-full min-h-[calc(100vh-3.5rem)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                        {currentUserRole === 'COMPANY' ? 'リクエスト管理' : '案件リクエスト管理'}
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        {currentUserRole === 'COMPANY' ? '顧問への面談申請状況を確認できます' : '企業からの面談依頼を管理します'}
                    </p>
                </div>
                {currentUserRole === 'COMPANY' && (
                    <Link to="/advisors">
                        <Button className="shadow-lg hover:shadow-xl transition-all">新規リクエスト</Button>
                    </Link>
                )}
            </div>

            {/* Tabs */}
            <div className="flex border-b mb-6 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                            "px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                            activeTab === tab.id
                                ? "border-primary text-primary"
                                : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="grid gap-4">
                {filteredRequests.length === 0 ? (
                    <div className="text-center py-20 bg-muted/20 border-2 border-dashed border-muted rounded-2xl">
                        <p className="text-muted-foreground mb-4">該当するリクエストはありません</p>
                        {activeTab !== 'ALL' && (
                            <Button variant="link" onClick={() => setActiveTab('ALL')}>すべてのリクエストを表示</Button>
                        )}
                    </div>
                ) : (
                    filteredRequests.map(req => {
                        const advisor = getAdvisor(req.advisorId)
                        const company = mock_companies.find(c => c.id === req.companyId)

                        if (currentUserRole === 'COMPANY' && !advisor) return null
                        if (currentUserRole === 'ADVISOR' && !company) return null

                        const targetName = currentUserRole === 'COMPANY' ? advisor!.name : company!.name
                        const targetAvatar = currentUserRole === 'COMPANY' ? advisor!.avatar : company!.avatar
                        const targetSubInfo = currentUserRole === 'COMPANY' ? advisor!.title : company!.industry

                        return (
                            <Card key={req.id} className="group overflow-hidden border-border/60 hover:border-primary/30 transition-all duration-300">
                                <CardHeader className="p-4 md:p-5 flex flex-row items-center justify-between gap-4 bg-muted/10 border-b border-border/40">
                                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                                        REQ-{req.id.slice(0, 8)}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-muted-foreground hidden sm:inline-block">更新: {new Date(req.updatedAt).toLocaleDateString()}</span>
                                        {getStatusBadge(req.status)}
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 md:p-6 grid md:grid-cols-[1fr_auto] gap-6 items-center">
                                    <div className="flex gap-4">
                                        <Avatar src={targetAvatar} fallback={targetName.slice(0, 2)} className="h-14 w-14 border-2 border-background shadow-sm" />
                                        <div className="space-y-1">
                                            <h3 className="font-bold text-lg leading-tight">{targetName}</h3>
                                            <p className="text-sm text-muted-foreground">{targetSubInfo}</p>
                                            {req.message && (
                                                <div className="mt-2 text-sm bg-muted/30 p-2.5 rounded-lg text-muted-foreground max-w-xl line-clamp-1 group-hover:line-clamp-none transition-all">
                                                    "{req.message}"
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Area */}
                                    <div className="flex flex-col sm:flex-row gap-2 min-w-[200px] justify-end">
                                        {/* Status: SENT -> Advisor can Approve */}
                                        {req.status === 'SENT' && currentUserRole === 'ADVISOR' && (
                                            <Button onClick={() => updateRequestStatus(req.id, 'APPROVED')} className="w-full sm:w-auto shadow-md">
                                                リクエストを承認
                                            </Button>
                                        )}
                                        {req.status === 'SENT' && currentUserRole === 'COMPANY' && (
                                            <Button variant="secondary" disabled className="w-full sm:w-auto opacity-70">
                                                承認待ち...
                                            </Button>
                                        )}

                                        {/* Status: Approved/Scheduled -> Open Chat */}
                                        {['APPROVED', 'SCHEDULED', 'DONE', 'MATCHED'].includes(req.status) && (
                                            <Button onClick={() => navigate(`/messages/${req.id}`)} variant="outline" className="w-full sm:w-auto gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary">
                                                <MessageSquare className="h-4 w-4" /> メッセージ
                                            </Button>
                                        )}

                                        {/* Status: Scheduled -> Zoom */}
                                        {req.status === 'SCHEDULED' && (
                                            <Button variant="default" className="w-full sm:w-auto gap-2 bg-blue-600 hover:bg-blue-700 shadow-glow" onClick={() => window.open(req.zoomUrl || 'https://zoom.us', '_blank')}>
                                                <Video className="h-4 w-4" /> Zoom入室
                                            </Button>
                                        )}

                                        <Button variant="ghost" size="icon" className="hidden sm:inline-flex text-muted-foreground">
                                            <MoreHorizontal className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })
                )}
            </div>
        </div>
    )
}
