import type { ClueMode, ColorNumber, MathDifficulty } from '../types/print';

export interface ClueModeOption {
  id: ClueMode;
  label: string;
  shortLabel: string;
  description: string;
}

export interface DifficultyOption {
  id: MathDifficulty;
  label: string;
  summary: string;
}

export const CLUE_MODE_OPTIONS: ClueModeOption[] = [
  {
    id: 'numbers',
    label: 'Numbers (1-8)',
    shortLabel: 'Numbers',
    description: 'Direct number matching for early learners',
  },
  {
    id: 'add-sub',
    label: 'Add & Subtract',
    shortLabel: 'Add / Sub',
    description: 'Addition and subtraction equations',
  },
  {
    id: 'mul-div',
    label: 'Multiply & Divide',
    shortLabel: 'Mul / Div',
    description: 'Multiplication and division facts',
  },
  {
    id: 'mixed',
    label: 'Mixed Math',
    shortLabel: 'Mixed',
    description: 'Blend of +, -, ×, and ÷ problems',
  },
];

export const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  {
    id: 'easy',
    label: 'Easy',
    summary: 'Facts within 10',
  },
  {
    id: 'standard',
    label: 'Standard',
    summary: 'Facts within 20',
  },
  {
    id: 'challenge',
    label: 'Challenge',
    summary: 'Larger mental math',
  },
];

// All symbols use PDF WinAnsiEncoding-safe characters (+, -, ×, ÷) so jsPDF/svg2pdf renders crisply.
const ADD_SUB_POOLS: Record<MathDifficulty, Record<ColorNumber, string[]>> = {
  easy: {
    1: ['1+0', '2-1', '3-2', '4-3', '5-4', '6-5', '7-6', '8-7', '9-8'],
    2: ['1+1', '2+0', '4-2', '5-3', '6-4', '7-5', '8-6', '9-7', '3-1'],
    3: ['1+2', '2+1', '5-2', '6-3', '7-4', '8-5', '9-6', '4-1', '3+0'],
    4: ['1+3', '2+2', '3+1', '6-2', '7-3', '8-4', '9-5', '5-1', '10-6'],
    5: ['1+4', '2+3', '3+2', '4+1', '7-2', '8-3', '9-4', '6-1', '10-5'],
    6: ['1+5', '2+4', '3+3', '4+2', '5+1', '8-2', '9-3', '7-1', '10-4'],
    7: ['1+6', '2+5', '3+4', '4+3', '5+2', '6+1', '9-2', '8-1', '10-3'],
    8: ['1+7', '2+6', '3+5', '4+4', '5+3', '6+2', '7+1', '9-1', '10-2'],
  },
  standard: {
    1: ['10-9', '11-10', '12-11', '13-12', '14-13', '15-14', '16-15', '17-16', '18-17'],
    2: ['10-8', '11-9', '12-10', '13-11', '14-12', '15-13', '16-14', '17-15', '19-17'],
    3: ['10-7', '11-8', '12-9', '13-10', '14-11', '15-12', '16-13', '17-14', '18-15'],
    4: ['10-6', '11-7', '12-8', '13-9', '14-10', '15-11', '16-12', '17-13', '18-14'],
    5: ['10-5', '11-6', '12-7', '13-8', '14-9', '15-10', '16-11', '17-12', '18-13'],
    6: ['11-5', '12-6', '13-7', '14-8', '15-9', '16-10', '17-11', '18-12', '19-13'],
    7: ['11-4', '12-5', '13-6', '14-7', '15-8', '16-9', '17-10', '18-11', '19-12'],
    8: ['11-3', '12-4', '13-5', '14-6', '15-7', '16-8', '17-9', '18-10', '19-11'],
  },
  challenge: {
    1: ['21-20', '25-24', '30-29', '34-33', '42-41', '50-49', '37-36', '28-27'],
    2: ['21-19', '24-22', '30-28', '35-33', '41-39', '50-48', '27-25', '33-31'],
    3: ['21-18', '25-22', '30-27', '36-33', '42-39', '50-47', '28-25', '34-31'],
    4: ['22-18', '25-21', '31-27', '36-32', '43-39', '50-46', '29-25', '34-30'],
    5: ['22-17', '26-21', '31-26', '37-32', '44-39', '50-45', '28-23', '35-30'],
    6: ['23-17', '25-19', '32-26', '38-32', '45-39', '50-44', '29-23', '34-28'],
    7: ['24-17', '26-19', '32-25', '39-32', '45-38', '50-43', '31-24', '36-29'],
    8: ['25-17', '27-19', '33-25', '40-32', '46-38', '50-42', '31-23', '37-29'],
  },
};

