import {
  CORRECT_KEY_ORDER,
  CURRENCY_MARK,
  DIGIT_PAIR_SUM,
  EMAIL_MARK,
  EXACT_DIGIT_COUNT,
  FAVORITE_COLOR_WORD,
  FIRST_DIGIT_PRODUCT,
  FIRST_DIGIT_SUM,
  FREQUENCY_HOLD_MS,
  FREQUENCY_MULTIPLIER,
  HEX_PAIR,
  MAX_DIGIT,
  HIDDEN_ERROR_CODE,
  MIN_CODE_LENGTH,
  MIN_DIGIT,
  MIN_DIGIT_COUNT,
  OPERATOR_NAME,
  PRESSURE_MAX,
  PRESSURE_MIN,
  PROTOCOL_WORD,
  SECRET_WORD,
  SEVEN_TAIL,
  TARGET_DIGIT_SUM,
  WIDGET_HEX,
  codeLength,
  colorsAppearBeforeName,
  countVowels,
  digitSum,
  digitsAscending,
  digitsOf,
  hasDiacritics,
  hasForbiddenRepeat,
  hasLetterPalindrome,
  hexAppearsBeforeName,
  isPrime,
  letterPalindromeAfterCurrency,
  normalizeCode,
  uppercaseLetterCount,
  requiredComplementId,
  secondThirdDigitSum,
  switchesSolved,
  monthAbbreviation,
  CAESAR_CIPHER,
  MORSE_WORD,
  hasFilledBrackets,
  hasKeyboardRun,
  hasMusicNote,
  hasVowelTriplet,
} from './constants'

