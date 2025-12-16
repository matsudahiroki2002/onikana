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
    { id: "c1", name: "TechNova株式会社", industry: "SaaS", scale: "30名", issues: ["新規開拓", "組織化"], avatar: "/companies/technova.svg" },
    { id: "c2", name: "グローバル製造有限会社", industry: "製造", scale: "150名", issues: ["DX推進", "海外展開"], avatar: "/companies/global_mfg.svg" },
    { id: "c3", name: "Future Finance", industry: "金融", scale: "500名", issues: ["エンタープライズ開拓"], avatar: "/companies/future_finance.svg" },
    { id: "c4", name: "MediCare Systems", industry: "医療", scale: "80名", issues: ["病院開拓"], avatar: "/companies/medicare.svg" },
    { id: "c5", name: "BuildTech Japan", industry: "建設", scale: "200名", issues: ["代理店構築"], avatar: "/companies/buildtech.svg" }
]

export const MOCK_REQUESTS: Request[] = [
    // req1: SENT (Pending) - Company (c2) -> Advisor A8 (Kobayashi)
    // Changed advisor from a1 to a8. Changed company to c2 for variety.
    {
        id: "req1",
        advisorId: "a8",
        companyId: "c2",
        status: "SENT",
        message: "建設業界のDXについて、現場への導入障壁をどう乗り越えるか相談したいです。",
        dates: ["12/20 10:00", "12/21 14:00"],
        createdAt: "2024-12-14T10:00:00",
        updatedAt: "2024-12-14T10:00:00"
    },
    // req2: APPROVED (Active Chat) - Company (c1) -> Advisor A2 (Tanaka)
    {
        id: "req2",
        advisorId: "a2",
        companyId: "c1",
        status: "APPROVED",
        message: "エンタープライズ向けの戦略について知見をお借りしたいです。",
        dates: ["12/22 13:00"],
        createdAt: "2024-12-13T10:00:00",
        updatedAt: "2024-12-13T15:00:00"
    },
    // req3: SCHEDULED (Active Zoom) - Company (c3) -> Advisor A5 (Mary)
    // Changed company to c3
    {
        id: "req3",
        advisorId: "a5",
        companyId: "c3",
        status: "SCHEDULED",
        message: "北米市場への展開について、金融業界の観点からご相談です。",
        dates: ["12/25 09:00"],
        zoomUrl: "https://zoom.us/j/123456789",
        createdAt: "2024-12-12T09:00:00",
        updatedAt: "2024-12-12T18:00:00"
    },
    // req4: DONE (History) - Company (c4) -> Advisor A7 (Watanabe)
    // Changed company to c4
    {
        id: "req4",
        advisorId: "a7",
        companyId: "c4",
        status: "DONE",
        message: "CS組織のKPI設定について、30分ほど壁打ちさせてください。",
        dates: [],
        createdAt: "2024-12-01T10:00:00",
        updatedAt: "2024-12-05T11:00:00"
    },
    // req5: MATCHED (Success) - Company (c5) -> Advisor A3 (Yamamoto)
    // Changed company to c5
    {
        id: "req5",
        advisorId: "a3",
        companyId: "c5",
        status: "MATCHED",
        message: "Salesforce導入支援のプロジェクトをお願いしたいです。",
        dates: [],
        createdAt: "2024-11-15T10:00:00",
        updatedAt: "2024-11-20T14:00:00"
    }
]

export const MOCK_MESSAGES: Message[] = [
    // req2 Chat
    { id: "m1", requestId: "req2", senderId: 'company', content: "承認ありがとうございます！日程の日程調整をお願いできますでしょうか。", type: "TEXT", timestamp: "2024-12-13T15:05:00" },
    { id: "m2", requestId: "req2", senderId: 'advisor', content: "ご連絡ありがとうございます。12/22 13:00で大丈夫です。よろしくお願いします。", type: "TEXT", timestamp: "2024-12-13T15:10:00" },
    { id: "m2_2", requestId: "req2", senderId: 'company', content: "承知いたしました。当日は資料を用意しておきます。", type: "TEXT", timestamp: "2024-12-13T15:15:00" },

    // req3 Chat (Scheduled)
    { id: "m3", requestId: "req3", senderId: 'company', content: "初めまして。北米展開の件、ぜひお話聞かせてください。", type: "TEXT", timestamp: "2024-12-12T09:05:00" },
    { id: "m4", requestId: "req3", senderId: 'advisor', content: "もちろんです！まずは現状のプロダクトについて教えていただけますか？", type: "TEXT", timestamp: "2024-12-12T09:30:00" },
    { id: "m5", requestId: "req3", senderId: 'company', content: "（資料送付）こちらになります。", type: "TEXT", timestamp: "2024-12-12T10:00:00" },
    { id: "m6", requestId: "req3", senderId: 'advisor', content: "拝見しました。非常に面白いですね。では面談日程ですが、来週はいかがでしょうか？", type: "TEXT", timestamp: "2024-12-12T12:00:00" },
    { id: "m7", requestId: "req3", senderId: 'company', content: "25日の午前中などいかがでしょう？", type: "TEXT", timestamp: "2024-12-12T13:00:00" },
    { id: "m8", requestId: "req3", senderId: 'advisor', content: "Zoom URLを発行しました: https://zoom.us/j/123456789", type: "ACTION", timestamp: "2024-12-12T18:00:00" },

    // req4 Chat (Done)
    { id: "m9", requestId: "req4", senderId: 'company', content: "本日はありがとうございました！大変参考になりました。", type: "TEXT", timestamp: "2024-12-05T11:00:00" },
    { id: "m10", requestId: "req4", senderId: 'advisor', content: "こちらこそありがとうございました。また何かあればいつでもご相談ください。", type: "TEXT", timestamp: "2024-12-05T11:05:00" },

    // req5 Chat (Matched)
    { id: "m11", requestId: "req5", senderId: 'advisor', content: "それでは、正式にプロジェクト開始ということでよろしくお願いします。", type: "TEXT", timestamp: "2024-11-20T14:00:00" },
    { id: "m12", requestId: "req5", senderId: 'company', content: "はい！これから半年間、伴走よろしくお願いいたします。", type: "TEXT", timestamp: "2024-11-20T14:05:00" }
]
