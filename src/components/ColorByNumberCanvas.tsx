import type {
  ClueMode,
  ColorNumber,
  HostTier,
  MathDifficulty,
  PaperConfig,
  SceneId,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { COLORING_SCENES } from '../data/coloringScenes';
import { CLUE_MODE_OPTIONS, DIFFICULTY_OPTIONS, generateRegionClues } from '../utils/mathClues';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white outlines with text color key',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'crayon-studio',
    name: 'Crayon Studio',
    description: 'Vibrant crayon scribble key & bold color numerals',
    isPro: true,
    swatchClasses: ['bg-[#E11D2E]', 'bg-[#FACC15]', 'bg-[#2563EB]'],
  },
  {
    id: 'pastel-classroom',
    name: 'Pastel Classroom',
    description: 'Warm ivory paper with soft classroom-pastel swatches',
    isPro: true,
    swatchClasses: ['bg-[#FDFBF7]', 'bg-[#E57373]', 'bg-[#64B5F6]'],
  },
  {
    id: 'classic-storybook',
    name: 'Classic Storybook',
    description: 'Navy double-rule border, serif type & heritage palette',
    isPro: true,
    swatchClasses: ['bg-[#1B365D]', 'bg-[#A6864B]', 'bg-[#2E6F5E]'],
  },
];

interface SwatchSpec {
  num: ColorNumber;
  name: string;
  fill: string;
  numFill: string;
  contrastInk: '#111111' | '#FFFFFF';
}

interface ThemePalette {
  pageFill: string;
  frameStroke: string | null;
  frameWidth: number;
  innerFrameStroke: string | null;
  accentRuleStroke: string;
  outlineStroke: string;
  headingFill: string;
  subtitleFill: string;
  mutedTextFill: string;
  clueFill: string;
  headerBandFill: string | null;
  headerBandText: string | null;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  keyStyle: 'monochrome-box' | 'crayon-scribble' | 'pastel-tile' | 'classic-tile';
  swatches: Record<ColorNumber, SwatchSpec>;
}

const STANDARD_SWATCHES: Record<ColorNumber, SwatchSpec> = {
  1: { num: 1, name: 'Red', fill: '#E11D2E', numFill: '#DC2626', contrastInk: '#FFFFFF' },
  2: { num: 2, name: 'Yellow', fill: '#FDE047', numFill: '#CA8A04', contrastInk: '#111111' },
  3: { num: 3, name: 'Blue', fill: '#2563EB', numFill: '#1D4ED8', contrastInk: '#FFFFFF' },
  4: { num: 4, name: 'Green', fill: '#65A30D', numFill: '#4D7C0F', contrastInk: '#FFFFFF' },
  5: { num: 5, name: 'Purple', fill: '#7C3AED', numFill: '#6D28D9', contrastInk: '#FFFFFF' },
  6: { num: 6, name: 'Orange', fill: '#F97316', numFill: '#EA580C', contrastInk: '#FFFFFF' },
  7: { num: 7, name: 'Sky Blue', fill: '#38BDF8', numFill: '#0284C7', contrastInk: '#111111' },
  8: { num: 8, name: 'Teal', fill: '#0D9488', numFill: '#0F766E', contrastInk: '#FFFFFF' },
};

const PASTEL_SWATCHES: Record<ColorNumber, SwatchSpec> = {
  1: { num: 1, name: 'Coral', fill: '#F08080', numFill: '#C04848', contrastInk: '#111111' },
  2: { num: 2, name: 'Butter', fill: '#F9E28C', numFill: '#A67C00', contrastInk: '#111111' },
  3: { num: 3, name: 'Cobalt', fill: '#7AA7E5', numFill: '#2E5B9A', contrastInk: '#111111' },
  4: { num: 4, name: 'Sage', fill: '#8CC999', numFill: '#357446', contrastInk: '#111111' },
  5: { num: 5, name: 'Lavender', fill: '#B695DC', numFill: '#644491', contrastInk: '#111111' },
  6: { num: 6, name: 'Peach', fill: '#F6B17A', numFill: '#B35B1A', contrastInk: '#111111' },
  7: { num: 7, name: 'Aqua', fill: '#8BD9E8', numFill: '#1F7A8C', contrastInk: '#111111' },
  8: { num: 8, name: 'Pine', fill: '#6BB5A2', numFill: '#226958', contrastInk: '#111111' },
};

