import { Link, Outlet, useLocation } from "react-router-dom"
import { Search, MessageSquare, Briefcase, Settings, UserCircle, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NavItem = ({ to, icon: Icon, label, isActive }: { to: string; icon: any; label: string; isActive: boolean }) => (
    <Link
        to={to}
        className={cn(
            "flex flex-col items-center justify-center p-2 text-xs font-medium transition-colors hover:text-primary md:flex-row md:gap-2 md:text-sm md:p-3 md:justify-start md:w-full md:rounded-full md:hover:bg-accent",
            isActive ? "text-primary md:bg-accent" : "text-muted-foreground"
        )}
    >
        <Icon className="h-5 w-5 md:h-4 md:w-4" />
        <span>{label}</span>
    </Link>
)

import { useApp } from "@/context/AppContext"

export function AppLayout() {
    const { currentUserRole } = useApp()
    const location = useLocation()
    const path = location.pathname

    return (
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-accent/10 to-secondary/10 md:flex-row font-sans text-foreground">
            {/* Mobile Header - Glassmorphic */}
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/40 bg-background/80 backdrop-blur-md px-6 md:hidden shadow-sm transition-all duration-300">
                <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">Onikana</Link>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors"><Bell className="h-5 w-5" /></Button>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors"><UserCircle className="h-5 w-5" /></Button>
                </div>
            </header>

            {/* Sidebar (Desktop) / Bottom Nav (Mobile) */}
            <aside className="fixed bottom-0 z-40 flex w-full border-t border-border/40 bg-card/80 backdrop-blur-xl px-4 py-2 md:sticky md:top-0 md:h-screen md:w-72 md:border-r md:border-t-0 md:px-6 md:py-8 md:flex-col md:justify-between shadow-float transition-all duration-300">
                <div className="hidden md:block">
                    <div className="mb-10 px-2">
                        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 tracking-tight">Onikana</Link>
                    </div>
                    <nav className="space-y-2">
                        {currentUserRole === 'COMPANY' ? (
                            <>
                                <NavItem to="/" icon={Search} label="探す" isActive={path === "/" || path.startsWith("/advisors")} />
                                <NavItem to="/requests" icon={Briefcase} label="リクエスト" isActive={path.startsWith("/requests")} />
                                <NavItem to="/messages" icon={MessageSquare} label="チャット" isActive={path.startsWith("/messages")} />
                            </>
                        ) : (
                            <>
                                <NavItem to="/requests" icon={Briefcase} label="案件リクエスト" isActive={path.startsWith("/requests")} />
                                <NavItem to="/messages" icon={MessageSquare} label="チャット" isActive={path.startsWith("/messages")} />
                            </>
                        )}
                    </nav>
                </div>

                {/* Mobile Nav Links */}
                <div className="flex w-full justify-around md:hidden">
                    {currentUserRole === 'COMPANY' ? (
                        <>
                            <NavItem to="/" icon={Search} label="探す" isActive={path === "/" || path.startsWith("/advisors")} />
                            <NavItem to="/requests" icon={Briefcase} label="案件" isActive={path.startsWith("/requests")} />
                            <NavItem to="/messages" icon={MessageSquare} label="チャット" isActive={path.startsWith("/messages")} />
                            <NavItem to="/settings" icon={Settings} label="設定" isActive={path.startsWith("/settings")} />
                        </>
                    ) : (
                        <>
                            <NavItem to="/requests" icon={Briefcase} label="案件" isActive={path.startsWith("/requests")} />
                            <NavItem to="/messages" icon={MessageSquare} label="チャット" isActive={path.startsWith("/messages")} />
                            <NavItem to="/settings" icon={Settings} label="設定" isActive={path.startsWith("/settings")} />
                        </>
                    )}
                </div>

                {/* Desktop Bottom */}
                <div className="hidden md:block space-y-2">
                    <NavItem to="/settings" icon={Settings} label="設定" isActive={path.startsWith("/settings")} />
                    <div className="px-4 py-4 mt-6 border-t border-border/40">
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                                <UserCircle className="h-6 w-6" />
                            </div>
                            <div className="text-sm">
                                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{currentUserRole === 'COMPANY' ? "山田 太郎" : "佐藤 健一"}</p>
                                <p className="text-muted-foreground text-xs">{currentUserRole === 'COMPANY' ? "TechNova株式会社" : "営業顧問"}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto pb-20 md:pb-0 px-4 py-4 md:px-8 md:py-8 scroll-smooth">
                <Outlet />
            </main>
        </div>
    )
}
