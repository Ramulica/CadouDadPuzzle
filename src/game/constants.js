export const PROTOCOL_WORD = 'NEXUS'
export const TARGET_DIGIT_SUM = 31
export const DIGIT_PAIR_SUM = 9
export const MIN_DIGIT_COUNT = 4
export const MIN_CODE_LENGTH = 6
export const FREQUENCY_MULTIPLIER = 5
export const FREQUENCY_MAX = 500
export const FREQUENCY_HOLD_MS = 2000
export const PRESSURE_MIN = 40
export const PRESSURE_MAX = 80
export const TIME_PENALTY_MULTIPLIER = 5
export const HOLD_MS = 3000
export const FLEE_COUNT = 3
export const SWITCH_LINKS = {
  A: ['A', 'B', 'D'],
  B: ['A', 'B'],
  C: ['B', 'C', 'D'],
  D: ['C', 'D'],
}
export const OPERATOR_NAME = 'sorin'
export const SECRET_WORD = 'scadus'
export const FAVORITE_COLOR_WORD = 'mov'
export const WIDGET_HEX = 'fade67'
export const WIDGET_HEX_DISPLAY = '#FADE67'
export const HIDDEN_ERROR_CODE = 'umbra'
export const HEX_PAIR = '67'
export const SEVEN_TAIL = '677'
export const PALINDROME_WORD = 'ana'
export const EXACT_DIGIT_COUNT = 6
export const FIRST_DIGIT_SUM = 5
export const FIRST_DIGIT_PRODUCT = 6
export const MAX_DIGIT = 7
export const MIN_DIGIT = 2
export const EMAIL_MARK = '@'
export const CURRENCY_MARK = '$'
export const MORSE_WORD = 'red'
export const CAESAR_WORD = 'pod'
export const CAESAR_SHIFT = 1
export const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
export const MUSIC_NOTES = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si']
export const PLAIN_VOWELS = 'aeiou'

export const MORSE_CODE = {
  a: '.-',
  b: '-...',
  c: '-.-.',
  d: '-..',
  e: '.',
  f: '..-.',
  g: '--.',
  h: '....',
  i: '..',
  j: '.---',
  k: '-.-',
  l: '.-..',
  m: '--',
  n: '-.',
  o: '---',
  p: '.--.',
  q: '--.-',
  r: '.-.',
  s: '...',
  t: '-',
  u: '..-',
  v: '...-',
  w: '.--',
  x: '-..-',
  y: '-.--',
  z: '--..',
}

export const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'ă', 'â', 'î'])

export const SWITCH_IDS = ['A', 'B', 'C', 'D']

export const COLOR_WORDS = [
  'mov',
  'red',
  'rosu',
  'roșu',
  'verde',
  'albastru',
  'galben',
  'foc',
  'cer',
  'mare',
  'iarba',
  'iarbă',
  'soare',
  'aur',
]

export const COLORS = [
  {
    id: 'red',
    label: 'ROȘU',
    words: ['foc', 'red', 'rosu', 'roșu'],
    hex: '#ff3b3b',
    glow: 'rgba(255, 59, 59, 0.55)',
    complement: 'green',
  },
  {
    id: 'blue',
    label: 'ALBASTRU',
    words: ['cer', 'mare', 'albastru'],
    hex: '#3bb7ff',
    glow: 'rgba(59, 183, 255, 0.55)',
    complement: 'amber',
  },
  {
    id: 'green',
    label: 'VERDE',
    words: ['iarba', 'iarbă', 'verde'],
    hex: '#39ff9c',
    glow: 'rgba(57, 255, 156, 0.55)',
    complement: 'red',
  },
  {
    id: 'amber',
    label: 'GALBEN',
    words: ['soare', 'aur', 'galben'],
    hex: '#ffd23b',
    glow: 'rgba(255, 210, 59, 0.55)',
    complement: 'blue',
  },
  {
    id: 'purple',
    label: 'MOV',
    words: ['mov'],
    hex: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.55)',
    complement: 'amber',
  },
]

