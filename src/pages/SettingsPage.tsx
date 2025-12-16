import { useApp } from "@/context/AppContext"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { UserCircle, CreditCard, RefreshCw } from "lucide-react"
import AdvisorDetailPage from "./AdvisorDetailPage"

export default function SettingsPage() {
    const { currentUserRole, toggleRole, currentMonetizationModel, toggleModel, currentUser } = useApp()

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-8">
            <h1 className="text-2xl font-bold">設定</h1>

            {/* Prototype Tools */}
            <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <RefreshCw className="h-5 w-5 text-primary" />
                        プロトタイプ設定
                    </CardTitle>
                    <CardDescription>
                        デモ用にユーザー権限や課金モデルを切り替えます
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label className="text-base">ユーザーロール</Label>
                            <p className="text-sm text-muted-foreground">現在の視点: <span className="font-bold">{currentUserRole === 'COMPANY' ? '企業担当者' : '営業顧問'}</span></p>
                        </div>
                        <Button variant={currentUserRole === 'COMPANY' ? "default" : "outline"} onClick={toggleRole}>
                            {currentUserRole === 'COMPANY' ? '顧問に切り替え' : '企業に切り替え'}
                        </Button>
                    </div>
                    <div className="border-t border-primary/10 pt-4 flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label className="text-base">課金モデル</Label>
                            <p className="text-sm text-muted-foreground">現在: <span className="font-bold">{currentMonetizationModel === 'MODEL_A' ? 'モデルA (従量課金)' : 'モデルB (月額固定)'}</span></p>
                        </div>
                        <Button variant={currentMonetizationModel === 'MODEL_A' ? "default" : "outline"} onClick={toggleModel}>
                            {currentMonetizationModel === 'MODEL_A' ? 'モデルBへ' : 'モデルAへ'}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Conditional Content based on Role */}
            {currentUserRole === 'COMPANY' ? (
                <>
                    {/* Account Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserCircle className="h-5 w-5" />
                                アカウント情報
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Company Basic */}
                            <div className="flex items-center gap-4 border-b pb-4">
                                <div className="h-16 w-16 rounded-full border bg-white flex items-center justify-center p-1 overflow-hidden">
                                    <img src={currentUser.avatar || "/companies/technova.svg"} alt="Company Logo" className="h-full w-full object-contain" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{currentUser.name || "TechNova株式会社"}</h3>
                                    <p className="text-sm text-muted-foreground">{currentUser.industry} | 従業員数 {currentUser.scale}</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 text-sm">
                                <div className="space-y-4">
                                    <h4 className="font-semibold border-b pb-1 mb-2">担当者情報</h4>
                                    <div className="grid grid-cols-[80px_1fr] gap-2 items-center">
                                        <span className="text-muted-foreground">氏名</span>
                                        <span className="font-medium">山田 太郎</span>
                                    </div>
                                    <div className="grid grid-cols-[80px_1fr] gap-2 items-center">
                                        <span className="text-muted-foreground">部署</span>
                                        <span className="font-medium">営業企画部</span>
                                    </div>
                                    <div className="grid grid-cols-[80px_1fr] gap-2 items-center">
                                        <span className="text-muted-foreground">メール</span>
                                        <span>taro.yamada@technova.co.jp</span>
                                    </div>
                                    <div className="grid grid-cols-[80px_1fr] gap-2 items-center">
                                        <span className="text-muted-foreground">電話番号</span>
                                        <span>03-1234-5678</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-semibold border-b pb-1 mb-2">企業課題・タグ</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {currentUser.issues.map(i => <Badge key={i} variant="secondary">{i}</Badge>)}
                                        <Badge variant="outline">+ タグを追加</Badge>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Plan Info (Dummy) */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="h-5 w-5" />
                                契約プラン
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-muted p-4 rounded-md text-sm">
                                <p className="font-bold mb-1">フリープラン</p>
                                <p className="text-muted-foreground">現在、課金は発生していません。</p>
                            </div>
                        </CardContent>
                    </Card>
                </>
            ) : (
                <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-4">プロフィール プレビュー</h2>
                    <div className="border rounded-lg overflow-hidden bg-background">
                        <AdvisorDetailPage advisorId="a1" />
                    </div>
                </div>
            )}
        </div>
    )
}
