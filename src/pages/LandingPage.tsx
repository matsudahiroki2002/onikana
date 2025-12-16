import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, UserCheck, Calendar } from "lucide-react"
import { Link, Navigate } from "react-router-dom"
import { useApp } from "@/context/AppContext"

export default function LandingPage() {
    const { currentUserRole } = useApp()

    if (currentUserRole === 'ADVISOR') {
        return <Navigate to="/requests" replace />
    }

    return (
        <div className="flex flex-col">
            {/* Hero */}
            <section className="bg-gradient-to-b from-primary/10 via-accent/5 to-background py-24 px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-600 to-purple-600 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    経験豊富な営業顧問と<br className="md:hidden" />最短で出会う
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                    新規開拓、営業組織の立ち上げ、エンタープライズ攻略。<br />
                    あなたの課題を解決できるプロフェッショナルがここに見つかります。
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/advisors">
                        <Button size="lg" className="h-14 px-10 text-lg shadow-glow hover:shadow-glow-lg transition-all">
                            <Search className="mr-2 h-5 w-5" /> 顧問を探す
                        </Button>
                    </Link>
                    <Button variant="outline" size="lg" className="h-14 px-10 text-lg border-primary/20 bg-background/50 backdrop-blur-sm">
                        サービスについて
                    </Button>
                </div>
            </section>

            {/* Flow */}
            <section className="py-20 px-4 max-w-6xl mx-auto w-full">
                <h2 className="text-3xl font-bold text-center mb-16 tracking-tight">ご利用の流れ</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="p-8 text-center border-none bg-gradient-to-b from-card to-background/50 backdrop-blur-sm">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl rotate-3 flex items-center justify-center mb-6 text-primary shadow-inner">
                            <Search className="h-8 w-8 -rotate-3" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">1. 顧問を探す</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            得意領域や業界から、あなたの課題にマッチする顧問を検索します。
                        </p>
                    </Card>
                    <Card className="p-8 text-center border-none bg-gradient-to-b from-card to-background/50 backdrop-blur-sm">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl rotate-3 flex items-center justify-center mb-6 text-primary shadow-inner">
                            <Calendar className="h-8 w-8 -rotate-3" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">2. 面談をリクエスト</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            気になる顧問に面談を申し込みます。日程調整もチャットでスムーズに。
                        </p>
                    </Card>
                    <Card className="p-8 text-center border-none bg-gradient-to-b from-card to-background/50 backdrop-blur-sm">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl rotate-3 flex items-center justify-center mb-6 text-primary shadow-inner">
                            <UserCheck className="h-8 w-8 -rotate-3" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">3. マッチング成立</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            面談後、双方が合意すればマッチング成立。支援がスタートします。
                        </p>
                    </Card>
                </div>
            </section>
        </div>
    )
}
