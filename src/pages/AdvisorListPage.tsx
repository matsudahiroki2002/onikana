import { useState, useEffect } from "react"
import { useApp } from "@/context/AppContext"
import { AdvisorCard } from "@/components/features/AdvisorCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AdvisorListPage() {
    const { searchResults, searchAdvisors } = useApp()
    const [keyword, setKeyword] = useState("")
    const [selectedRegion, setSelectedRegion] = useState("指定なし")
    const [selectedStatus, setSelectedStatus] = useState("ALL")
    const [isFilterOpen, setIsFilterOpen] = useState(false) // Mobile

    // Debounce search/filter
    useEffect(() => {
        const timer = setTimeout(() => {
            searchAdvisors({ keyword, region: selectedRegion, status: selectedStatus })
        }, 300)
        return () => clearTimeout(timer)
    }, [keyword, selectedRegion, selectedStatus])

    const clearFilters = () => {
        setKeyword("")
        setSelectedRegion("指定なし")
        setSelectedStatus("ALL")
    }

    return (
        <div className="flex flex-col md:flex-row h-full min-h-[calc(100vh-3.5rem)]">
            {/* Mobile Filter Toggle */}
            <div className="md:hidden p-4 border-b flex gap-2 sticky top-[3.5rem] bg-background z-20">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="キーワード検索..."
                        className="pl-8"
                        value={keyword}
                        onChange={e => setKeyword(e.target.value)}
                    />
                </div>
                <Button variant="outline" size="icon" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                    <SlidersHorizontal className="h-4 w-4" />
                </Button>
            </div>

            {/* Filters Sidebar */}
            <aside className={cn(
                "w-full md:w-64 border-r bg-card p-4 overflow-y-auto fixed inset-0 z-50 md:sticky md:top-0 md:h-screen transition-transform duration-200 ease-in-out md:translate-x-0 md:block",
                isFilterOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            )}>
                <div className="flex justify-between items-center mb-6 md:hidden">
                    <h2 className="font-bold">絞り込み</h2>
                    <Button variant="ghost" size="icon" onClick={() => setIsFilterOpen(false)}><X className="h-4 w-4" /></Button>
                </div>

                <div className="space-y-6">
                    <div className="hidden md:block">
                        <h3 className="text-sm font-medium mb-2">キーワード</h3>
                        <Input
                            placeholder="名前、タグ、紹介先..."
                            value={keyword}
                            onChange={e => setKeyword(e.target.value)}
                        />
                    </div>

                    <div>
                        <h3 className="text-sm font-medium mb-2">地域</h3>
                        <select
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={selectedRegion}
                            onChange={e => setSelectedRegion(e.target.value)}
                        >
                            <option value="指定なし">指定なし</option>
                            <option value="全国">全国</option>
                            <option value="関東">関東</option>
                            <option value="関西">関西</option>
                            <option value="リモート">リモート</option>
                        </select>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium mb-2">ステータス</h3>
                        <div className="space-y-2">
                            {['ALL', 'OPEN', 'FULL', 'PAUSED'].map(s => (
                                <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="status"
                                        checked={selectedStatus === s}
                                        onChange={() => setSelectedStatus(s)}
                                        className="accent-primary"
                                    />
                                    {s === 'ALL' ? 'すべて' : s}
                                </label>
                            ))}
                        </div>
                    </div>

                    <Button variant="outline" className="w-full" onClick={clearFilters}>
                        条件をクリア
                    </Button>
                </div>
            </aside>

            {/* Results */}
            <div className="flex-1 p-4 md:p-8 bg-muted/10">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-bold text-lg">{searchResults.length} 名の顧問が見つかりました</h2>
                    <select className="text-sm border-none bg-transparent font-medium">
                        <option>おすすめ順</option>
                        <option>新着順</option>
                        <option>評価が高い順</option>
                    </select>
                </div>

                {searchResults.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        <p>条件に一致する顧問が見つかりませんでした。</p>
                        <Button variant="link" onClick={clearFilters}>条件をクリアする</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {searchResults.map(advisor => (
                            <AdvisorCard key={advisor.id} advisor={advisor} />
                        ))}
                    </div>
                )}
            </div>

            {/* Mobile Overlay */}
            {isFilterOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsFilterOpen(false)} />
            )}
        </div>
    )
}