const CLASSIC_SWATCHES: Record<ColorNumber, SwatchSpec> = {
  1: { num: 1, name: 'Crimson', fill: '#B8333A', numFill: '#9E242B', contrastInk: '#FFFFFF' },
  2: { num: 2, name: 'Ochre', fill: '#E5B94E', numFill: '#9A7214', contrastInk: '#111111' },
  3: { num: 3, name: 'Cobalt', fill: '#2B548C', numFill: '#1E3F6B', contrastInk: '#FFFFFF' },
  4: { num: 4, name: 'Forest', fill: '#4A7C59', numFill: '#355E42', contrastInk: '#FFFFFF' },
  5: { num: 5, name: 'Plum', fill: '#6D4C7D', numFill: '#543763', contrastInk: '#FFFFFF' },
  6: { num: 6, name: 'Amber', fill: '#D97B38', numFill: '#B25C1E', contrastInk: '#FFFFFF' },
  7: { num: 7, name: 'Cerulean', fill: '#5B9EC4', numFill: '#2F6F94', contrastInk: '#FFFFFF' },
  8: { num: 8, name: 'Teal', fill: '#2E6F6D', numFill: '#1F5452', contrastInk: '#FFFFFF' },
};

const THEME_PALETTES: Record<ThemeId, ThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: null,
    frameWidth: 0,
    innerFrameStroke: null,
    accentRuleStroke: '#CBD5E1',
    outlineStroke: '#111111',
    headingFill: '#111111',
    subtitleFill: '#475569',
    mutedTextFill: '#64748B',
    clueFill: '#1E293B',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    keyStyle: 'monochrome-box',
    swatches: STANDARD_SWATCHES,
  },
  'crayon-studio': {
    pageFill: '#FFFFFF',
    frameStroke: null,
    frameWidth: 0,
    innerFrameStroke: null,
    accentRuleStroke: '#E2E8F0',
    outlineStroke: '#18181B',
    headingFill: '#0F172A',
    subtitleFill: '#475569',
    mutedTextFill: '#64748B',
    clueFill: '#1E293B',
    headerBandFill: '#1E293B',
    headerBandText: '#FFFFFF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    keyStyle: 'crayon-scribble',
    swatches: STANDARD_SWATCHES,
  },
  'pastel-classroom': {
    pageFill: '#FDFBF7',
    frameStroke: '#D8CFC2',
    frameWidth: 1,
    innerFrameStroke: null,
    accentRuleStroke: '#DDD3C5',
    outlineStroke: '#2B3440',
    headingFill: '#2B3440',
    subtitleFill: '#5C6673',
    mutedTextFill: '#788290',
    clueFill: '#2B3440',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    keyStyle: 'pastel-tile',
    swatches: PASTEL_SWATCHES,
  },
  'classic-storybook': {
    pageFill: '#FFFFFF',
    frameStroke: '#1B365D',
    frameWidth: 1.4,
    innerFrameStroke: '#1B365D',
    accentRuleStroke: '#A6864B',
    outlineStroke: '#1B2A41',
    headingFill: '#1B365D',
    subtitleFill: '#495D7A',
    mutedTextFill: '#62748E',
    clueFill: '#1B2A41',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    keyStyle: 'classic-tile',
    swatches: CLASSIC_SWATCHES,
  },
};

const COLOR_NUMBERS: ColorNumber[] = [1, 2, 3, 4, 5, 6, 7, 8];

// Pure flat vector crayon-scribble silhouette centered in a 52 x 22 local box (no filters/gradients).
const CRAYON_SCRIBBLE_PATH =
  'M 4 15 C 8 9 14 4 19 6 C 21 7 15 13 18 14 C 22 15 28 5 33 6 C 36 7 29 14 33 15 C 37 16 43 7 47 9 C 50 11 47 17 42 18 C 37 19 34 15 30 18 C 26 20 20 17 15 19 C 10 20 2 19 4 15 Z';

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

