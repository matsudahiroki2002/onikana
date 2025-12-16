import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useApp } from "@/context/AppContext"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Advisor } from "@/types"

export function RequestModal({
    isOpen,
    onClose,
    advisor
}: {
    isOpen: boolean
    onClose: () => void
    advisor: Advisor
}) {
    const { createRequest } = useApp()
    const navigate = useNavigate()
    const [step, setStep] = useState(1)

    const [formData, setFormData] = useState({
        message: "",
        date1: "",
        date2: "",
        date3: ""
    })

    const handleSubmit = () => {
        const dates = [formData.date1, formData.date2, formData.date3].filter(Boolean)
        if (!formData.message || dates.length === 0) return

        createRequest(
            advisor.id,
            formData.message,
            dates
        )

        setStep(2) // Success
    }

    const handleClose = () => {
        onClose()
        setStep(1)
        setFormData({ message: "", date1: "", date2: "", date3: "" })
    }

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title={step === 1 ? "面談リクエスト" : ""}>
            {step === 1 ? (
                <div className="space-y-4">
                    <div className="bg-muted p-3 rounded-md text-sm">
                        <span className="font-bold">{advisor.name}</span> さんへの面談希望
                    </div>

                    <div className="space-y-2">
                        <Label>相談内容（必須）</Label>
                        <textarea
                            className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="例：新規開拓の戦略について相談したい（テンプレートを選択可能）"
                            value={formData.message}
                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                        />
                        <div className="flex gap-2 text-xs">
                            <Button variant="outline" size="sm" onClick={() => setFormData({ ...formData, message: "新規開拓の営業戦略について相談したいです。" })} type="button">新規開拓</Button>
                            <Button variant="outline" size="sm" onClick={() => setFormData({ ...formData, message: "営業組織のKPI設計について相談したいです。" })} type="button">KPI設計</Button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>希望候補日時（1つ以上必須）</Label>
                        <Input
                            placeholder="第1希望：例 12/20 10:00~12:00"
                            value={formData.date1}
                            onChange={e => setFormData({ ...formData, date1: e.target.value })}
                        />
                        <Input
                            placeholder="第2希望"
                            value={formData.date2}
                            onChange={e => setFormData({ ...formData, date2: e.target.value })}
                        />
                        <Input
                            placeholder="第3希望"
                            value={formData.date3}
                            onChange={e => setFormData({ ...formData, date3: e.target.value })}
                        />
                    </div>

                    <Button className="w-full mt-4" onClick={handleSubmit} disabled={!formData.message || !formData.date1}>
                        リクエストを送信
                    </Button>
                </div>
            ) : (
                <div className="text-center py-8">
                    <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">送信しました</h3>
                    <p className="text-muted-foreground mb-6">
                        顧問からの承認をお待ちください。<br />
                        通常24時間以内にチャットが開放されます。
                    </p>
                    <div className="flex flex-col gap-2">
                        <Button onClick={() => { handleClose(); navigate("/requests") }}>リクエスト一覧へ</Button>
                        <Button variant="ghost" onClick={handleClose}>元の画面に戻る</Button>
                    </div>
                </div>
            )}
        </Modal>
    )
}