function passwordRules() {
  return [
    {
      title: 'Observație inițială',
      hint: `Observatie: codul se scrie fara diacritice. Minim ${MIN_CODE_LENGTH} caractere. Toate informatiile necesare sunt gasibile in aplicatie.`,
      validate: (state) =>
        codeLength(state.code) >= MIN_CODE_LENGTH && !hasDiacritics(state.code),
    },
    {
      title: 'Numele operatorului',
      hint: 'Codul trebuie să conțină numele operatorului, cu toate literele mici. Numele se găsește în aplicație.',
      validate: (state) => state.code.includes(OPERATOR_NAME),
    },
    {
      title: 'Safe word pentru alone time',
      hint: 'Codul trebuie să conțină safe word-ul pentru alone time al lui Sorin și al Irinei.',
      validate: (state) => normalizeCode(state.code).includes(SECRET_WORD),
    },
    {
      title: 'Culoarea preferată a lui Iri',
      hint: 'Codul trebuie să conțină culoarea preferată a lui Iri.',
      validate: (state) => normalizeCode(state.code).includes(FAVORITE_COLOR_WORD),
    },
    {
      title: 'Ordinea cuvintelor',
      hint: (state) => {
        const base = 'Toate culorile din cod trebuie să apară înaintea numelui.'
        if (normalizeCode(state.code).includes(WIDGET_HEX)) {
          return `${base} Codul hexazecimal trebuie să apară înaintea numelui.`
        }
        return base
      },
      validate: (state) => {
        const colorsOk = colorsAppearBeforeName(state.code)
        if (!normalizeCode(state.code).includes(WIDGET_HEX)) return colorsOk
        return colorsOk && hexAppearsBeforeName(state.code)
      },
    },
    {
      title: 'Semnul de email',
      hint: 'Codul trebuie să conțină caracterul prezent în orice adresă de email.',
      validate: (state) => state.code.includes(EMAIL_MARK),
    },
    {
      title: 'Simbol valutar',
      hint: 'Codul trebuie să conțină simbolul monedei în care se investește de obicei.',
      validate: (state) => state.code.includes(CURRENCY_MARK),
    },
    {
      title: 'Ordinea semnelor',
      hint: 'Semnul de email trebuie să apară înaintea simbolului valutar.',
      validate: (state) => {
        const emailAt = state.code.indexOf(EMAIL_MARK)
        const currencyAt = state.code.indexOf(CURRENCY_MARK)
        return emailAt >= 0 && currencyAt >= 0 && emailAt < currencyAt
      },
    },
    {
      title: 'Hex în parolă',
      hint: 'Codul trebuie să conțină, fără diez, hexazul culorii widgetului CICLU URGENȚĂ. Folosește color picker-ul.',
      validate: (state) => normalizeCode(state.code).includes(WIDGET_HEX),
    },
    {
      title: 'Cifre în ordine',
      hint: `Codul trebuie să conțină cel puțin ${MIN_DIGIT_COUNT} cifre. Toate cifrele din cod, inclusiv cele din hexazecimal, trebuie să apară în ordine crescătoare.`,
      validate: (state) => digitsAscending(state.code),
    },
    {
      title: 'Suma cifrelor din mijloc',
      hint: `A 2-a și a 3-a cifră din cod trebuie să însumeze ${DIGIT_PAIR_SUM}.`,
      validate: (state) => secondThirdDigitSum(state.code),
    },
    {
      title: 'Suma cifrelor',
      hint: `Suma tuturor cifrelor din cod trebuie să fie exact ${TARGET_DIGIT_SUM}.`,
      validate: (state) => digitSum(state.code) === TARGET_DIGIT_SUM,
    },
    {
      title: 'Perechea din hexazecimal',
      hint: `Codul trebuie să conțină numărul ${HEX_PAIR}, format din cifrele hexazecimalului de urgență.`,
      validate: (state) => state.code.includes(HEX_PAIR),
    },
    {
      title: 'Calculul 677',
      hint: 'Codul trebuie să conțină rezultatul calculului: (5 × 13 + 2) × 10 + 7.',
      validate: (state) => state.code.includes(SEVEN_TAIL),
    },
    {
      title: 'Cifra 7 repetată',
      hint: 'Cifra 7 trebuie să apară de cel puțin două ori în cod.',
      validate: (state) => digitsOf(state.code).filter((digit) => digit === 7).length >= 2,
    },
    {
      title: 'Ultima cifră',
      hint: 'Ultima cifră din cod trebuie să fie 7.',
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length > 0 && digits[digits.length - 1] === 7
      },
    },
    {
      title: 'Cifre consecutive',
      hint: 'A doua cifră din cod trebuie să fie cu 1 mai mare decât prima.',
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length >= 2 && digits[1] === digits[0] + 1
      },
    },
    {
      title: 'Suma primelor cifre',
      hint: `Primele două cifre din cod trebuie să însumeze ${FIRST_DIGIT_SUM}.`,
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length >= 2 && digits[0] + digits[1] === FIRST_DIGIT_SUM
      },
    },
    {
      title: 'Produsul primelor cifre',
      hint: `Produsul primelor două cifre din cod trebuie să fie ${FIRST_DIGIT_PRODUCT}.`,
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length >= 2 && digits[0] * digits[1] === FIRST_DIGIT_PRODUCT
      },
    },
    {
      title: 'Pare și impare',
      hint: 'Numărul cifrelor pare trebuie să fie egal cu numărul cifrelor impare.',
      validate: (state) => {
        const digits = digitsOf(state.code)
        const even = digits.filter((digit) => digit % 2 === 0).length
        return digits.length > 0 && even === digits.length - even
      },
    },
    {
      title: 'Cifra maximă',
      hint: `Cea mai mare cifră din cod trebuie să fie ${MAX_DIGIT}.`,
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length > 0 && Math.max(...digits) === MAX_DIGIT
      },
    },
    {
      title: 'Cifra minimă',
      hint: `Cea mai mică cifră din cod trebuie să fie ${MIN_DIGIT}.`,
      validate: (state) => {
        const digits = digitsOf(state.code)
        return digits.length > 0 && Math.min(...digits) === MIN_DIGIT
      },
    },
    {
      title: 'Fără zero',
      hint: 'Codul nu trebuie să conțină cifra 0.',
      validate: (state) => digitsOf(state.code).length > 0 && !digitsOf(state.code).includes(0),
    },
    {
      title: 'Ordinea lui 6 și 7',
      hint: 'Prima apariție a cifrei 6 trebuie să fie înaintea primei apariții a cifrei 7.',
      validate: (state) => {
        const sixAt = state.code.indexOf('6')
        const sevenAt = state.code.indexOf('7')
        return sixAt >= 0 && sevenAt >= 0 && sixAt < sevenAt
      },
    },
    {
      title: 'Număr exact de cifre',
      hint: `Codul trebuie să conțină exact ${EXACT_DIGIT_COUNT} cifre, inclusiv cele din hexazecimal.`,
      validate: (state) => digitsOf(state.code).length === EXACT_DIGIT_COUNT,
    },
    {
      title: 'Palindrom de litere',
      hint: 'Codul trebuie să conțină un palindrom de cel puțin 3 litere, în afara hexazecimalului.',
      validate: (state) => hasLetterPalindrome(state.code),
    },
    {
      title: 'Palindrom după simbol',
      hint: 'Palindromul de litere trebuie să apară după simbolul valutar.',
      validate: (state) => letterPalindromeAfterCurrency(state.code),
    },
    {
      title: 'Protocol de urgență',
      hint: 'Codul trebuie să conțină protocolul activ afișat pe panou.',
      validate: (state) =>
        state.code.toLocaleUpperCase('ro-RO').includes(PROTOCOL_WORD),
    },
    {
      title: 'Lungime primă',
      hint: 'Lungimea codului de acces trebuie să fie un număr prim.',
      validate: (state) => isPrime(codeLength(state.code)),
    },
    {
      title: 'Finalul codului',
      hint: 'Codul trebuie să se termine cu numele operatorului.',
      validate: (state) => state.code.endsWith(OPERATOR_NAME),
    },
    {
      title: 'Oglindirea majusculelor',
      hint: 'Numărul de litere MARI din cod trebuie să fie egal cu numărul de vocale din numele operatorului.',
      validate: (state) => uppercaseLetterCount(state.code) === countVowels(OPERATOR_NAME),
    },
    {
      title: 'Fără litere consecutive identice',
      hint: 'Codul nu trebuie să aibă litere consecutive identice. La cifre, doar 66 și 77 sunt permise.',
      validate: (state) => !hasForbiddenRepeat(state.code),
    },
    {
      title: 'Cod ascuns în interfață',
      hint: 'Codul trebuie să conțină codul de eroare ascuns în subsolul paginii.',
      validate: (state) => normalizeCode(state.code).includes(HIDDEN_ERROR_CODE),
    },
    {
      title: 'Luna curentă',
      hint: 'Codul trebuie să conțină prescurtarea de 3 litere a lunii de azi.',
      validate: (state) => normalizeCode(state.code).includes(monthAbbreviation()),
    },
    {
      title: 'Rând de tastatură',
      hint: 'Codul trebuie să conțină 3 litere consecutive de pe același rând al tastaturii QWERTY, scrise cu litere mici.',
      validate: (state) => hasKeyboardRun(state.code),
    },
    {
      title: 'Semnal Morse',
      hint: 'Apasă LED-ul din antet. Semnalul rulează o singură dată și clipește în cod Morse un cuvânt scurt de 3 litere fără litere duble. Deschide manualul din unelte, descifrează-l și include-l în cod.',
      validate: (state) => normalizeCode(state.code).includes(MORSE_WORD),
    },
    {
      title: 'Cifrul Cezar',
      hint: 'Pe panou apare un cuvânt de control de 3 litere. Codul trebuie să conțină varianta lui criptată, mutând fiecare literă cu +1 poziție în alfabet.',
      validate: (state) => normalizeCode(state.code).includes(CAESAR_CIPHER),
    },
    {
      title: 'Paranteze echilibrate',
      hint: 'Codul trebuie să conțină o pereche de paranteze rotunde sau pătrate închise corect, care să nu fie goale și să conțină cel puțin 3 caractere în interior.',
      validate: (state) => hasFilledBrackets(state.code),
    },
    {
      title: 'Notă muzicală',
      hint: 'Codul trebuie să conțină numele unei note muzicale.',
      validate: (state) => hasMusicNote(state.code),
    },
    {
      title: 'Triplet de vocale',
      hint: 'Codul trebuie să conțină 3 vocale diferite una lângă alta.',
      validate: (state) => hasVowelTriplet(state.code),
    },
  ]
}

