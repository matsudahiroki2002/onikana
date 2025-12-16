import { useParams } from "react-router-dom"
import { useState } from "react"
import { useApp } from "@/context/AppContext"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Star, MapPin, Briefcase, Building, CheckCircle2 } from "lucide-react"
import { RequestModal } from "@/components/features/RequestModal" // Will implement next

// Custom Tabs for now since I didn't generate Shadcn Tabs
const SimpleTabs = ({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) => {
    const [active, setActive] = useState(0)
    return (
        <div>
            <div className="flex border-b mb-6">
                {tabs.map((tab, i) => (
                    <button
                        key={i}
                        onClick={() => setActive(i)}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${active === i ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div>{tabs[active].content}</div>
        </div>
    )
}

export default function AdvisorDetailPage({ advisorId: propAdvisorId }: { advisorId?: string }) {
    const { id } = useParams()
    const finalId = propAdvisorId || id

    const { advisors, currentUserRole } = useApp()
    const [requestOpen, setRequestOpen] = useState(false)

    const advisor = advisors.find(a => a.id === finalId)

    if (!advisor) return <div className="p-8 text-center">Advisor not found</div>


    const tabs = [
        {
            label: "概要",
            content: (
                <div className="space-y-6">
                    <section>
                        <h3 className="font-bold text-lg mb-2">自己紹介</h3>
                        <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{advisor.bio}</p>
                    </section>
                    <section>
                        <h3 className="font-bold text-lg mb-3">得意領域・強み</h3>
                        <div className="flex flex-wrap gap-2">
                            {advisor.strengths.map(s => (
                                <div key={s} className="flex items-center gap-2 bg-primary/5 px-3 py-2 rounded-md text-sm text-primary">
                                    <CheckCircle2 className="h-4 w-4" />
                                    {s}
                                </div>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h3 className="font-bold text-lg mb-3">支援実績</h3>
                        <ul className="space-y-2">
                            {advisor.achievements.map((ach, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                    <Briefcase className="h-4 w-4 mt-1 text-muted-foreground" />
                                    <span>{ach}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section>
                        <h3 className="font-bold text-lg mb-3">料金目安</h3>
                        <Card className="inline-block p-4 bg-muted/30 border-dashed">
                            <p className="font-semibold text-lg">{advisor.pricing}</p>
                            <p className="text-xs text-muted-foreground">※稼働頻度や内容により調整可能です</p>
                        </Card>
                    </section>
                </div>
            )
        },
        {
            label: `紹介可能企業 (${advisor.availableCompanies.length})`,
            content: (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {advisor.availableCompanies.map((c, i) => (
                        <Card key={i} className="p-4">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                    <Building className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">{c.name}</p>
                                    <p className="text-xs text-muted-foreground">{c.category}</p>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground bg-muted p-2 rounded">{c.reason}</p>
                        </Card>
                    ))}
                </div>
            )
        },
        {
            label: `レビュー (${advisor.reviews.length})`,
            content: (
                <div className="space-y-4">
                    {advisor.reviews.length > 0 ? advisor.reviews.map(r => (
                        <div key={r.id} className="border-b pb-4 last:border-0">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-sm">{r.author}</span>
                                <span className="text-xs text-muted-foreground">{r.date}</span>
                            </div>
                            <div className="flex items-center mb-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < r.rating ? "fill-orange-400 text-orange-400" : "text-muted"}`} />
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground">{r.comment}</p>
                        </div>
                    )) : <p className="text-muted-foreground">まだレビューはありません</p>}
                </div>
            )
        }
    ]

    return (
        <div className="pb-20">
            {/* Header */}
            <div className="bg-white border-b px-4 py-6 md:px-8">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-start">
                    <Avatar src={advisor.avatar} fallback={advisor.name} className="h-24 w-24 md:h-32 md:w-32 text-2xl" />
                    <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-2xl md:text-3xl font-bold">{advisor.name}</h1>
                            {advisor.status === "OPEN" ? <Badge className="bg-green-600 whitespace-nowrap">受付中</Badge> : <Badge variant="secondary" className="whitespace-nowrap">満席</Badge>}
                        </div>
                        <p className="text-lg text-muted-foreground">{advisor.title}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
                            <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" /> {advisor.region}
                            </div>
                            <div className="flex items-center">
                                <Star className="h-4 w-4 fill-orange-400 text-orange-400 mr-1" />
                                {advisor.stats.rating} ({advisor.stats.reviews}件)
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {advisor.tags.map(tag => (
                                <Badge key={tag} variant="secondary">#{tag}</Badge>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
                        {/* Only show Request button if not viewing own profile (implied by prop presence or role check) 
                            actually, if propAdvisorId is provided, we are viewing profile.
                        */}
                        {!propAdvisorId && currentUserRole === 'COMPANY' && (
                            <Button size="lg" className="w-full md:w-48 shadow-lg" onClick={() => setRequestOpen(true)} disabled={advisor.status !== 'OPEN'}>
                                {advisor.status === 'OPEN' ? '面談をリクエスト' : '現在受付停止中'}
                            </Button>
                        )}
                        {!propAdvisorId && currentUserRole === 'COMPANY' && advisor.status !== 'OPEN' && (
                            <Button variant="outline" className="w-full">再開通知を受け取る</Button>
                        )}
                        {/* If viewing own profile, maybe show Edit button? For now just nothing or simple label */}
                        {propAdvisorId && (
                            <Button variant="outline" disabled className="w-full md:w-auto">現在 {advisor.status} (編集中)</Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-8 md:px-8">
                <SimpleTabs tabs={tabs} />
            </div>

            {requestOpen && (
                <RequestModal
                    isOpen={requestOpen}
                    onClose={() => setRequestOpen(false)}
                    advisor={advisor}
                />
            )}
        </div>
    )
}
