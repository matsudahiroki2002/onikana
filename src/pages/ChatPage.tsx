import { useParams, useNavigate } from "react-router-dom"
import { useApp } from "@/context/AppContext"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Send, Video, Calendar, MoreVertical, Search, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ChatPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { messages, requests, advisors, currentUserRole, sendMessage, updateRequestStatus, currentMonetizationModel, mock_companies } = useApp()
    const [inputText, setInputText] = useState("")
    const scrollRef = useRef<HTMLDivElement>(null)

    // Filter chat-enabled requests (Assume SENT requests can't chat yet, or maybe they can? Let's assume APPROVED+)
    const chatRequests = requests.filter(r =>
        ['APPROVED', 'SCHEDULED', 'DONE', 'MATCHED'].includes(r.status)
    ).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())

    // If we are showing a specific chat
    const currentRequest = id ? requests.find(r => r.id === id) : null
    const conversation = currentRequest
        ? messages.filter(m => m.requestId === id).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
        : []

    // Partner Info Helper
    const getPartnerInfo = (reqId: string) => {
        const req = requests.find(r => r.id === reqId)
        if (!req) return { name: "Unknown", avatar: undefined, id: "unknown" }

        if (currentUserRole === 'COMPANY') {
            const advisor = advisors.find(a => a.id === req.advisorId)
            return { name: advisor?.name || "Advisor", avatar: advisor?.avatar, id: req.advisorId }
        } else {
            // Advisor seeing Company
            const company = mock_companies.find(c => c.id === req.companyId)
            return { name: company?.name || "Company User", avatar: company?.avatar, id: req.companyId }
        }
    }

    const activePartner = currentRequest ? getPartnerInfo(currentRequest.id) : null

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [conversation, id])

    const handleSend = () => {
        if (!inputText.trim() || !currentRequest) return
        sendMessage(currentRequest.id, inputText)
        setInputText("")
    }

    const handleScheduleZoom = () => {
        if (!currentRequest) return
        const url = "https://zoom.us/j/123456789" // Mock
        sendMessage(currentRequest.id, `Zoom URLを発行しました: ${url}`, 'ACTION')
        updateRequestStatus(currentRequest.id, 'SCHEDULED', url)
    }

    const handleComplete = () => {
        if (!currentRequest) return
        if (confirm("面談を終了とし、マッチングを確定させますか？")) {
            const nextStatus = currentMonetizationModel === 'MODEL_A' ? 'MATCHED' : 'DONE'
            updateRequestStatus(currentRequest.id, nextStatus)
            sendMessage(currentRequest.id, "面談が完了しました。", 'SYSTEM')
        }
    }

    // --- RENDER ---

    return (
        <div className="flex h-[calc(100vh-4rem)] max-w-6xl mx-auto w-full md:p-6 gap-6">
            {/* Sidebar (Chat List) */}
            <aside className={cn(
                "w-full md:w-80 flex flex-col bg-card/80 backdrop-blur-md md:rounded-2xl border border-border/50 shadow-float overflow-hidden transition-all",
                id ? "hidden md:flex" : "flex" // Hide on mobile if chat open
            )}>
                <div className="p-4 border-b border-border/40">
                    <h2 className="font-bold text-xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">メッセージ</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="検索..." className="pl-9 h-10 rounded-xl bg-background/50 border-input/50" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {chatRequests.length === 0 && (
                        <div className="text-center text-muted-foreground text-sm py-10">
                            チャット可能な相手がいません
                        </div>
                    )}
                    {chatRequests.map(req => {
                        const info = getPartnerInfo(req.id)
                        const lastMsg = messages.filter(m => m.requestId === req.id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0]
                        const isActive = req.id === id

                        return (
                            <div
                                key={req.id}
                                onClick={() => navigate(`/messages/${req.id}`)}
                                className={cn(
                                    "flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-accent/50",
                                    isActive ? "bg-accent shadow-sm" : ""
                                )}
                            >
                                <div className="relative">
                                    <Avatar src={info.avatar} fallback={info.name?.slice(0, 1)} className="h-12 w-12 border-2 border-background shadow-sm" />
                                    {/* Online indicator mock */}
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-0.5">
                                        <h3 className="font-bold text-sm truncate">{info.name}</h3>
                                        <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                                            {lastMsg ? new Date(lastMsg.timestamp).toLocaleDateString() : ""}
                                        </span>
                                    </div>
                                    <p className={cn(
                                        "text-xs truncate",
                                        isActive ? "text-primary font-medium" : "text-muted-foreground"
                                    )}>
                                        {lastMsg ? lastMsg.content : "会話を始めましょう"}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </aside>

            {/* Main Chat Area */}
            <main className={cn(
                "flex-1 flex flex-col bg-card/80 backdrop-blur-md md:rounded-2xl border border-border/50 shadow-float overflow-hidden",
                !id ? "hidden md:flex" : "flex" // Hide on mobile if list list open
            )}>
                {currentRequest ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 flex items-center justify-between px-4 border-b border-border/40 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <Button variant="ghost" size="icon" className="md:hidden -ml-2 rounded-full" onClick={() => navigate('/messages')}>
                                    <ArrowLeft className="h-5 w-5" />
                                </Button>
                                <Avatar src={activePartner?.avatar} fallback={activePartner?.name?.slice(0, 1)} className="h-10 w-10 border shadow-sm" />
                                <div>
                                    <h2 className="font-bold text-sm md:text-base">{activePartner?.name}</h2>
                                    <div className="flex items-center gap-2">
                                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                                        <span className="text-xs text-muted-foreground">オンライン</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {/* Actions */}
                                {currentRequest.status === 'APPROVED' && (
                                    <Button size="sm" variant="outline" onClick={handleScheduleZoom} className="hidden sm:flex rounded-full text-xs h-8">
                                        <Video className="w-3 h-3 mr-1.5" /> Zoom発行
                                    </Button>
                                )}
                                {(currentRequest.status === 'SCHEDULED' || currentRequest.status === 'DONE') && (
                                    <Button size="sm" onClick={handleComplete} disabled={currentRequest.status !== 'SCHEDULED'} className="rounded-full text-xs h-8">
                                        {currentMonetizationModel === 'MODEL_A' ? 'マッチング完了' : '面談完了'}
                                    </Button>
                                )}
                                <Button variant="ghost" size="icon" className="rounded-full">
                                    <MoreVertical className="h-5 w-5 text-muted-foreground" />
                                </Button>
                            </div>
                        </div>

                        {/* Messages Scroll Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gradient-to-br from-muted/20 to-transparent" ref={scrollRef}>
                            <div className="flex justify-center py-4">
                                <Badge variant="outline" className="text-xs bg-background/50 border-primary/20 text-muted-foreground shadow-sm px-3 py-1">
                                    {new Date(currentRequest.createdAt).toLocaleDateString()} にマッチングしました
                                </Badge>
                            </div>

                            {conversation.map(msg => {
                                const isMe = (msg.senderId === 'company' && currentUserRole === 'COMPANY') ||
                                    (msg.senderId === 'advisor' && currentUserRole === 'ADVISOR')

                                if (msg.type === 'SYSTEM') {
                                    return (
                                        <div key={msg.id} className="flex justify-center my-4">
                                            <span className="text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">{msg.content}</span>
                                        </div>
                                    )
                                }

                                return (
                                    <div key={msg.id} className={cn("flex gap-3 max-w-[85%] md:max-w-[70%]", isMe ? "ml-auto flex-row-reverse" : "")}>
                                        <Avatar
                                            className="h-8 w-8 mt-1 border shadow-xs"
                                            src={!isMe ? activePartner?.avatar : undefined}
                                            fallback={!isMe ? activePartner?.name?.slice(0, 1) : "Me"}
                                        />
                                        <div className={cn(
                                            "group relative p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm transition-all",
                                            isMe
                                                ? "bg-primary text-primary-foreground rounded-tr-sm hover:shadow-md"
                                                : "bg-white dark:bg-card border border-border/50 text-foreground rounded-tl-sm hover:shadow-md"
                                        )}>
                                            {msg.content}
                                            {msg.content.includes("https://") && (
                                                <a href="#" className="flex items-center gap-2 mt-3 p-2 rounded-lg bg-background/20 backdrop-blur-sm border border-white/20 hover:bg-background/30 transition-colors">
                                                    <Video className="h-4 w-4" />
                                                    <span className="underline opacity-90 text-xs">Zoomミーティングに参加</span>
                                                </a>
                                            )}
                                            <span className={cn(
                                                "absolute bottom-0 text-[10px] opacity-0 group-hover:opacity-70 transition-opacity mb-1 mx-2",
                                                isMe ? "-left-12 text-foreground" : "-right-12 text-muted-foreground"
                                            )}>
                                                {new Date(msg.timestamp).getHours()}:{new Date(msg.timestamp).getMinutes().toString().padStart(2, '0')}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-background/50 backdrop-blur-sm border-t border-border/40">
                            <div className="flex gap-2 items-end bg-card border border-border/50 p-2 rounded-[24px] shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:shadow-md transition-all">
                                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 h-10 w-10 shrink-0 mb-0.5">
                                    <Calendar className="h-5 w-5" />
                                </Button>
                                <Input
                                    placeholder="メッセージを入力..."
                                    value={inputText}
                                    onChange={e => setInputText(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                                    className="border-none bg-transparent focus-visible:ring-0 focus-visible:bg-transparent px-2 h-auto py-3 max-h-32 resize-none shadow-none text-base"
                                />
                                <Button
                                    size="icon"
                                    onClick={handleSend}
                                    disabled={!inputText.trim()}
                                    className={cn(
                                        "rounded-full h-10 w-10 shrink-0 mb-0.5 transition-all duration-300",
                                        inputText.trim() ? "bg-primary shadow-glow hover:translate-y-[-2px]" : "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    /* Placeholder for no chat selected */
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 bg-gradient-to-br from-card to-muted/20">
                        <div className="h-20 w-20 bg-primary/5 rounded-full flex items-center justify-center mb-6 animate-float">
                            <Send className="h-8 w-8 text-primary/40 ml-1" />
                        </div>
                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">チャットを選択</h3>
                        <p className="text-sm mt-2 max-w-xs text-center opacity-80">
                            左側のリストからメッセージを選択して、<br />会話を開始してください。
                        </p>
                    </div>
                )}
            </main>
        </div>
    )
}