function systemRules() {
  return [
    {
      title: 'Frecvența rezonantă',
      hint: `Pune sliderul pe varianta aleasă, adică lungimea codului × ${FREQUENCY_MULTIPLIER}, și așteaptă ${FREQUENCY_HOLD_MS / 1000} secunde.`,
      validate: (state) =>
        state.frequency === codeLength(state.code) * FREQUENCY_MULTIPLIER &&
        state.frequencyHoldMs >= FREQUENCY_HOLD_MS,
    },
    {
      title: 'Circuite interblocate',
      hint: 'Pornește toate cele 4 switch-uri (A, B, C, D). Fiecare switch inversează starea (ON/OFF) mai multor circuite simultan: A inversează A, B și D; B inversează A și B; C inversează B, C și D; D inversează C și D.',
      validate: (state) => switchesSolved(state.switches),
    },
    {
      title: 'Spectru complementar',
      hint: 'Lumina trebuie să fie culoarea complementară a culorii scrise în cod. Harta spectrului este pe panoul de becuri.',
      validate: (state) => state.color !== null && state.color === requiredComplementId(state.code),
    },
    {
      title: 'Presiunea reactorului',
      hint: `Presiunea trebuie menținută între ${PRESSURE_MIN}% și ${PRESSURE_MAX}%. Reactorul pierde presiune în timp. Dacă ieși din zonă, timpul trece de 5 ori mai repede.`,
      armsReactor: true,
      validate: (state) =>
        state.pressure >= PRESSURE_MIN && state.pressure <= PRESSURE_MAX,
    },
    {
      title: 'Alinierea codului',
      hint: 'Bucățile din cod trebuie așezate în ordinea cerută de ciclul de urgență din antet.',
      validate: (state) =>
        state.keys.length === CORRECT_KEY_ORDER.length &&
        state.keys.every((key, index) => key === CORRECT_KEY_ORDER[index]),
    },
    {
      title: 'Deblocarea seifului',
      hint: 'Prinde butonul care fuge, apoi ține toate sistemele verzi 3 secunde fără nicio modificare.',
      validate: (state) => state.unlocked,
    },
  ]
}

