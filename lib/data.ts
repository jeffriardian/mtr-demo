export type Broker = {
  id: number
  rank: number
  name: string
  slug: string
  logo: string
  logoColor: string
  tags: string[]
  licenses: string[]
  score: number
  scoreLabel: string
  founded: number
  spread: string
  minDeposit: string
  leverage: string
  instruments: string
  rating: number
  reviewCount: number
  bonus: string | null
  topPick: boolean
  rankColor: 'gold' | 'silver' | 'bronze'
  isExclusive: boolean
  description: string
}

export const brokers: Broker[] = [
  {
    id: 1, rank: 1, name: 'AvaTrade', slug: 'avatrade', logo: 'AT', logoColor: '#1a2a6c',
    tags: ['MM', 'STP'], licenses: ['ASIC', 'FSA', 'FSCA', 'CBI'], score: 9.1,
    scoreLabel: 'EXCELLENT', founded: 2006, spread: '0.9 Pips', minDeposit: '$100',
    leverage: '1:400', instruments: '1,250+', rating: 4.7, reviewCount: 1823,
    bonus: null, topPick: true, rankColor: 'gold', isExclusive: true,
    description: 'AvaTrade is a globally regulated broker offering a wide range of instruments.',
  },
  {
    id: 2, rank: 2, name: 'Vantage', slug: 'vantage', logo: 'V', logoColor: '#d62b2b',
    tags: ['STP', 'NDD', 'RAW ECN'], licenses: ['FCA', 'ASIC', 'VFSC', 'FSC', 'FSCA', 'CIMA'],
    score: 9.0, scoreLabel: 'EXCELLENT', founded: 2009, spread: '0.0 pips', minDeposit: '$50',
    leverage: '1:1000', instruments: '1,000+', rating: 4.6, reviewCount: 1256,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: true,
    description: 'Vantage is a multi-asset broker offering traders access to a nimble and powerful service.',
  },
  {
    id: 3, rank: 3, name: 'NAGA', slug: 'naga', logo: 'N', logoColor: '#ff4444',
    tags: ['MM', 'OPTIONS'], licenses: ['FCA', 'CYSEC'], score: 8.8,
    scoreLabel: 'VERY GOOD', founded: 2015, spread: '0.6 pips', minDeposit: '$10',
    leverage: '1:1000', instruments: '1,000+', rating: 4.5, reviewCount: 982,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'NAGA is a social trading platform with copy trading features.',
  },
  {
    id: 4, rank: 4, name: 'IC Markets', slug: 'ic-markets', logo: 'IC', logoColor: '#0066cc',
    tags: ['ECN', 'STP'], licenses: ['ASIC', 'CySEC', 'FSA'], score: 8.7,
    scoreLabel: 'VERY GOOD', founded: 2007, spread: '0.0 pips', minDeposit: '$200',
    leverage: '1:500', instruments: '2,250+', rating: 4.6, reviewCount: 3412,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: false,
    description: 'IC Markets is a true ECN broker with institutional-grade conditions.',
  },
  {
    id: 5, rank: 5, name: 'Pepperstone', slug: 'pepperstone', logo: 'PP', logoColor: '#00a651',
    tags: ['ECN', 'NDD'], licenses: ['ASIC', 'FCA', 'CySEC', 'DFSA'], score: 8.6,
    scoreLabel: 'VERY GOOD', founded: 2010, spread: '0.0 pips', minDeposit: '$0',
    leverage: '1:500', instruments: '1,200+', rating: 4.5, reviewCount: 2876,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: false,
    description: 'Pepperstone is an award-winning broker known for razor-sharp spreads.',
  },
  {
    id: 6, rank: 6, name: 'XM', slug: 'xm', logo: 'XM', logoColor: '#e74c3c',
    tags: ['MM', 'STP'], licenses: ['ASIC', 'CySEC', 'IFSC', 'DFSA'], score: 8.4,
    scoreLabel: 'VERY GOOD', founded: 2009, spread: '1.6 pips', minDeposit: '$5',
    leverage: '1:1000', instruments: '1,000+', rating: 4.4, reviewCount: 5231,
    bonus: '$30 Welcome Bonus', topPick: false, rankColor: 'silver', isExclusive: true,
    description: 'XM serves over 3.5 million clients across 190 countries.',
  },
  {
    id: 7, rank: 7, name: 'FP Markets', slug: 'fp-markets', logo: 'FP', logoColor: '#2c3e7a',
    tags: ['ECN', 'STP'], licenses: ['ASIC', 'CySEC', 'FSCA'], score: 8.3,
    scoreLabel: 'VERY GOOD', founded: 2005, spread: '0.0 pips', minDeposit: '$100',
    leverage: '1:500', instruments: '10,000+', rating: 4.5, reviewCount: 1847,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: false,
    description: 'FP Markets offers access to over 10,000 instruments across global markets.',
  },
  {
    id: 8, rank: 8, name: 'Exness', slug: 'exness', logo: 'EX', logoColor: '#ff6b00',
    tags: ['MM', 'STP', 'ECN'], licenses: ['FCA', 'CySEC', 'FSCA', 'FSA', 'CBCS'], score: 8.2,
    scoreLabel: 'VERY GOOD', founded: 2008, spread: '0.3 pips', minDeposit: '$10',
    leverage: '1:2000', instruments: '200+', rating: 4.3, reviewCount: 7654,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: true,
    description: 'Exness is a fast-growing broker known for high leverage and instant withdrawals.',
  },
  {
    id: 9, rank: 9, name: 'OANDA', slug: 'oanda', logo: 'OA', logoColor: '#e84624',
    tags: ['MM', 'NDD'], licenses: ['FCA', 'ASIC', 'CFTC', 'NFA', 'MAS'], score: 8.1,
    scoreLabel: 'VERY GOOD', founded: 1996, spread: '1.2 pips', minDeposit: '$0',
    leverage: '1:50', instruments: '70+', rating: 4.2, reviewCount: 4321,
    bonus: null, topPick: false, rankColor: 'silver', isExclusive: false,
    description: 'OANDA is a veteran broker with strong regulatory standing across major jurisdictions.',
  },
  {
    id: 10, rank: 10, name: 'HFM', slug: 'hfm', logo: 'HF', logoColor: '#c0392b',
    tags: ['MM', 'STP', 'ECN'], licenses: ['FCA', 'CySEC', 'DFSA', 'FSCA', 'FSA'], score: 8.0,
    scoreLabel: 'VERY GOOD', founded: 2010, spread: '1.2 pips', minDeposit: '$5',
    leverage: '1:2000', instruments: '1,000+', rating: 4.3, reviewCount: 3102,
    bonus: '$30 No-Deposit Bonus', topPick: false, rankColor: 'silver', isExclusive: true,
    description: 'HFM (formerly HotForex) offers competitive conditions with a wide asset range.',
  },
  {
    id: 11, rank: 11, name: 'Tickmill', slug: 'tickmill', logo: 'TM', logoColor: '#1a73e8',
    tags: ['ECN', 'STP'], licenses: ['FCA', 'CySEC', 'FSA', 'FSCA'], score: 7.9,
    scoreLabel: 'GOOD', founded: 2014, spread: '0.0 pips', minDeposit: '$100',
    leverage: '1:500', instruments: '600+', rating: 4.2, reviewCount: 1543,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Tickmill specializes in ultra-low latency execution for active traders.',
  },
  {
    id: 12, rank: 12, name: 'Admiral Markets', slug: 'admiral-markets', logo: 'AM', logoColor: '#0057b8',
    tags: ['MM', 'STP', 'ECN'], licenses: ['FCA', 'CySEC', 'ASIC', 'EFSA'], score: 7.8,
    scoreLabel: 'GOOD', founded: 2001, spread: '0.5 pips', minDeposit: '$25',
    leverage: '1:500', instruments: '8,000+', rating: 4.1, reviewCount: 2198,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Admiral Markets offers a broad range of instruments through MetaTrader platforms.',
  },
  {
    id: 13, rank: 13, name: 'easyMarkets', slug: 'easymarkets', logo: 'EM', logoColor: '#00b4d8',
    tags: ['MM', 'OPTIONS'], licenses: ['CySEC', 'ASIC', 'FSA', 'BVI'], score: 7.7,
    scoreLabel: 'GOOD', founded: 2001, spread: '1.8 pips', minDeposit: '$25',
    leverage: '1:2000', instruments: '275+', rating: 4.0, reviewCount: 987,
    bonus: '$25 Welcome Bonus', topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'easyMarkets offers fixed spreads and guaranteed stop loss with a simple platform.',
  },
  {
    id: 14, rank: 14, name: 'Plus500', slug: 'plus500', logo: 'P5', logoColor: '#00b050',
    tags: ['MM', 'CFD'], licenses: ['FCA', 'CySEC', 'ASIC', 'MAS', 'FMA'], score: 7.6,
    scoreLabel: 'GOOD', founded: 2008, spread: '0.8 pips', minDeposit: '$100',
    leverage: '1:300', instruments: '2,800+', rating: 4.0, reviewCount: 6543,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Plus500 is a publicly listed CFD provider with a clean, proprietary platform.',
  },
  {
    id: 15, rank: 15, name: 'eToro', slug: 'etoro', logo: 'eT', logoColor: '#6ec6f5',
    tags: ['MM', 'SOCIAL'], licenses: ['FCA', 'CySEC', 'ASIC', 'SEC'], score: 7.5,
    scoreLabel: 'GOOD', founded: 2007, spread: '1.0 pips', minDeposit: '$50',
    leverage: '1:30', instruments: '5,000+', rating: 4.1, reviewCount: 12876,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'eToro is the world\'s leading social trading platform with copy trading features.',
  },
  {
    id: 16, rank: 16, name: 'FXCM', slug: 'fxcm', logo: 'FX', logoColor: '#003087',
    tags: ['MM', 'NDD', 'STP'], licenses: ['FCA', 'ASIC', 'FSCA', 'ISA'], score: 7.4,
    scoreLabel: 'GOOD', founded: 1999, spread: '1.3 pips', minDeposit: '$50',
    leverage: '1:400', instruments: '400+', rating: 3.9, reviewCount: 3241,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'FXCM is one of the oldest retail forex brokers with strong institutional roots.',
  },
  {
    id: 17, rank: 17, name: 'Saxo Bank', slug: 'saxo-bank', logo: 'SB', logoColor: '#001f5b',
    tags: ['STP', 'ECN'], licenses: ['FCA', 'ASIC', 'MAS', 'FINMA', 'JFSA'], score: 7.3,
    scoreLabel: 'GOOD', founded: 1992, spread: '0.9 pips', minDeposit: '$2,000',
    leverage: '1:200', instruments: '70,000+', rating: 4.2, reviewCount: 1654,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Saxo Bank is a premium broker catering to professional and high-volume traders.',
  },
  {
    id: 18, rank: 18, name: 'ThinkMarkets', slug: 'thinkmarkets', logo: 'TK', logoColor: '#1a1a2e',
    tags: ['ECN', 'STP'], licenses: ['FCA', 'ASIC', 'FSCA', 'JSC'], score: 7.2,
    scoreLabel: 'GOOD', founded: 2010, spread: '0.4 pips', minDeposit: '$0',
    leverage: '1:500', instruments: '4,000+', rating: 4.0, reviewCount: 876,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'ThinkMarkets offers advanced trading tools and competitive conditions.',
  },
  {
    id: 19, rank: 19, name: 'BlackBull Markets', slug: 'blackbull', logo: 'BB', logoColor: '#2d2d2d',
    tags: ['ECN', 'NDD'], licenses: ['FMA', 'FSA'], score: 7.1,
    scoreLabel: 'GOOD', founded: 2014, spread: '0.0 pips', minDeposit: '$0',
    leverage: '1:500', instruments: '26,000+', rating: 4.1, reviewCount: 1120,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'BlackBull Markets is a New Zealand ECN broker with deep liquidity.',
  },
  {
    id: 20, rank: 20, name: 'Axi', slug: 'axi', logo: 'AX', logoColor: '#e63329',
    tags: ['STP', 'ECN'], licenses: ['ASIC', 'FCA', 'DFSA', 'FSA'], score: 7.0,
    scoreLabel: 'GOOD', founded: 2007, spread: '0.0 pips', minDeposit: '$0',
    leverage: '1:500', instruments: '220+', rating: 3.9, reviewCount: 1432,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Axi is a global forex and CFD broker with a focus on forex trading.',
  },
  {
    id: 21, rank: 21, name: 'Swissquote', slug: 'swissquote', logo: 'SQ', logoColor: '#e8002d',
    tags: ['STP', 'ECN'], licenses: ['FINMA', 'FCA', 'MFSA', 'MAS'], score: 6.9,
    scoreLabel: 'GOOD', founded: 1996, spread: '1.7 pips', minDeposit: '$1,000',
    leverage: '1:100', instruments: '3,000,000+', rating: 4.0, reviewCount: 2341,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Swissquote is a Swiss-regulated bank-broker offering exceptional security.',
  },
  {
    id: 22, rank: 22, name: 'FXTM', slug: 'fxtm', logo: 'FT', logoColor: '#f37021',
    tags: ['MM', 'STP', 'ECN'], licenses: ['FCA', 'CySEC', 'FSCA', 'FSC'], score: 6.8,
    scoreLabel: 'GOOD', founded: 2011, spread: '1.5 pips', minDeposit: '$10',
    leverage: '1:2000', instruments: '250+', rating: 3.9, reviewCount: 4532,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'FXTM (ForexTime) is a multi-regulated broker with a strong presence in emerging markets.',
  },
  {
    id: 23, rank: 23, name: 'Fusion Markets', slug: 'fusion-markets', logo: 'FM', logoColor: '#00c9ff',
    tags: ['ECN', 'STP'], licenses: ['ASIC', 'VFSC', 'FSA'], score: 6.7,
    scoreLabel: 'GOOD', founded: 2019, spread: '0.0 pips', minDeposit: '$0',
    leverage: '1:500', instruments: '250+', rating: 4.3, reviewCount: 654,
    bonus: null, topPick: false, rankColor: 'bronze', isExclusive: false,
    description: 'Fusion Markets is known for industry-low commissions and tight raw spreads.',
  },
  {
    id: 24, rank: 24, name: 'Moneta Markets', slug: 'moneta-markets', logo: 'MM', logoColor: '#8b0000',
    tags: ['STP', 'ECN'], licenses: ['ASIC', 'FSCA', 'FSA'], score: 6.6,
    scoreLabel: 'GOOD', founded: 2019, spread: '0.0 pips', minDeposit: '$50',
    leverage: '1:1000', instruments: '1,000+', rating: 4.0, reviewCount: 432,
    bonus: '$50 Deposit Bonus', topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'Moneta Markets offers competitive spreads and a fast-growing product range.',
  },
  {
    id: 25, rank: 25, name: 'OctaFX', slug: 'octafx', logo: 'OF', logoColor: '#ff8c00',
    tags: ['MM', 'STP'], licenses: ['CySEC', 'FSCA', 'SVG'], score: 6.5,
    scoreLabel: 'AVERAGE', founded: 2011, spread: '0.6 pips', minDeposit: '$25',
    leverage: '1:500', instruments: '350+', rating: 3.8, reviewCount: 8764,
    bonus: '50% Deposit Bonus', topPick: false, rankColor: 'bronze', isExclusive: true,
    description: 'OctaFX is popular in Southeast Asia and emerging markets for its accessible conditions.',
  },
]

export const filterOptions = {
  regulation: ['FCA', 'ASIC', 'CySEC', 'FSCA', 'CIMA', 'IFSC', 'DFSA', 'FSA'],
  accountType: ['Standard', 'ECN', 'RAW Spread', 'Islamic', 'Demo'],
  minDeposit: ['$0', 'Under $50', 'Under $100', 'Under $500', 'No limit'],
  leverage: ['1:30', '1:100', '1:200', '1:500', '1:1000+'],
  sortOptions: ['Overall Score', 'Rating', 'Min. Deposit', 'Spread', 'Leverage'],
}

export const navItems = [
  { label: 'Ranking', href: '/' },
  { label: 'Comparison', href: '/comparison' },
  { label: 'Awards', href: '/awards' },
  { label: 'IB/Affiliate', href: '/ib-affiliate' },
  { label: 'Blogs', href: '/blogs', active: true },
  { label: 'About Us', href: '/about' },
]

export const stats = {
  totalBrokers: 3480,
  avgRating: 4.7,
  totalReviews: 48200,
}