export const KEYS = [
  { id: 'colors', label: 'CULORI', hint: 'culorile din cod' },
  { id: 'hex', label: 'HEX', hint: 'codul hexazecimal' },
  { id: 'marks', label: 'SEMNE', hint: '@ apoi $' },
  { id: 'protocol', label: 'PROTOCOL', hint: 'protocolul de pe panou' },
  { id: 'name', label: 'NUME', hint: 'numele operatorului' },
]

export const CORRECT_KEY_ORDER = ['colors', 'hex', 'marks', 'protocol', 'name']

export const INITIAL_KEYS = ['name', 'protocol', 'colors', 'marks', 'hex']

const DIACRITICS = /[ăâîșțşţĂÂÎȘȚŞŢáéíóúàèìòùäëïöü]/i

export function codeLength(code) {
  return [...code].length
}

export function countVowels(code) {
  let total = 0
  for (const char of code) {
    if (VOWELS.has(char.toLocaleLowerCase('ro-RO'))) total += 1
  }
  return total
}

export function uppercaseLetterCount(code) {
  return [...code].filter((char) => char >= 'A' && char <= 'Z').length
}

export function hasForbiddenRepeat(code) {
  const chars = [...code]
  for (let index = 1; index < chars.length; index += 1) {
    const prev = chars[index - 1]
    const current = chars[index]
    const sameDigit = prev >= '0' && prev <= '9' && prev === current
    if (sameDigit && prev !== '6' && prev !== '7') return true
    const prevLetter = prev.toLocaleLowerCase('ro-RO')
    const currentLetter = current.toLocaleLowerCase('ro-RO')
    const bothLetters = /[a-z]/i.test(prev) && /[a-z]/i.test(current)
    if (bothLetters && prevLetter === currentLetter) return true
  }
  return false
}

const MONTH_ABBR = ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'noi', 'dec']

export function monthAbbreviation(date = new Date()) {
  return MONTH_ABBR[date.getMonth()]
}

export function caesarShift(word, shift = CAESAR_SHIFT) {
  return [...word]
    .map((char) => {
      const code = char.charCodeAt(0)
      if (code < 97 || code > 122) return char
      return String.fromCharCode(((code - 97 + shift) % 26) + 97)
    })
    .join('')
}

export const CAESAR_CIPHER = caesarShift(CAESAR_WORD)

export function hasKeyboardRun(code) {
  return KEYBOARD_ROWS.some((row) => {
    for (let index = 0; index <= row.length - 3; index += 1) {
      if (code.includes(row.slice(index, index + 3))) return true
    }
    return false
  })
}

export function hasFilledBrackets(code) {
  return pairHasContent(code, '(', ')') || pairHasContent(code, '[', ']')
}

function pairHasContent(code, open, close) {
  for (let start = 0; start < code.length; start += 1) {
    if (code[start] !== open) continue
    let depth = 0
    for (let end = start; end < code.length; end += 1) {
      if (code[end] === open) depth += 1
      else if (code[end] === close) {
        depth -= 1
        if (depth === 0) {
          if (end - start - 1 >= 3) return true
          break
        }
      }
    }
  }
  return false
}

export function hasMusicNote(code) {
  const haystack = normalizeCode(code)
  return MUSIC_NOTES.some((note) => haystack.includes(note))
}

export function hasVowelTriplet(code) {
  const haystack = normalizeCode(code)
  for (let index = 0; index <= haystack.length - 3; index += 1) {
    const first = haystack[index]
    const second = haystack[index + 1]
    const third = haystack[index + 2]
    const allVowels =
      PLAIN_VOWELS.includes(first) &&
      PLAIN_VOWELS.includes(second) &&
      PLAIN_VOWELS.includes(third)
    const distinct = first !== second && first !== third && second !== third
    if (allVowels && distinct) return true
  }
  return false
}