export interface ColorByNumberCanvasProps {
  sceneId: SceneId;
  clueMode: ClueMode;
  difficulty: MathDifficulty;
  seed: number;
  title: string;
  directions: string;
  showStudentHeader: boolean;
  showColorNames: boolean;
  includeAnswerKey: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ColorByNumberCanvas({
  sceneId,
  clueMode,
  difficulty,
  seed,
  title,
  directions,
  showStudentHeader,
  showColorNames,
  includeAnswerKey,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ColorByNumberCanvasProps) {
  const scene = COLORING_SCENES[sceneId];
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const clues = generateRegionClues(
    scene.regions.map((region) => region.colorNum),
    clueMode,
    difficulty,
    seed
  );

  const pageCount = includeAnswerKey ? 2 : 1;
  const pages = includeAnswerKey ? (['worksheet', 'answer-key'] as const) : (['worksheet'] as const);

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const hasInsetFrame = Boolean(palette.frameStroke);
  const contentInset = hasInsetFrame ? 16 : 4;
  const contentX = innerX + contentInset;
  const contentW = innerW - contentInset * 2;

  const displayTitle = clampText(title || scene.defaultTitle, 46);
  const displayDirections = clampText(
    directions || 'Solve each problem and color the section using the key below.',
    84
  );

  const modeOption =
    CLUE_MODE_OPTIONS.find((item) => item.id === clueMode) ?? CLUE_MODE_OPTIONS[1];
  const diffOption =
    DIFFICULTY_OPTIONS.find((item) => item.id === difficulty) ?? DIFFICULTY_OPTIONS[0];
  const footerMeta =
    clueMode === 'numbers'
      ? `${scene.shortLabel} · ${modeOption.shortLabel}`
      : `${scene.shortLabel} · ${modeOption.shortLabel} (${diffOption.label})`;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Vertical layout geometry
  const footerY = innerY + innerH - (hasInsetFrame ? 14 : 6);
  const keyBandHeight = 76;
  const keyTopY = footerY - 16 - keyBandHeight;

  const renderHeader = (isAnswerKey: boolean) => {
    const headerTop = innerY + (hasInsetFrame ? 14 : 2);
    const showNameRow = showStudentHeader && !isAnswerKey;
    const isCentered = themeId === 'classic-storybook';

    if (themeId === 'crayon-studio' && palette.headerBandFill) {
      const bandH = showNameRow ? 54 : 50;
      const bandY = innerY;
      return {
        headerBottomY: bandY + bandH + (showNameRow ? 26 : 12),
        node: (
          <g>
            <rect
              x={innerX}
              y={bandY}
              width={innerW}
              height={bandH}
              rx={6}
              fill={palette.headerBandFill}
            />
            <text
              x={innerX + 16}
              y={bandY + 25}
              fill={palette.headerBandText ?? '#FFFFFF'}
              fontFamily={palette.titleFont}
              fontSize={18}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {isAnswerKey ? `${displayTitle} - Answer Key` : displayTitle}
            </text>
            <text
              x={innerX + 16}
              y={bandY + 42}
              fill="#CBD5E1"
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {isAnswerKey
                ? 'Completed color reference sheet for teachers and parents.'
                : displayDirections}
            </text>
            {showNameRow ? (
              <g>
                <text
                  x={contentX}
                  y={bandY + bandH + 18}
                  fill={palette.headingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  Name:
                </text>
                <line
                  x1={contentX + 36}
                  y1={bandY + bandH + 19}
                  x2={contentX + 286}
                  y2={bandY + bandH + 19}
                  stroke="#94A3B8"
                  strokeWidth={0.9}
                />
                <text
                  x={contentX + contentW - 146}
                  y={bandY + bandH + 18}
                  fill={palette.headingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  Date:
                </text>
                <line
                  x1={contentX + contentW - 114}
                  y1={bandY + bandH + 19}
                  x2={contentX + contentW}
                  y2={bandY + bandH + 19}
                  stroke="#94A3B8"
                  strokeWidth={0.9}
                />
              </g>
            ) : null}
          </g>
        ),
      };
    }

    const titleY = headerTop + 20;
    const subY = titleY + 17;
    const studentY = subY + 22;
    const ruleY = showNameRow ? studentY + 10 : subY + 11;

    return {
      headerBottomY: ruleY + 8,
      node: (
        <g>
          <text
            x={isCentered ? centerX : contentX}
            y={titleY}
            fill={palette.headingFill}
            fontFamily={palette.titleFont}
            fontSize={themeId === 'classic-storybook' ? 21 : 19}
            fontWeight={700}
            textAnchor={isCentered ? 'middle' : 'start'}
            dominantBaseline="alphabetic"
          >
            {isAnswerKey ? `${displayTitle} - Answer Key` : displayTitle}
          </text>
          <text
            x={isCentered ? centerX : contentX}
            y={subY}
            fill={palette.subtitleFill}
            fontFamily={palette.bodyFont}
            fontSize={10}
            fontWeight={400}
            textAnchor={isCentered ? 'middle' : 'start'}
            dominantBaseline="alphabetic"
          >
            {isAnswerKey
              ? 'Completed color reference sheet for teachers and parents.'
              : displayDirections}
          </text>
          {showNameRow ? (
            <g>
              <text
                x={contentX}
                y={studentY}
                fill={palette.headingFill}
                fontFamily={palette.bodyFont}
                fontSize={10}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                Name:
              </text>
              <line
                x1={contentX + 36}
                y1={studentY + 1}
                x2={contentX + 274}
                y2={studentY + 1}
                stroke="#94A3B8"
                strokeWidth={0.9}
              />
              <text
                x={contentX + contentW - 144}
                y={studentY}
                fill={palette.headingFill}
                fontFamily={palette.bodyFont}
                fontSize={10}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                Date:
              </text>
              <line
                x1={contentX + contentW - 112}
                y1={studentY + 1}
                x2={contentX + contentW}
                y2={studentY + 1}
                stroke="#94A3B8"
                strokeWidth={0.9}
              />
            </g>
          ) : null}
          <line
            x1={contentX}
            y1={ruleY}
            x2={contentX + contentW}
            y2={ruleY}
            stroke={palette.accentRuleStroke}
            strokeWidth={themeId === 'classic-storybook' ? 1 : 0.75}
          />
        </g>
      ),
    };
  };

  const renderColorKey = (isAnswerKey: boolean) => {
    const colW = contentW / 8;
    const effectiveShowNames =
      palette.keyStyle === 'monochrome-box' ? true : showColorNames;

    return (
      <g>
        <line
          x1={contentX}
          y1={keyTopY}
          x2={contentX + contentW}
          y2={keyTopY}
          stroke={palette.accentRuleStroke}
          strokeWidth={0.75}
        />

        {COLOR_NUMBERS.map((num, idx) => {
          const swatch = palette.swatches[num];
          const cellCenterX = contentX + colW * idx + colW / 2;

          // Ink Saver Worksheet (Page 1): crisp black-and-white outlined box + bold numeral + color name
          if (palette.keyStyle === 'monochrome-box' && !isAnswerKey) {
            const boxW = Math.min(54, colW - 8);
            const boxH = 44;
            const boxX = cellCenterX - boxW / 2;
            const boxY = keyTopY + 14;
            return (
              <g key={num}>
                <rect
                  x={boxX}
                  y={boxY}
                  width={boxW}
                  height={boxH}
                  rx={5}
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth={1.15}
                />
                <text
                  x={cellCenterX}
                  y={boxY + 21}
                  fill="#111111"
                  fontFamily={palette.titleFont}
                  fontSize={16}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {num}
                </text>
                <line
                  x1={boxX + 6}
                  y1={boxY + 26}
                  x2={boxX + boxW - 6}
                  y2={boxY + 26}
                  stroke="#CBD5E1"
                  strokeWidth={0.75}
                />
                <text
                  x={cellCenterX}
                  y={boxY + 38}
                  fill="#111111"
                  fontFamily={palette.bodyFont}
                  fontSize={8.5}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {swatch.name}
                </text>
              </g>
            );
          }

          // Crayon Studio (inspired by reference image): bold colored numeral + vector crayon scribble
          if (palette.keyStyle === 'crayon-scribble') {
            const scribbleScale = Math.min(1.04, (colW - 6) / 52);
            const scribbleX = cellCenterX - (52 * scribbleScale) / 2;
            const scribbleY = keyTopY + 32;
            return (
              <g key={num}>
                <text
                  x={cellCenterX}
                  y={keyTopY + 28}
                  fill={swatch.numFill}
                  fontFamily={palette.titleFont}
                  fontSize={21}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {num}
                </text>
                <g transform={`translate(${scribbleX}, ${scribbleY}) scale(${scribbleScale})`}>
                  <path
                    d={CRAYON_SCRIBBLE_PATH}
                    fill={swatch.fill}
                    stroke="#18181B"
                    strokeWidth={1.1}
                    strokeLinejoin="round"
                  />
                </g>
                {effectiveShowNames ? (
                  <text
                    x={cellCenterX}
                    y={keyTopY + 68}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={8}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {swatch.name}
                  </text>
                ) : null}
              </g>
            );
          }

          // Pastel Classroom, Classic Storybook, or Ink Saver Page 2 Answer Key: colored swatch tiles
          const tileW = Math.min(48, colW - 10);
          const tileH = 18;
          const tileX = cellCenterX - tileW / 2;
          const tileY = keyTopY + 35;
          const tileRadius = palette.keyStyle === 'classic-tile' ? 2 : 5;

          return (
            <g key={num}>
              <text
                x={cellCenterX}
                y={keyTopY + 27}
                fill={
                  palette.keyStyle === 'monochrome-box'
                    ? '#111111'
                    : swatch.numFill
                }
                fontFamily={palette.titleFont}
                fontSize={18}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {num}
              </text>
              <rect
                x={tileX}
                y={tileY}
                width={tileW}
                height={tileH}
                rx={tileRadius}
                fill={swatch.fill}
                stroke={palette.outlineStroke}
                strokeWidth={0.9}
              />
              {effectiveShowNames ? (
                <text
                  x={cellCenterX}
                  y={keyTopY + 67}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {swatch.name}
                </text>
              ) : null}
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <>
      {pages.map((pageKind, pageIndex) => {
        const isAnswerKey = pageKind === 'answer-key';
        const pageNumber = pageIndex + 1;
        const { headerBottomY, node: headerNode } = renderHeader(isAnswerKey);

        const artAvailH = Math.max(240, keyTopY - headerBottomY - 12);
        const artAvailW = contentW;
        const artScale = Math.min(
          artAvailW / scene.viewWidth,
          artAvailH / scene.viewHeight
        );
        const artDrawW = scene.viewWidth * artScale;
        const artDrawH = scene.viewHeight * artScale;
        const artOffsetX = contentX + (artAvailW - artDrawW) / 2;
        const artOffsetY = headerBottomY + (artAvailH - artDrawH) / 2;

        return (
          <div
            key={`${paper.id}-${pageKind}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - ${isAnswerKey ? 'Answer Key' : 'Worksheet'} (Page ${pageNumber} of ${pageCount})`}
            >
              {/* Full-bleed flat background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Optional subtle safe-margin border for framed themes */}
              {palette.frameStroke ? (
                <rect
                  x={innerX}
                  y={innerY}
                  width={innerW}
                  height={innerH}
                  fill="none"
                  stroke={palette.frameStroke}
                  strokeWidth={palette.frameWidth}
                />
              ) : null}

              {/* Classic Storybook inner double-rule frame */}
              {palette.innerFrameStroke ? (
                <rect
                  x={innerX + 4}
                  y={innerY + 4}
                  width={innerW - 8}
                  height={innerH - 8}
                  fill="none"
                  stroke={palette.innerFrameStroke}
                  strokeWidth={0.6}
                />
              ) : null}

              {/* Sheet Header */}
              {headerNode}

              {/* Pure Vector Coloring Illustration (Paths -> Decorations -> Labels z-order) */}
              <g transform={`translate(${artOffsetX}, ${artOffsetY}) scale(${artScale})`}>
                {/* Layer 1: Coloring region shapes */}
                {scene.regions.map((region) => {
                  const swatch = palette.swatches[region.colorNum];
                  const fillColor = isAnswerKey ? swatch.fill : '#FFFFFF';
                  return (
                    <path
                      key={region.id}
                      d={region.d}
                      fill={fillColor}
                      stroke={palette.outlineStroke}
                      strokeWidth={region.strokeWidth ?? 1.45}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Layer 2: Non-numbered decorative vector accents (eyes, smiles, stems, stars) */}
                {scene.decorations.map((dec, idx) =>
                  dec.type === 'circle' ? (
                    <circle
                      key={`dec-${idx}`}
                      cx={dec.cx ?? 0}
                      cy={dec.cy ?? 0}
                      r={dec.r ?? 2}
                      fill={dec.fill ?? palette.outlineStroke}
                    />
                  ) : (
                    <path
                      key={`dec-${idx}`}
                      d={dec.d ?? ''}
                      fill={dec.fill ?? 'none'}
                      stroke={dec.stroke ?? palette.outlineStroke}
                      strokeWidth={dec.strokeWidth ?? 1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )
                )}

                {/* Layer 3: Region math clues & answer-key numbers (always above shapes) */}
                {scene.regions.map((region, idx) => {
                  const swatch = palette.swatches[region.colorNum];
                  const labelText = isAnswerKey
                    ? String(region.colorNum)
                    : (clues[idx] ?? String(region.colorNum));
                  const labelFill = isAnswerKey ? swatch.contrastInk : palette.clueFill;
                  const baseSize = region.fontSize ?? 8.5;
                  const adjustedSize =
                    !isAnswerKey && labelText.length >= 5
                      ? Math.max(6.8, baseSize - 1.1)
                      : !isAnswerKey && labelText.length === 1
                        ? baseSize + 1.4
                        : baseSize;

                  return (
                    <text
                      key={`${region.id}-label`}
                      x={region.lx}
                      y={region.ly}
                      fill={labelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={adjustedSize}
                      fontWeight={isAnswerKey ? 700 : 600}
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {labelText}
                    </text>
                  );
                })}
              </g>

              {/* Bottom 1–8 Color Key */}
              {renderColorKey(isAnswerKey)}

              {/* Footer Metadata & Conditional Free Watermark */}
              <text
                x={contentX}
                y={footerY}
                fill={palette.mutedTextFill}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                dominantBaseline="alphabetic"
              >
                {footerMeta}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#999999"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={contentX + contentW}
                y={footerY}
                fill={palette.headingFill}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pageCount}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
