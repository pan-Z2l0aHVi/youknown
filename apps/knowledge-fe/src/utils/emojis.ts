import type { EmojiItem } from '@tiptap/extension-emoji'

const CUSTOM_EMOJI_GROUP = 'customEmojis'
const CUSTOM_EMOJI_PREFIX = 'custom'
const CDN_BASE_URL = import.meta.env.VITE_CDN_BASE_URL

function createCustomEmoji(name: string, fallbackImage: string): EmojiItem {
  return {
    name: `${CUSTOM_EMOJI_PREFIX}_${name}`,
    shortcodes: [`${CUSTOM_EMOJI_PREFIX}_${name}`],
    tags: [name],
    group: CUSTOM_EMOJI_GROUP,
    fallbackImage
  }
}

const c = createCustomEmoji

export const customEmojis: EmojiItem[] = [
  c('pepe-sus', `${CDN_BASE_URL}/pepe-emojigg-pack%2F5069-pepe-sus.png`),
  c('exhaustedpepe', `${CDN_BASE_URL}/pepe-emojigg-pack%2F5189-exhaustedpepe.png`),
  c('EzPepe', `${CDN_BASE_URL}/pepe-emojigg-pack%2F5492_EzPepe.png`),
  c('PepeLaugh', `${CDN_BASE_URL}/pepe-emojigg-pack%2F6158_PepeLaugh.png`),
  c('facepalm', `${CDN_BASE_URL}/pepe-emojigg-pack%2F7135-facepalm.png`),
  c('pepe-hmmm', `${CDN_BASE_URL}/pepe-emojigg-pack%2F7346-pepe-hmmm.png`),
  c('FeelsBanMan', `${CDN_BASE_URL}/pepe-emojigg-pack%2FFeelsBanMan.png`),
  c('PepeHands', `${CDN_BASE_URL}/pepe-emojigg-pack%2FPepeHands.png`),
  c('PepeHappy', `${CDN_BASE_URL}/pepe-emojigg-pack%2FPepeHappy.png`),
  c('PepeKMS', `${CDN_BASE_URL}/pepe-emojigg-pack%2FPepeKMS.png`),
  c('WokePepe', `${CDN_BASE_URL}/pepe-emojigg-pack%2FWokePepe.png`),
  c('monkaHmm', `${CDN_BASE_URL}/pepe-emojigg-pack%2FmonkaHmm.png`),
  c('monkaS', `${CDN_BASE_URL}/pepe-emojigg-pack%2FmonkaS.png`),
  c('pepeOK', `${CDN_BASE_URL}/pepe-emojigg-pack%2FpepeOK.png`)
]