export function morseTimeline(word = MORSE_WORD) {
  const steps = []
  ;[...word].forEach((letter, letterIndex) => {
    if (letterIndex > 0) steps.push({ on: false, units: 6 })
    ;[...(MORSE_CODE[letter] ?? '')].forEach((symbol, symbolIndex) => {
      if (symbolIndex > 0) steps.push({ on: false, units: 1 })
      steps.push({ on: true, units: symbol === '.' ? 1 : 3 })
    })
  })
  steps.push({ on: false, units: 7 })
  return steps
}

export function digitsOf(code) {
  return [...code].filter((char) => char >= '0' && char <= '9').map(Number)
}

export function digitSum(code) {
  return digitsOf(code).reduce((total, digit) => total + digit, 0)
}

export function digitsAscending(code) {
  const digits = digitsOf(code)
  if (digits.length < MIN_DIGIT_COUNT) return false
  return digits.every((digit, index) => index === 0 || digit >= digits[index - 1])
}

export function secondThirdDigitSum(code) {
  const digits = digitsOf(code)
  return digits.length >= 3 && digits[1] + digits[2] === DIGIT_PAIR_SUM
}

export function isPalindrome(text) {
  return text.length > 0 && text === [...text].reverse().join('')
}

export function letterPalindromeAfterCurrency(code) {
  const dollarAt = code.indexOf(CURRENCY_MARK)
  if (dollarAt < 0) return false
  const tail = normalizeCode(code.slice(dollarAt + 1)).split(WIDGET_HEX).join('')
  const runs = tail.match(/[a-z]+/g) || []
  return runs.some((run) => {
    for (let start = 0; start < run.length; start += 1) {
      for (let end = start + 3; end <= run.length; end += 1) {
        if (isPalindrome(run.slice(start, end))) return true
      }
    }
    return false
  })
}

export function hasLetterPalindrome(code) {
  const stripped = normalizeCode(code).split(WIDGET_HEX).join('')
  const runs = stripped.match(/[a-z]+/g) || []
  return runs.some((run) => {
    for (let start = 0; start < run.length; start += 1) {
      for (let end = start + 3; end <= run.length; end += 1) {
        if (isPalindrome(run.slice(start, end))) return true
      }
    }
    return false
  })
}

export function isPrime(n) {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false
  }
  return true
}

export function switchesSolved(switches) {
  return SWITCH_IDS.every((id) => switches[id])
}

export function normalizeCode(code) {
  return code.toLocaleLowerCase('ro-RO')
}

export function hasDiacritics(text) {
  return DIACRITICS.test(text)
}

