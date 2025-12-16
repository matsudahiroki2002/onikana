import { Advisor, Company, Request, Message } from "@/types"

export const MOCK_ADVISORS: Advisor[] = [
    {
        id: "a1",
        name: "佐藤 健一",
        title: "元大手SaaS 営業部長 / 営業組織立ち上げのプロ",
        avatar: "/advisors/male1.png",
        tags: ["新規開拓", "The Model", "SaaS", "シリーズA"],
        region: "関東 / リモート",
        status: "OPEN",
        stats: { rating: 4.8, reviews: 12, deals: 5 },
        bio: "キーエンスでトップセールスを経て、SaaSスタートアップ2社の営業責任者を歴任。0→1の組織立ち上げとKPI設計が得意です。",
        strengths: ["1ヶ月でのインサイドセールス立ち上げ", "再現性のある商談スクリプト作成", "マネージャー育成"],
        achievements: ["株式会社A：受注率15%→30%改善", "株式会社B：シリーズA調達時の事業計画策定支援"],
        pricing: "月額 20万円〜",
        availableCompanies: [
            { name: "某メガバンク", category: "金融", reason: "元同僚が役員" },
            { name: "大手製造業C社", category: "製造", reason: "過去の取引先" }
        ],
        reviews: [
            { id: "r1", author: "株式会社X", rating: 5, comment: "非常に具体的で実践的なアドバイスでした。", date: "2024-01-10" }
        ]
    },
    {
        id: "a2",
        name: "田中 美咲",
        title: "エンタープライズ開拓のスペシャリスト",
        avatar: "/advisors/female1.png",
        tags: ["エンタープライズ", "ABM", "製造業", "金融"],
        region: "全国",
        status: "OPEN",
        stats: { rating: 4.9, reviews: 8, deals: 3 },
        bio: "外資系ITベンダーで金融・製造業界の大手顧客を担当。ABM（アカウントベース）戦略の立案から実行まで伴走します。",
        strengths: ["LTV 1000万以上の商談創出", "役員クラスへのアプローチ", "パートナーシップ構築"],
        achievements: ["大手通信D社：3ヶ月でPoC獲得", "金融系E社：全社導入プロジェクト推進"],
        pricing: "月額 30万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a3",
        name: "山本 大輔",
        title: "IS/FS完全分業体制の構築請負人",
        avatar: "/advisors/male2.png",
        tags: ["インサイドセールス", "ツール導入", "SFA/CRM"],
        region: "関東",
        status: "FULL",
        stats: { rating: 4.5, reviews: 20, deals: 10 },
        bio: "Salesforce導入支援とIS組織の垂直立ち上げが得意。MAツールの運用設計までカバーします。",
        strengths: ["Salesforce設計", "MAシナリオ作成", "コールセンター立ち上げ"],
        achievements: [],
        pricing: "月額 15万円〜",
        availableCompanies: [],
        reviews: []
    },
    // ... more generated as requested (showing 3 for brevity in file tool, but I will expand to 10 in full content)
    {
        id: "a4",
        name: "鈴木 一郎",
        title: "代理店網構築のプロフェッショナル",
        avatar: "/advisors/male1.png",
        tags: ["代理店開拓", "チャネルセールス", "地方創生"],
        region: "全国",
        status: "PAUSED",
        stats: { rating: 4.0, reviews: 5, deals: 2 },
        bio: "全国の商工会議所や地銀とのネットワークを活用し、代理店網を一気に拡大させます。",
        strengths: ["代理店スキーム構築", "勉強会運営"],
        achievements: [],
        pricing: "月額 25万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a5",
        name: "高橋 メアリー",
        title: "グローバル展開支援 / 英語商談対応",
        avatar: "/advisors/female2.png",
        tags: ["海外展開", "英語商談", "SaaS"],
        region: "リモート",
        status: "OPEN",
        stats: { rating: 5.0, reviews: 3, deals: 1 },
        bio: "シリコンバレーでの営業経験あり。北米市場へのローンチをお手伝いします。",
        strengths: ["英語ピッチ", "現地パートナー開拓"],
        achievements: [],
        pricing: "要相談",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a6",
        name: "伊藤 淳",
        title: "リテール営業 / 店舗DX顧問",
        avatar: "/advisors/male2.png",
        tags: ["リテール", "店舗DX", "POS"],
        region: "関西",
        status: "OPEN",
        stats: { rating: 4.2, reviews: 15, deals: 4 },
        bio: "大手流通グループ出身。店舗オペレーションとDXを融合させた提案が得意です。",
        strengths: ["現場研修", "DXツール定着"],
        achievements: [],
        pricing: "月額 10万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a7",
        name: "渡辺 智子",
        title: "カスタマーサクセス(CS)立ち上げ支援",
        avatar: "/advisors/female1.png",
        tags: ["CS", "チャーン防止", "アップセル"],
        region: "関東",
        status: "OPEN",
        stats: { rating: 4.7, reviews: 9, deals: 6 },
        bio: "売った後の顧客体験を最大化し、LTVを向上させるCS組織を作ります。",
        strengths: ["オンボーディング設計", "ヘルススコア策定"],
        achievements: [],
        pricing: "月額 15万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a8",
        name: "小林 剛",
        title: "建設業界特化の営業顧問",
        avatar: "/advisors/male1.png",
        tags: ["建設", "不動産", "人脈"],
        region: "関東/中部",
        status: "FULL",
        stats: { rating: 4.6, reviews: 4, deals: 3 },
        bio: "ゼネコン・サブコンへの太いパイプあり。建設DXツールの導入支援実績多数。",
        strengths: ["業界慣習の理解", "キーマン紹介"],
        achievements: [],
        pricing: "月額 30万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a9",
        name: "中村 裕子",
        title: "医療・ヘルスケア領域の営業支援",
        avatar: "/advisors/female2.png",
        tags: ["医療", "病院開拓", "メディカル"],
        region: "全国",
        status: "OPEN",
        stats: { rating: 4.8, reviews: 6, deals: 2 },
        bio: "製薬MR出身。病院・クリニックへのアプローチ戦略を立案します。",
        strengths: ["院長アプローチ", "学会活用"],
        achievements: [],
        pricing: "月額 20万円〜",
        availableCompanies: [],
        reviews: []
    },
    {
        id: "a10",
        name: "加藤 達也",
        title: "元上場企業役員 / 経営営業",
        avatar: "/advisors/male2.png",
        tags: ["経営戦略", "IPO準備", "トップセールス"],
        region: "東京",
        status: "PAUSED",
        stats: { rating: 5.0, reviews: 2, deals: 0 },
        bio: "上場企業の営業本部長経験を活かし、経営視点での営業戦略をご提案します。",
        strengths: ["IR資料作成", "予実管理"],
        achievements: [],
        pricing: "月額 50万円〜",
        availableCompanies: [],
        reviews: []
    }
]