export const PASSWORD_RULE_COUNT = passwordRules().length

export const RULES = [...passwordRules(), ...systemRules()].map((rule, index) => ({
  ...rule,
  id: index + 1,
  code: `R${index + 1}`,
}))

export const SLIDER_RULE_ID = RULES.find((rule) => rule.title === 'Frecvența rezonantă')?.id ?? 31
export const SWITCH_RULE_ID = RULES.find((rule) => rule.title === 'Circuite interblocate')?.id ?? 32
export const COLOR_RULE_ID = RULES.find((rule) => rule.title === 'Spectru complementar')?.id ?? 33
export const REACTOR_RULE_ID = RULES.find((rule) => rule.armsReactor)?.id ?? 34
export const KEYS_RULE_ID = RULES.find((rule) => rule.title === 'Alinierea codului')?.id ?? 35
export const UNLOCK_RULE_ID = RULES[RULES.length - 1].id

export function evaluateRules(state, revealedCount) {
  return RULES.slice(0, revealedCount).map((rule) => ({
    ...rule,
    hint: typeof rule.hint === 'function' ? rule.hint(state) : rule.hint,
    ok: Boolean(rule.validate(state)),
  }))
}

export function nextRevealCount(state, revealedCount) {
  let next = revealedCount
  while (next < RULES.length && RULES[next - 1]?.validate(state)) {
    next += 1
  }
  return next
}