export function normalizeHex(value) {
  return value.trim().replace(/^#/, '').toLowerCase()
}

export function colorWordsIn(code) {
  const haystack = normalizeCode(code)
  return COLOR_WORDS.filter((word) => haystack.includes(normalizeCode(word)))
}

export function pressureInSafeZone(pressure) {
  return pressure >= PRESSURE_MIN && pressure <= PRESSURE_MAX
}

export function firstSpectrumColor(code) {
  const haystack = normalizeCode(code)
  let found = null

  for (const color of COLORS) {
    for (const word of color.words) {
      const needle = normalizeCode(word)
      const idx = haystack.indexOf(needle)
      if (idx === -1) continue
      if (
        found === null ||
        idx < found.idx ||
        (idx === found.idx && needle.length > found.needle.length)
      ) {
        found = { idx, needle, color }
      }
    }
  }

  return found?.color ?? null
}

export function requiredComplementId(code) {
  return firstSpectrumColor(code)?.complement ?? null
}

export function colorsAppearBeforeName(code) {
  const haystack = normalizeCode(code)
  const nameAt = haystack.indexOf(OPERATOR_NAME)
  if (nameAt < 0) return false
  const found = colorWordsIn(code)
  if (found.length === 0) return false
  return found.every((word) => {
    let idx = haystack.indexOf(normalizeCode(word))
    while (idx !== -1) {
      if (idx > nameAt) return false
      idx = haystack.indexOf(normalizeCode(word), idx + 1)
    }
    return haystack.indexOf(normalizeCode(word)) < nameAt
  })
}

export function colorsStartCode(code) {
  const haystack = normalizeCode(code)
  return colorWordsIn(code).some((word) => haystack.startsWith(normalizeCode(word)))
}

export function hexAppearsBeforeName(code) {
  const haystack = normalizeCode(code)
  const nameAt = haystack.indexOf(OPERATOR_NAME)
  const hexAt = haystack.indexOf(WIDGET_HEX)
  return nameAt >= 0 && hexAt >= 0 && hexAt < nameAt
}

export function escapeScore(elapsedMs, length) {
  const seconds = Math.max(1, elapsedMs / 1000)
  const safeLength = Math.max(1, length)
  const timePoints = Math.round(180000 / seconds)
  const lengthPoints = Math.round(240000 / safeLength)
  return {
    timePoints,
    lengthPoints,
    total: timePoints + lengthPoints,
  }
}

export function formatTime(ms) {
  const totalCs = Math.floor(ms / 10)
  const cs = totalCs % 100
  const totalSec = Math.floor(totalCs / 100)
  const sec = totalSec % 60
  const min = Math.floor(totalSec / 60)
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`
}

const COLOR_TOKEN =
  /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|rgba?\([^)]*\)|oklab\([^)]*\)|oklch\([^)]*\)|hsla?\([^)]*\)|color\([^)]*\)/gi

let colorProbe = null

function probeContext() {
  if (!colorProbe) {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    colorProbe = canvas.getContext('2d', { willReadFrequently: true })
  }
  return colorProbe
}

function isCssColor(value) {
  const style = new Option().style
  style.color = ''
  style.color = value
  return style.color !== ''
}

export function cssColorToRgba(value) {
  if (!value || !isCssColor(value)) return null
  const ctx = probeContext()
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = value
  ctx.fillRect(0, 0, 1, 1)
  const pixel = ctx.getImageData(0, 0, 1, 1).data
  return { r: pixel[0], g: pixel[1], b: pixel[2], a: pixel[3] / 255 }
}

function blend(base, top) {
  const alpha = top.a + base.a * (1 - top.a)
  if (alpha <= 0) return { r: 0, g: 0, b: 0, a: 0 }
  return {
    r: (top.r * top.a + base.r * base.a * (1 - top.a)) / alpha,
    g: (top.g * top.a + base.g * base.a * (1 - top.a)) / alpha,
    b: (top.b * top.a + base.b * base.a * (1 - top.a)) / alpha,
    a: alpha,
  }
}

function paintFromImage(image) {
  if (!image || image === 'none') return null
  const paints = (image.match(COLOR_TOKEN) || []).map(cssColorToRgba).filter(Boolean)
  for (let index = paints.length - 1; index >= 0; index -= 1) {
    if (paints[index].a >= 0.8) return paints[index]
  }
  return paints[0] || null
}

function rgbaToHex({ r, g, b }) {
  return `#${[r, g, b]
    .map((part) => Math.round(part).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`
}

export function sampleHexFromElement(start) {
  let node = start
  while (node) {
    if (node.dataset?.pickHex) return node.dataset.pickHex.toUpperCase()
    node = node.parentElement
  }

  const chain = []
  node = start
  while (node) {
    chain.push(node)
    node = node.parentElement
  }

  let mixed = { r: 5, g: 8, b: 10, a: 1 }
  for (let index = chain.length - 1; index >= 0; index -= 1) {
    const style = getComputedStyle(chain[index])
    const color = cssColorToRgba(style.backgroundColor)
    if (color && color.a > 0) mixed = blend(mixed, color)
    const image = paintFromImage(style.backgroundImage)
    if (image && image.a > 0) mixed = blend(mixed, image)
  }
  return rgbaToHex(mixed)
}

export function createInitialState() {
  return {
    code: '',
    frequency: 0,
    frequencyHoldMs: 0,
    switches: { A: false, B: false, C: false, D: false },
    color: null,
    pressure: 62,
    keys: [...INITIAL_KEYS],
    fleeCount: 0,
    stableMs: 0,
    unlocked: false,
    startedAt: null,
    elapsedMs: 0,
    reactorArmed: false,
  }
}
