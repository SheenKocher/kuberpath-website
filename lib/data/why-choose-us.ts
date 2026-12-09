export type ConsumerBenefit = { id: string; title: string; body: string; icon: 'sprout' | 'book' | 'picture' | 'route' | 'conversation' | 'connection' }
export type TransparencyCommitment = { id: string; title: string; body: string; icon: 'balance' | 'ownership' | 'gift' | 'agreement' }

export const consumerBenefits: ConsumerBenefit[] = [
  { id: 'starting-point', icon: 'sprout', title: 'No Starting Point Is Too Small', body: 'Whether you are making your first investment or managing years of hard-earned savings, your financial aspirations deserve equal attention. Wealth creation should be accessible to everyone.' },
  { id: 'understanding', icon: 'book', title: 'Understand Before You Invest', body: 'Know where your money is going, why it is being invested and what risks are involved. We believe understanding your investments is just as important as making them.' },
  { id: 'whole-picture', icon: 'picture', title: 'Your Entire Financial Picture Matters', body: 'Your investments, family responsibilities, insurance needs and future aspirations are interconnected. We look beyond individual products to help you approach your financial future as a whole.' },
  { id: 'simplicity', icon: 'route', title: 'Investing Made Simpler', body: 'From understanding financial products to navigating investment processes and documentation, we aim to make your investment journey less overwhelming.' },
  { id: 'ongoing-support', icon: 'conversation', title: 'Your Life Changes. We Stay With You.', body: 'As your responsibilities, aspirations and circumstances evolve, we aim to support you through ongoing conversations and periodic investment reviews.' },
  { id: 'human-connection', icon: 'connection', title: 'Technology for Convenience. People for Connection.', body: 'We believe technology should make investing more accessible and convenient without replacing the comfort of speaking to someone who understands your journey.' },
]

export const transparencyCommitments: TransparencyCommitment[] = [
  { id: 'suitability', icon: 'balance', title: 'Suitability Over Commissions', body: 'We evaluate financial products based on their suitability for your needs, rather than the commissions they generate.' },
  { id: 'independent-ownership', icon: 'ownership', title: 'Independent Ownership', body: 'We are neither owned nor funded by any product manufacturer.' },
  { id: 'no-incentives', icon: 'gift', title: 'No Gifts or External Incentives', body: 'We do not accept gifts, sponsored trips or non-financial incentives from product manufacturers.' },
  { id: 'no-preferential-arrangements', icon: 'agreement', title: 'No Preferential Commercial Arrangements', body: 'We do not accept marketing subsidies or enter into preferential co-branding arrangements.' },
]

export const transparencyDisclosure = {
  introduction: 'You deserve to know not only where your money is invested, but also how we earn and what influences our decisions.',
  compensation: 'KuberPath Investments distributes Regular Plans of mutual fund schemes and earns distribution commissions from fund houses. We are transparent about the applicable commissions associated with your investments.',
  closing: 'Trust is not something we ask for. It is something we earn through the way we work.',
}
