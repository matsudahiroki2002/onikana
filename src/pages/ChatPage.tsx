import { useParams } from "react-router-dom"
import { useApp } from "@/context/AppContext"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Send, Video, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ChatPage() {
    const { id } = useParams()
    const { messages, requests, advisors, currentUserRole, sendMessage, updateRequestStatus, currentMonetizationModel } = useApp()
    const [inputText, setInputText] = useState("")
    const scrollRef = useRef<HTMLDivElement>(null)

    const currentRequest = requests.find(r => r.id === id)
    const conversation = messages.filter(m => m.requestId === id).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [conversation])

    if (!currentRequest) return <div>Request not found</div>

    // Fix: Ensure we correctly identify the partner's advisor data even if I am the advisor (which means I need to see the company, but for now we are just fixing the bug where partnerAdvisor was undefined).
    // Actually, if I am ADVISOR, I am chatting with a COMPANY. So partnerAdvisor is null.
    // If I am COMPANY, I am chatting with an ADVISOR. So partnerAdvisor is defined.

    // Let's make "partner" generic
    const partnerName = currentUserRole === 'COMPANY'
        ? advisors.find(a => a.id === currentRequest?.advisorId)?.name
        : "Company User" // In a real app we would have company data here

    const partnerAvatar = currentUserRole === 'COMPANY'
        ? advisors.find(a => a.id === currentRequest?.advisorId)?.avatar
        : undefined // Company avatar placeholder

    const handleSend = () => {
        if (!inputText.trim()) return
        sendMessage(currentRequest.id, inputText)
        setInputText("")
    }

    const handleScheduleZoom = () => {
        const url = "https://zoom.us/j/123456789" // Mock
        sendMessage(currentRequest.id, `Zoom URLを発行しました: ${url}`, 'ACTION')
        updateRequestStatus(currentRequest.id, 'SCHEDULED', url)
    }

    const handleComplete = () => {
        if (confirm("面談を終了とし、マッチングを確定させますか？")) {
            // Model A: Confirm Match
            // Model B: Just Finish
            const nextStatus = currentMonetizationModel === 'MODEL_A' ? 'MATCHED' : 'DONE'
            updateRequestStatus(currentRequest.id, nextStatus)
            sendMessage(currentRequest.id, "面談が完了しました。", 'SYSTEM')
        }
    }

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] max-w-5xl mx-auto w-full md:p-4">
            {/* Header */}
            <div className="bg-background border-b p-4 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <Avatar src={partnerAvatar} fallback={partnerName || "?"} />
                    <div>
                        <h2 className="font-bold">{partnerName}</h2>
                        <p className="text-xs text-muted-foreground">案件ID: {currentRequest.id}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {currentRequest.status === 'APPROVED' && (
                        <Button size="sm" variant="outline" onClick={handleScheduleZoom} className="hidden sm:flex">
                            <Video className="w-4 h-4 mr-2" /> Zoom発行
                        </Button>
                    )}
                    {(currentRequest.status === 'SCHEDULED' || currentRequest.status === 'DONE') && (
                        <Button size="sm" onClick={handleComplete} disabled={currentRequest.status !== 'SCHEDULED'}>
                            {currentMonetizationModel === 'MODEL_A' ? 'マッチング完了' : '面談完了'}
                        </Button>
                    )}
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20" ref={scrollRef}>
                {/* System Notice */}
                <div className="flex justify-center">
                    <Badge variant="outline" className="text-xs bg-background">
                        {new Date(currentRequest.createdAt).toLocaleDateString()} にリクエスト送信
                    </Badge>
                </div>

                {conversation.map(msg => {
                    const isMe = (msg.senderId === 'company' && currentUserRole === 'COMPANY') ||
                        (msg.senderId === 'advisor' && currentUserRole === 'ADVISOR')

                    if (msg.type === 'SYSTEM') {
                        return (
                            <div key={msg.id} className="flex justify-center my-4">
                                <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">{msg.content}</span>
                            </div>
                        )
                    }

                    return (
                        <div key={msg.id} className={cn("flex gap-2 max-w-[80%]", isMe ? "ml-auto flex-row-reverse" : "")}>
                            <Avatar
                                className="h-8 w-8 mt-1"
                                src={!isMe ? partnerAvatar : undefined}
                                fallback={isMe ? "Me" : "You"}
                            />
                            <div className={cn(
                                "p-3 rounded-lg text-sm whitespace-pre-wrap",
                                isMe ? "bg-primary text-primary-foreground" : "bg-white border text-foreground"
                            )}>
                                {msg.content}
                                {/* Parse Link Mock */}
                                {msg.content.includes("https://") && (
                                    <a href="#" className="block mt-2 underline opacity-90 text-xs">Zoomを開く</a>
                                )}
                            </div>
                            <span className="text-[10px] text-muted-foreground self-end">{new Date(msg.timestamp).getHours()}:{new Date(msg.timestamp).getMinutes().toString().padStart(2, '0')}</span>
                        </div>
                    )
                })}
            </div>

            {/* Input */}
            <div className="p-4 bg-background border-t">
                {currentRequest.status === 'SENT' ? (
                    <div className="text-center text-muted-foreground text-sm p-2">
                        承認されるまでメッセージは送信できません
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon"><Calendar className="h-5 w-5" /></Button>
                        <Input
                            placeholder="メッセージを入力..."
                            value={inputText}
                            onChange={e => setInputText(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                        />
                        <Button size="icon" onClick={handleSend} disabled={!inputText.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
