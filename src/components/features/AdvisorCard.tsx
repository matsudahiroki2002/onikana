import { Advisor } from "@/types"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/ui/avatar"
import { Star, MapPin, Briefcase } from "lucide-react"
import { Link } from "react-router-dom"

export function AdvisorCard({ advisor }: { advisor: Advisor }) {
    return (
        <Card className="flex flex-col h-full">
            <CardHeader className="flex flex-row gap-4 items-start space-y-0 pb-2">
                <div className="flex flex-col items-center gap-2">
                    <Avatar src={advisor.avatar} fallback={advisor.name} className="h-14 w-14 border" />
                    <div>
                        {advisor.status === "OPEN" && <Badge variant="default" className="bg-green-600 whitespace-nowrap px-2 py-0.5 text-[10px] h-5">受付中</Badge>}
                        {advisor.status === "FULL" && <Badge variant="secondary" className="whitespace-nowrap px-2 py-0.5 text-[10px] h-5">満席</Badge>}
                        {advisor.status === "PAUSED" && <Badge variant="outline" className="whitespace-nowrap px-2 py-0.5 text-[10px] h-5">休止中</Badge>}
                    </div>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                    <h3 className="font-bold text-lg leading-tight truncate mb-1">{advisor.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5em]">{advisor.title}</p>
                </div>
            </CardHeader>

            <CardContent className="flex-1 pb-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center">
                        <Star className="h-4 w-4 text-orange-400 fill-orange-400 mr-1" />
                        <span className="font-medium text-foreground">{advisor.stats.rating}</span>
                        <span className="text-xs ml-1">({advisor.stats.reviews})</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />{advisor.region}
                    </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                    {advisor.tags.slice(0, 4).map(tag => (
                        <Badge key={tag} variant="secondary" className="px-1.5 py-0 text-[10px] sm:text-xs text-muted-foreground font-normal bg-muted border-none">
                            #{tag}
                        </Badge>
                    ))}
                </div>

                <div className="space-y-1 mt-2">
                    {advisor.achievements.slice(0, 1).map((ach, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/40 p-1.5 rounded">
                            <Briefcase className="h-3 w-3 mt-0.5 shrink-0" />
                            <span className="line-clamp-1">{ach}</span>
                        </div>
                    ))}
                </div>
            </CardContent>

            <CardFooter className="pt-2">
                <Link to={`/advisors/${advisor.id}`} className="w-full">
                    <Button variant="outline" className="w-full">詳細を見る</Button>
                </Link>
            </CardFooter>
        </Card>
    )
}
