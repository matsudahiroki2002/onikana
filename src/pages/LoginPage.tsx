import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Link } from "react-router-dom"

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
            <Card className="max-w-md w-full">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-primary">Onikana</CardTitle>
                    <CardDescription>営業顧問マッチングプラットフォーム</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Input placeholder="メールアドレス" type="email" defaultValue="demo@example.com" />
                        <Input placeholder="パスワード" type="password" defaultValue="password" />
                    </div>
                    <Link to="/">
                        <Button className="w-full">ログイン</Button>
                    </Link>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">または</span>
                        </div>
                    </div>
                    <Link to="/">
                        <Button variant="outline" className="w-full">Googleでログイン</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}