export const MOCK_COMPANIES: Company[] = [
    { id: "c1", name: "TechNova株式会社", industry: "SaaS", scale: "30名", issues: ["新規開拓", "組織化"] },
    { id: "c2", name: "グローバル製造有限会社", industry: "製造", scale: "150名", issues: ["DX推進", "海外展開"] },
    { id: "c3", name: "Future Finance", industry: "金融", scale: "500名", issues: ["エンタープライズ開拓"] },
    { id: "c4", name: "MediCare Systems", industry: "医療", scale: "80名", issues: ["病院開拓"] },
    { id: "c5", name: "BuildTech Japan", industry: "建設", scale: "200名", issues: ["代理店構築"] }
]

export const MOCK_REQUESTS: Request[] = [
    // Pre-populated requests for demo
    {
        id: "req1",
        advisorId: "a1",
        companyId: "c1", // Current user
        status: "SENT",
        message: "新規開拓の体制について相談させてください。",
        dates: ["12/20 10:00", "12/21 14:00"],
        createdAt: "2024-12-14T10:00:00",
        updatedAt: "2024-12-14T10:00:00"
    },
    {
        id: "req2",
        advisorId: "a2",
        companyId: "c1",
        status: "APPROVED",
        message: "エンタープライズ向けの戦略について。",
        dates: ["12/22 13:00"],
        createdAt: "2024-12-13T10:00:00",
        updatedAt: "2024-12-13T15:00:00"
    }
]

export const MOCK_MESSAGES: Message[] = [
    { id: "m1", requestId: "req2", senderId: 'company', content: "承認ありがとうございます！日程の候補を送ります。", type: "TEXT", timestamp: "2024-12-13T15:05:00" },
    { id: "m2", requestId: "req2", senderId: 'advisor', content: "ご連絡ありがとうございます。12/22 13:00で大丈夫です。", type: "TEXT", timestamp: "2024-12-13T15:10:00" }
]
