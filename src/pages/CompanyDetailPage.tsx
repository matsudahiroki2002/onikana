import { useParams, useNavigate } from "react-router-dom"
import { useApp } from "@/context/AppContext"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Users, AlertCircle, ArrowLeft } from "lucide-react"

export default function CompanyDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { mock_companies } = useApp()

    const company = mock_companies.find(c => c.id === id)

    if (!company) {
        return <div className="p-8 text-center">Company not found</div>
    }

    return (
        <div className="pb-20">
            {/* Header */}
            <div className="bg-white border-b px-4 py-6 md:px-8">
                <div className="max-w-4xl mx-auto">
                    <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="mr-2 h-4 w-4" /> 戻る
                    </Button>

                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="h-24 w-24 md:h-32 md:w-32 bg-muted rounded-full flex items-center justify-center border text-4xl">
                            <Building className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl md:text-3xl font-bold">{company.name}</h1>
                                <Badge variant="outline">{company.industry}</Badge>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
                                <div className="flex items-center">
                                    <Users className="h-4 w-4 mr-1" /> 従業員数: {company.scale}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-8 md:px-8 space-y-8">
                <section>
                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-primary" />
                        解決したい課題
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {company.issues.map(issue => (
                            <Badge key={issue} className="bg-primary/10 text-primary hover:bg-primary/20 text-base px-3 py-1">
                                {issue}
                            </Badge>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="font-bold text-lg mb-3">会社概要</h3>
                    <Card className="p-6">
                        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                            <div>
                                <dt className="text-sm text-muted-foreground mb-1">社名</dt>
                                <dd className="font-medium">{company.name}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground mb-1">業界</dt>
                                <dd className="font-medium">{company.industry}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground mb-1">規模</dt>
                                <dd className="font-medium">{company.scale}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground mb-1">所在地</dt>
                                <dd className="font-medium">東京都渋谷区（Mock）</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground mb-1">設立</dt>
                                <dd className="font-medium">2015年（Mock）</dd>
                            </div>
                        </dl>
                    </Card>
                </section>
            </div>
        </div>
    )
}
