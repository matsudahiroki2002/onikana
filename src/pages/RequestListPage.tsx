import { useApp } from "@/context/AppContext"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { Avatar } from "@/components/ui/avatar"
import { MessageSquare, Video } from "lucide-react"

export default function RequestListPage() {
    const { requests, advisors, currentUserRole, updateRequestStatus, mock_companies } = useApp()
    const navigate = useNavigate()

    // Filtering could be added here

    const getAdvisor = (id: string) => advisors.find(a => a.id === id)

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'SENT': return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">申請中</Badge>
            case 'APPROVED': return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">承認済み</Badge>
            case 'SCHEDULED': return <Badge className="bg-green-600">面談確定</Badge>
            case 'DONE': return <Badge variant="secondary">面談終了</Badge>
            case 'MATCHED': return <Badge className="bg-purple-600">マッチング成立</Badge>
            default: return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">
                {currentUserRole === 'COMPANY' ? 'リクエスト一覧' : '案件リクエスト (受信箱)'}
            </h1>

            <div className="space-y-4">
                {requests.length === 0 ? (
                    <div className="text-center py-20 bg-muted/30 rounded-lg">
                        <p className="text-muted-foreground mb-4">まだリクエストはありません</p>
                        {currentUserRole === 'COMPANY' && (
                            <Link to="/advisors"><Button>顧問を探す</Button></Link>
                        )}
                        {currentUserRole === 'ADVISOR' && (
                            <p className="text-sm">プロフィールを充実させるとリクエストが届きやすくなります</p>
                        )}
                    </div>
                ) : (
                    requests.map(req => {
                        const advisor = getAdvisor(req.advisorId)
                        const company = mock_companies.find(c => c.id === req.companyId) // Need mock_companies from useApp

                        if (currentUserRole === 'COMPANY' && !advisor) return null
                        if (currentUserRole === 'ADVISOR' && !company) return null

                        const targetName = currentUserRole === 'COMPANY' ? advisor!.name : company!.name
                        const targetAvatar = currentUserRole === 'COMPANY' ? advisor!.avatar : undefined // Company has no avatar yet
                        const targetLabel = currentUserRole === 'COMPANY' ? 'へのリクエスト' : 'からのリクエスト'
                        const targetLink = currentUserRole === 'COMPANY' ? `/advisors/${advisor!.id}` : `/companies/${company!.id}`

                        return (
                            <Card key={req.id} className="p-4 md:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
                                <div className="flex-1 flex gap-4">
                                    {/* Added Avatar */}
                                    <div className="hidden sm:block">
                                        {currentUserRole === 'COMPANY' ? (
                                            <Avatar src={targetAvatar} fallback={targetName} className="h-12 w-12 border" />
                                        ) : (
                                            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center border">
                                                <span className="font-bold text-muted-foreground text-xs">{targetName.slice(0, 2)}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            {getStatusBadge(req.status)}
                                            <span className="text-xs text-muted-foreground">{new Date(req.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <h3 className="font-bold text-lg flex items-center gap-2">
                                            <Link to={targetLink} className="hover:underline hover:text-primary transition-colors">
                                                {targetName}
                                            </Link>
                                            <span className="text-sm font-normal text-muted-foreground">{targetLabel}</span>
                                        </h3>
                                        <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{req.message}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                                    {/* Actions based on Status & Role */}

                                    {req.status === 'SENT' && currentUserRole === 'ADVISOR' && (
                                        <Button onClick={() => updateRequestStatus(req.id, 'APPROVED')}>承認する</Button>
                                    )}

                                    {req.status === 'SENT' && currentUserRole === 'COMPANY' && (
                                        <Button variant="outline" disabled>承認待ち</Button>
                                    )}

                                    {(req.status === 'APPROVED' || req.status === 'SCHEDULED' || req.status === 'DONE' || req.status === 'MATCHED') && (
                                        <Button onClick={() => navigate(`/messages/${req.id}`)} variant="outline" className="gap-2">
                                            <MessageSquare className="h-4 w-4" /> チャットを開く
                                        </Button>
                                    )}

                                    {req.status === 'SCHEDULED' && (
                                        <Button variant="default" className="gap-2 bg-blue-600 hover:bg-blue-700" onClick={() => window.open(req.zoomUrl || 'https://zoom.us', '_blank')}>
                                            <Video className="h-4 w-4" /> Zoomに入室
                                        </Button>
                                    )}
                                </div>
                            </Card>
                        )
                    })
                )}
            </div>
        </div>
    )
}