const MUL_DIV_POOLS: Record<MathDifficulty, Record<ColorNumber, string[]>> = {
  easy: {
    1: ['1×1', '2÷2', '3÷3', '4÷4', '5÷5', '6÷6'],
    2: ['1×2', '2×1', '4÷2', '6÷3', '8÷4', '10÷5'],
    3: ['1×3', '3×1', '6÷2', '9÷3', '12÷4', '15÷5'],
    4: ['2×2', '1×4', '4×1', '8÷2', '12÷3', '16÷4'],
    5: ['1×5', '5×1', '10÷2', '15÷3', '20÷4', '25÷5'],
    6: ['2×3', '3×2', '1×6', '12÷2', '18÷3', '24÷4'],
    7: ['1×7', '7×1', '14÷2', '21÷3', '28÷4', '35÷5'],
    8: ['2×4', '4×2', '1×8', '16÷2', '24÷3', '32÷4'],
  },
  standard: {
    1: ['4÷4', '6÷6', '7÷7', '8÷8', '9÷9', '10÷10'],
    2: ['8÷4', '10÷5', '12÷6', '14÷7', '16÷8', '18÷9'],
    3: ['12÷4', '15÷5', '18÷6', '21÷7', '24÷8', '27÷9'],
    4: ['2×2', '16÷4', '20÷5', '24÷6', '28÷7', '32÷8'],
    5: ['20÷4', '25÷5', '30÷6', '35÷7', '40÷8', '45÷9'],
    6: ['2×3', '3×2', '24÷4', '30÷5', '36÷6', '42÷7'],
    7: ['28÷4', '35÷5', '42÷6', '49÷7', '56÷8', '63÷9'],
    8: ['2×4', '4×2', '32÷4', '40÷5', '48÷6', '56÷7'],
  },
  challenge: {
    1: ['9÷9', '11÷11', '12÷12', '15÷15', '18÷18', '20÷20'],
    2: ['14÷7', '16÷8', '18÷9', '22÷11', '24÷12', '28÷14'],
    3: ['21÷7', '24÷8', '27÷9', '33÷11', '36÷12', '45÷15'],
    4: ['28÷7', '32÷8', '36÷9', '44÷11', '48÷12', '60÷15'],
    5: ['35÷7', '40÷8', '45÷9', '55÷11', '60÷12', '75÷15'],
    6: ['42÷7', '48÷8', '54÷9', '66÷11', '72÷12', '90÷15'],
    7: ['49÷7', '56÷8', '63÷9', '77÷11', '84÷12', '70÷10'],
    8: ['56÷7', '64÷8', '72÷9', '88÷11', '96÷12', '80÷10'],
  },
};

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getPool(
  colorNum: ColorNumber,
  mode: ClueMode,
  difficulty: MathDifficulty
): string[] {
  if (mode === 'numbers') {
    return [String(colorNum)];
  }
  if (mode === 'add-sub') {
    return ADD_SUB_POOLS[difficulty][colorNum];
  }
  if (mode === 'mul-div') {
    return MUL_DIV_POOLS[difficulty][colorNum];
  }
  return [
    ...ADD_SUB_POOLS[difficulty][colorNum],
    ...MUL_DIV_POOLS[difficulty][colorNum],
  ];
}

/**
 * Deterministically assigns a verified clue string for each region's target color number (1–8),
 * rotating through shuffled pools per color so adjacent regions vary naturally.
 */
export function generateRegionClues(
  colorNumbers: readonly ColorNumber[],
  mode: ClueMode,
  difficulty: MathDifficulty,
  seed: number
): string[] {
  if (mode === 'numbers') {
    return colorNumbers.map((n) => String(n));
  }

  const rand = mulberry32(seed * 7919 + 104729);
  const shuffledDecks = new Map<ColorNumber, string[]>();
  const deckCursors = new Map<ColorNumber, number>();

  const colorList: ColorNumber[] = [1, 2, 3, 4, 5, 6, 7, 8];
  for (const num of colorList) {
    const items = [...getPool(num, mode, difficulty)];
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    shuffledDecks.set(num, items);
    deckCursors.set(num, 0);
  }

  return colorNumbers.map((num) => {
    const deck = shuffledDecks.get(num) ?? [String(num)];
    const cursor = deckCursors.get(num) ?? 0;
    const expression = deck[cursor % deck.length];
    deckCursors.set(num, cursor + 1);
    return expression;
  });
}
