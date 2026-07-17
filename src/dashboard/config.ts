/**
 * Standaard-links voor het dashboard.
 * Vul hier je echte Replit-links (en andere tools) in — dan gelden ze voor
 * iedereen die het dashboard opent (dus ook voor Ibrahim).
 *
 * Links die je in het dashboard zelf aanpast (via "Links bewerken") worden
 * per browser onthouden en overschrijven deze standaardwaarden.
 */

export const agents = [
  {
    key: 'emma',
    img: '/agents/emma.webp',
    name: 'Emma',
    role: 'E-mails',
    desc: 'Welkomstmails, verlaten winkelmandjes en win-back e-mails.',
  },
  {
    key: 'nova',
    img: '/agents/nova.webp',
    name: 'Nova',
    role: 'Advertenties',
    desc: 'Statische advertenties in de huisstijl van de klant.',
  },
  {
    key: 'milo',
    img: '/agents/milo.webp',
    name: 'Milo',
    role: 'Video-advertenties',
    desc: 'Korte video-ads voor Instagram en TikTok.',
  },
  {
    key: 'aria',
    img: '/agents/aria.webp',
    name: 'Aria',
    role: 'Cijfers & rapporten',
    desc: 'Tracking, weekrapporten en advies in mensentaal.',
  },
  {
    key: 'leo',
    img: '/agents/leo.webp',
    name: 'Leo',
    role: 'Teksten voor Google',
    desc: 'Blogartikels die klanten via Google binnenbrengen.',
  },
  {
    key: 'juno',
    img: '/agents/juno.webp',
    name: 'Juno',
    role: 'Winkel-administratie',
    desc: 'Voorraad, labels en orderflows in Shopify.',
  },
] as const

export const quickLinks = [
  { key: 'shopify', name: 'Shopify', brand: 'Shopify' },
  { key: 'klaviyo', name: 'Klaviyo', brand: 'Klaviyo' },
  { key: 'meta', name: 'Meta Ads', brand: 'Meta Ads' },
  { key: 'ga', name: 'Google Analytics', brand: 'Google Analytics' },
  { key: 'tally', name: 'Tally (leads)', brand: 'Notion' },
  { key: 'n8n', name: 'n8n', brand: 'n8n' },
] as const

export const reports = [
  {
    key: 'rapport-leads',
    title: 'Groeiscan-aanvragen',
    desc: 'Alle leads die via de website binnenkomen (Tally).',
  },
  {
    key: 'rapport-analytics',
    title: 'Websitecijfers',
    desc: 'Bezoekers en conversie van de landingspagina.',
  },
  {
    key: 'rapport-week',
    title: 'Weekrapport-template',
    desc: 'Het vaste format voor het maandag-rapport naar klanten.',
  },
  {
    key: 'rapport-ads',
    title: 'Advertentie-resultaten',
    desc: 'Meta Ads Manager — campagnes en resultaten per klant.',
  },
] as const

/** TODO Remi: plak hier je echte Replit-links per agent. */
export const defaultLinks: Record<string, string> = {
  emma: '',
  nova: '',
  milo: '',
  aria: '',
  leo: '',
  juno: '',
  shopify: 'https://admin.shopify.com',
  klaviyo: 'https://www.klaviyo.com/login',
  meta: 'https://adsmanager.facebook.com',
  ga: 'https://analytics.google.com',
  tally: 'https://tally.so/forms/7R58ra/submissions',
  n8n: '',
  'rapport-leads': 'https://tally.so/forms/7R58ra/submissions',
  'rapport-analytics': '',
  'rapport-week': '',
  'rapport-ads': 'https://adsmanager.facebook.com',
}
