import type { ColorNumber, SceneId } from '../types/print';

export interface ColoringRegion {
  id: string;
  d: string;
  colorNum: ColorNumber;
  lx: number;
  ly: number;
  fontSize?: number;
  strokeWidth?: number;
}

export interface SceneDecoration {
  type: 'circle' | 'path';
  cx?: number;
  cy?: number;
  r?: number;
  d?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface ColoringScene {
  id: SceneId;
  name: string;
  shortLabel: string;
  defaultTitle: string;
  description: string;
  viewWidth: number;
  viewHeight: number;
  regions: ColoringRegion[];
  decorations: SceneDecoration[];
}

export const SCENE_ARTBOARD = {
  width: 540,
  height: 430,
} as const;

export const COLORING_SCENES: Record<SceneId, ColoringScene> = {
  stegosaurus: {
    id: 'stegosaurus',
    name: 'Stegosaurus Meadow',
    shortLabel: 'Dinosaur',
    defaultTitle: 'Dinosaur Math Color-by-Number',
    description: 'Stegosaurus, ferns, sun & meadow blossoms',
    viewWidth: SCENE_ARTBOARD.width,
    viewHeight: SCENE_ARTBOARD.height,
    regions: [
      // Sky clouds & sun
      {
        id: 'dino-cloud-1',
        d: 'M 255 56 C 242 56 238 42 252 38 C 258 22 288 20 300 32 C 316 24 344 30 344 46 C 356 49 354 62 340 62 L 258 62 Z',
        colorNum: 7,
        lx: 298,
        ly: 46,
        fontSize: 9,
      },
      {
        id: 'dino-cloud-2',
        d: 'M 326 86 C 315 86 314 74 326 71 C 334 60 362 60 372 70 C 386 67 404 74 402 85 C 412 88 408 98 394 98 L 328 98 Z',
        colorNum: 7,
        lx: 364,
        ly: 84,
        fontSize: 8.5,
      },
      {
        id: 'dino-sun',
        d: 'M 470 72 A 40 40 0 1 0 470 152 A 40 40 0 1 0 470 72 Z',
        colorNum: 2,
        lx: 470,
        ly: 112,
        fontSize: 10,
      },

      // Prehistoric fern fronds (left cluster)
      {
        id: 'dino-fern-far-left-tip',
        d: 'M 18 192 Q 52 174 86 184 L 78 206 Q 48 206 18 192 Z',
        colorNum: 4,
        lx: 56,
        ly: 193,
        fontSize: 8,
      },
      {
        id: 'dino-fern-far-left-base',
        d: 'M 86 184 Q 116 194 134 222 L 112 228 Q 96 212 78 206 Z',
        colorNum: 4,
        lx: 105,
        ly: 207,
        fontSize: 8,
      },
      {
        id: 'dino-fern-mid-left-tip',
        d: 'M 32 134 Q 68 128 98 152 L 84 170 Q 56 156 32 134 Z',
        colorNum: 4,
        lx: 69,
        ly: 150,
        fontSize: 8,
      },
      {
        id: 'dino-fern-mid-left-base',
        d: 'M 98 152 Q 124 172 138 214 L 118 218 Q 104 188 84 170 Z',
        colorNum: 4,
        lx: 112,
        ly: 184,
        fontSize: 8,
      },
      {
        id: 'dino-fern-up-left-tip',
        d: 'M 64 74 Q 100 84 120 120 L 98 130 Q 78 106 64 74 Z',
        colorNum: 4,
        lx: 93,
        ly: 106,
        fontSize: 8,
      },
      {
        id: 'dino-fern-up-left-base',
        d: 'M 120 120 Q 138 156 144 214 L 126 214 Q 116 164 98 130 Z',
        colorNum: 4,
        lx: 124,
        ly: 168,
        fontSize: 8,
      },
      {
        id: 'dino-fern-top-tip',
        d: 'M 134 38 Q 160 68 158 118 L 136 116 Q 130 78 134 38 Z',
        colorNum: 4,
        lx: 145,
        ly: 88,
        fontSize: 8,
      },
      {
        id: 'dino-fern-top-base',
        d: 'M 158 118 Q 160 166 156 218 L 140 216 Q 138 164 136 116 Z',
        colorNum: 4,
        lx: 148,
        ly: 168,
        fontSize: 8,
      },
      {
        id: 'dino-fern-right-tip',
        d: 'M 218 66 Q 214 108 188 144 L 168 132 Q 186 94 218 66 Z',
        colorNum: 4,
        lx: 192,
        ly: 112,
        fontSize: 8,
      },
      {
        id: 'dino-fern-right-base',
        d: 'M 188 144 Q 174 180 164 218 L 152 216 Q 158 172 168 132 Z',
        colorNum: 4,
        lx: 168,
        ly: 174,
        fontSize: 7.5,
      },

      // Meadow ground & hills (rendered behind dino legs & tail)
      {
        id: 'dino-meadow-left-upper',
        d: 'M 42 254 Q 82 232 138 242 Q 166 250 184 268 L 154 294 Q 102 290 54 282 Q 36 270 42 254 Z',
        colorNum: 4,
        lx: 108,
        ly: 266,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-left-lower',
        d: 'M 52 284 Q 106 290 162 296 L 180 340 Q 112 356 62 340 Q 34 320 52 284 Z',
        colorNum: 6,
        lx: 98,
        ly: 320,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-center-left',
        d: 'M 162 298 L 266 294 L 274 358 Q 212 374 148 360 L 162 298 Z',
        colorNum: 6,
        lx: 214,
        ly: 336,
        fontSize: 9,
      },
      {
        id: 'dino-meadow-center-right',
        d: 'M 266 294 L 382 294 L 394 362 Q 332 378 274 358 L 266 294 Z',
        colorNum: 4,
        lx: 328,
        ly: 336,
        fontSize: 9,
      },
      {
        id: 'dino-meadow-far-right',
        d: 'M 382 294 Q 446 286 492 308 Q 512 332 480 356 Q 438 370 394 362 L 382 294 Z',
        colorNum: 6,
        lx: 446,
        ly: 330,
        fontSize: 9,
      },
      {
        id: 'dino-meadow-bottom-left',
        d: 'M 108 352 Q 168 364 236 364 L 242 396 Q 178 408 118 392 Q 94 374 108 352 Z',
        colorNum: 4,
        lx: 174,
        ly: 382,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-bottom-right',
        d: 'M 288 362 Q 354 368 424 356 Q 448 378 416 396 Q 354 410 286 398 L 288 362 Z',
        colorNum: 6,
        lx: 358,
        ly: 384,
        fontSize: 8.5,
      },

      // Stegosaurus dorsal plates along back (signature plates)
      {
        id: 'dino-plate-1',
        d: 'M 178 228 Q 148 204 160 184 Q 186 184 206 202 Z',
        colorNum: 3,
        lx: 180,
        ly: 204,
        fontSize: 8,
      },
      {
        id: 'dino-plate-2',
        d: 'M 204 198 Q 186 154 208 134 Q 238 144 246 174 Z',
        colorNum: 3,
        lx: 219,
        ly: 168,
        fontSize: 8.5,
      },
      {
        id: 'dino-plate-3',
        d: 'M 248 166 Q 246 106 276 92 Q 306 112 302 152 Z',
        colorNum: 3,
        lx: 277,
        ly: 132,
        fontSize: 9,
      },
      {
        id: 'dino-plate-4',
        d: 'M 304 152 Q 320 96 350 100 Q 370 124 356 164 Z',
        colorNum: 3,
        lx: 336,
        ly: 136,
        fontSize: 9,
      },
      {
        id: 'dino-plate-5',
        d: 'M 358 166 Q 386 124 410 140 Q 416 170 394 194 Z',
        colorNum: 3,
        lx: 388,
        ly: 164,
        fontSize: 8.5,
      },
      {
        id: 'dino-plate-6',
        d: 'M 398 198 Q 430 176 446 194 Q 442 218 416 226 Z',
        colorNum: 3,
        lx: 422,
        ly: 204,
        fontSize: 8,
      },

      // Stegosaurus tail & tail spikes
      {
        id: 'dino-tail-base',
        d: 'M 176 226 Q 198 206 226 206 L 238 258 Q 204 274 172 288 L 154 260 Q 168 244 176 226 Z',
        colorNum: 8,
        lx: 198,
        ly: 248,
        fontSize: 8.5,
      },
      {
        id: 'dino-tail-mid',
        d: 'M 114 294 Q 138 278 154 260 L 172 288 Q 144 316 104 326 Z',
        colorNum: 5,
        lx: 140,
        ly: 298,
        fontSize: 8.5,
      },
      {
        id: 'dino-tail-tip',
        d: 'M 54 326 Q 82 316 114 294 L 104 326 Q 76 336 54 326 Z',
        colorNum: 8,
        lx: 88,
        ly: 319,
        fontSize: 7.5,
      },
      {
        id: 'dino-spike-1',
        d: 'M 94 304 L 78 262 L 110 292 Z',
        colorNum: 1,
        lx: 93,
        ly: 288,
        fontSize: 7,
      },
      {
        id: 'dino-spike-2',
        d: 'M 114 290 L 108 242 L 134 278 Z',
        colorNum: 2,
        lx: 118,
        ly: 274,
        fontSize: 7.5,
      },
      {
        id: 'dino-spike-3',
        d: 'M 136 274 L 140 232 L 158 262 Z',
        colorNum: 1,
        lx: 144,
        ly: 259,
        fontSize: 7,
      },

      // Stegosaurus segmented body (bold arched back & striped flanks)
      {
        id: 'dino-body-rear',
        d: 'M 226 206 Q 238 170 272 158 L 284 222 Q 258 244 238 258 Z',
        colorNum: 5,
        lx: 256,
        ly: 206,
        fontSize: 9,
      },
      {
        id: 'dino-body-top-center',
        d: 'M 272 158 Q 312 146 346 160 L 336 220 Q 308 214 284 222 Z',
        colorNum: 8,
        lx: 310,
        ly: 186,
        fontSize: 9.5,
      },
      {
        id: 'dino-body-belly',
        d: 'M 238 258 Q 272 224 336 220 L 344 266 Q 296 278 244 270 Z',
        colorNum: 5,
        lx: 294,
        ly: 248,
        fontSize: 9,
      },
      {
        id: 'dino-body-shoulder',
        d: 'M 346 160 Q 382 174 402 204 L 382 262 Q 362 268 344 266 L 336 220 Z',
        colorNum: 8,
        lx: 368,
        ly: 218,
        fontSize: 9,
      },

      // Stegosaurus neck & friendly head
      {
        id: 'dino-neck',
        d: 'M 402 204 Q 434 234 440 274 L 414 282 Q 402 252 382 262 Z',
        colorNum: 5,
        lx: 412,
        ly: 248,
        fontSize: 8.5,
      },
      {
        id: 'dino-head',
        d: 'M 414 282 Q 438 270 462 282 Q 478 294 468 308 Q 446 320 418 312 Q 402 302 414 282 Z',
        colorNum: 2,
        lx: 438,
        ly: 299,
        fontSize: 8.5,
      },

      // Stegosaurus legs & feet
      {
        id: 'dino-leg-back-left',
        d: 'M 232 264 L 266 268 L 260 322 L 226 320 Z',
        colorNum: 8,
        lx: 246,
        ly: 295,
        fontSize: 8.5,
      },
      {
        id: 'dino-foot-back-left',
        d: 'M 224 320 L 264 322 L 268 336 L 222 336 Z',
        colorNum: 6,
        lx: 245,
        ly: 330,
        fontSize: 7.5,
      },
      {
        id: 'dino-leg-front-left',
        d: 'M 314 268 L 348 266 L 352 322 L 318 322 Z',
        colorNum: 8,
        lx: 333,
        ly: 295,
        fontSize: 8.5,
      },
      {
        id: 'dino-foot-front-left',
        d: 'M 316 322 L 356 322 L 360 336 L 314 336 Z',
        colorNum: 6,
        lx: 336,
        ly: 330,
        fontSize: 7.5,
      },
      {
        id: 'dino-leg-front-right',
        d: 'M 358 264 L 388 260 L 392 312 L 362 314 Z',
        colorNum: 5,
        lx: 375,
        ly: 288,
        fontSize: 8,
      },

      // Foreground meadow blossom (echoing reference image)
      {
        id: 'dino-flower-center',
        d: 'M 264 364 L 274 378 L 292 380 L 278 392 L 284 408 L 264 398 L 244 408 L 250 392 L 236 380 L 254 378 Z',
        colorNum: 1,
        lx: 264,
        ly: 389,
        fontSize: 8,
      },
    ],
    decorations: [
      // Friendly eye dot & smile on the Stegosaurus head
      { type: 'circle', cx: 452, cy: 289, r: 2.6, fill: '#111111' },
      {
        type: 'path',
        d: 'M 454 307 Q 463 305 468 301',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.4,
      },
      // Flower bud dot
      { type: 'circle', cx: 264, cy: 374, r: 2.8, fill: '#111111' },
    ],
  },

  'space-rocket': {
    id: 'space-rocket',
    name: 'Space Rocket Launch',
    shortLabel: 'Rocket',
    defaultTitle: 'Space Rocket Math Color-by-Number',
    description: 'Rocket ship, ringed planet, moon & stars',
    viewWidth: SCENE_ARTBOARD.width,
    viewHeight: SCENE_ARTBOARD.height,
    regions: [
      // Deep space sky quadrants (large, open, clean to color)
      {
        id: 'space-sky-top-left',
        d: 'M 24 22 L 250 22 L 232 146 L 24 166 Z',
        colorNum: 3,
        lx: 98,
        ly: 68,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-top-right',
        d: 'M 250 22 L 516 22 L 516 176 L 308 146 Z',
        colorNum: 5,
        lx: 386,
        ly: 58,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-mid-left',
        d: 'M 24 166 L 204 150 L 182 292 L 24 316 Z',
        colorNum: 5,
        lx: 78,
        ly: 236,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-mid-right',
        d: 'M 336 150 L 516 176 L 516 318 L 358 292 Z',
        colorNum: 3,
        lx: 454,
        ly: 244,
        fontSize: 9.5,
      },

      // Crescent Moon (upper left)
      {
        id: 'space-moon',
        d: 'M 106 54 A 34 34 0 1 0 132 114 A 26 26 0 1 1 106 54 Z',
        colorNum: 2,
        lx: 84,
        ly: 96,
        fontSize: 8.5,
      },

      // Big chunky stars
      {
        id: 'space-star-left',
        d: 'M 118 176 L 126 196 L 148 198 L 131 212 L 136 234 L 118 222 L 100 234 L 105 212 L 88 198 L 110 196 Z',
        colorNum: 2,
        lx: 118,
        ly: 209,
        fontSize: 8,
      },
      {
        id: 'space-star-right',
        d: 'M 432 218 L 440 238 L 462 240 L 445 254 L 450 274 L 432 262 L 414 274 L 419 254 L 402 240 L 424 238 Z',
        colorNum: 2,
        lx: 432,
        ly: 250,
        fontSize: 8,
      },

      // Ringed Planet (upper right)
      {
        id: 'space-planet-ring-back',
        d: 'M 374 134 Q 422 92 486 106 Q 496 116 482 126 Q 428 118 374 134 Z',
        colorNum: 2,
        lx: 462,
        ly: 112,
        fontSize: 7.5,
      },
      {
        id: 'space-planet-top',
        d: 'M 396 116 A 36 36 0 0 1 464 114 Q 430 124 396 116 Z',
        colorNum: 6,
        lx: 430,
        ly: 102,
        fontSize: 8.5,
      },
      {
        id: 'space-planet-bottom',
        d: 'M 396 128 Q 430 138 464 128 A 36 36 0 0 1 396 128 Z',
        colorNum: 6,
        lx: 430,
        ly: 146,
        fontSize: 8.5,
      },
      {
        id: 'space-planet-ring-front',
        d: 'M 372 134 Q 428 152 488 124 Q 492 114 480 116 Q 428 136 376 124 Q 366 126 372 134 Z',
        colorNum: 2,
        lx: 428,
        ly: 132,
        fontSize: 7.5,
      },

      // Earth horizon at bottom
      {
        id: 'space-earth-ocean-left',
        d: 'M 24 334 Q 112 316 196 330 L 182 408 L 24 408 Z',
        colorNum: 7,
        lx: 98,
        ly: 374,
        fontSize: 9.5,
      },
      {
        id: 'space-earth-land-left',
        d: 'M 54 344 Q 108 338 142 362 Q 134 396 86 402 Q 44 388 54 344 Z',
        colorNum: 4,
        lx: 96,
        ly: 372,
        fontSize: 9,
      },
      {
        id: 'space-earth-ocean-right',
        d: 'M 344 330 Q 430 316 516 334 L 516 408 L 358 408 Z',
        colorNum: 7,
        lx: 438,
        ly: 374,
        fontSize: 9.5,
      },
      {
        id: 'space-earth-land-right',
        d: 'M 384 352 Q 440 340 482 362 Q 478 398 424 402 Q 380 390 384 352 Z',
        colorNum: 4,
        lx: 432,
        ly: 374,
        fontSize: 9,
      },
      {
        id: 'space-earth-center-ocean',
        d: 'M 196 330 Q 270 322 344 330 L 358 408 L 182 408 Z',
        colorNum: 7,
        lx: 270,
        ly: 392,
        fontSize: 8.5,
      },

      // Rocket Exhaust Flames
      {
        id: 'space-flame-outer',
        d: 'M 228 294 L 312 294 Q 324 342 270 382 Q 216 342 228 294 Z',
        colorNum: 6,
        lx: 270,
        ly: 356,
        fontSize: 9,
      },
      {
        id: 'space-flame-inner',
        d: 'M 246 294 L 294 294 Q 298 326 270 346 Q 242 326 246 294 Z',
        colorNum: 2,
        lx: 270,
        ly: 318,
        fontSize: 8.5,
      },

      // Rocket Fins
      {
        id: 'space-fin-left',
        d: 'M 206 218 Q 160 248 156 296 L 208 278 Z',
        colorNum: 1,
        lx: 184,
        ly: 268,
        fontSize: 8.5,
      },
      {
        id: 'space-fin-right',
        d: 'M 334 218 Q 380 248 384 296 L 332 278 Z',
        colorNum: 1,
        lx: 356,
        ly: 268,
        fontSize: 8.5,
      },

      // Rocket Body Segments
      {
        id: 'space-rocket-nose',
        d: 'M 270 34 Q 312 72 324 114 L 216 114 Q 228 72 270 34 Z',
        colorNum: 1,
        lx: 270,
        ly: 88,
        fontSize: 9.5,
      },
      {
        id: 'space-rocket-upper',
        d: 'M 216 114 L 324 114 Q 334 150 336 178 L 204 178 Q 206 150 216 114 Z',
        colorNum: 7,
        lx: 270,
        ly: 146,
        fontSize: 9.5,
      },
      {
        id: 'space-rocket-mid',
        d: 'M 204 178 L 336 178 Q 336 216 330 246 L 210 246 Q 204 216 204 178 Z',
        colorNum: 8,
        lx: 222,
        ly: 214,
        fontSize: 8.5,
      },
      {
        id: 'space-rocket-lower',
        d: 'M 210 246 L 330 246 L 320 280 L 220 280 Z',
        colorNum: 7,
        lx: 270,
        ly: 265,
        fontSize: 9,
      },
      {
        id: 'space-rocket-nozzle',
        d: 'M 232 280 L 308 280 L 316 296 L 224 296 Z',
        colorNum: 3,
        lx: 270,
        ly: 290,
        fontSize: 8,
      },

      // Porthole window (ring + glass)
      {
        id: 'space-window-ring',
        d: 'M 270 176 A 36 36 0 1 0 270 248 A 36 36 0 1 0 270 176 Z',
        colorNum: 1,
        lx: 300,
        ly: 212,
        fontSize: 7.5,
      },
      {
        id: 'space-window-glass',
        d: 'M 270 186 A 26 26 0 1 0 270 238 A 26 26 0 1 0 270 186 Z',
        colorNum: 2,
        lx: 270,
        ly: 213,
        fontSize: 9.5,
      },

      // Floating cosmic clouds/meteors for extra variety
      {
        id: 'space-comet-head',
        d: 'M 180 62 A 18 18 0 1 0 180 98 A 18 18 0 1 0 180 62 Z',
        colorNum: 6,
        lx: 180,
        ly: 81,
        fontSize: 8,
      },
      {
        id: 'space-meteor-bottom',
        d: 'M 476 286 A 18 18 0 1 0 476 322 A 18 18 0 1 0 476 286 Z',
        colorNum: 5,
        lx: 476,
        ly: 305,
        fontSize: 8,
      },
    ],
    decorations: [
      { type: 'circle', cx: 52, cy: 138, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 356, cy: 78, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 486, cy: 204, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 146, cy: 272, r: 2.2, fill: '#111111' },
    ],
  },

  'ocean-whale': {
    id: 'ocean-whale',
    name: 'Ocean Whale Adventure',
    shortLabel: 'Whale',
    defaultTitle: 'Ocean Whale Math Color-by-Number',
    description: 'Friendly whale, water spout, waves & coral reef',
    viewWidth: SCENE_ARTBOARD.width,
    viewHeight: SCENE_ARTBOARD.height,
    regions: [
      // Sky bands
      {
        id: 'whale-sky-upper',
        d: 'M 24 22 L 516 22 L 516 86 L 24 86 Z',
        colorNum: 7,
        lx: 270,
        ly: 50,
        fontSize: 9.5,
      },
      {
        id: 'whale-sky-horizon',
        d: 'M 24 86 L 516 86 L 516 154 Q 442 138 370 152 Q 290 166 210 150 Q 118 134 24 154 Z',
        colorNum: 6,
        lx: 454,
        ly: 120,
        fontSize: 9.5,
      },
      {
        id: 'whale-sun',
        d: 'M 86 42 A 34 34 0 1 0 86 110 A 34 34 0 1 0 86 42 Z',
        colorNum: 2,
        lx: 86,
        ly: 77,
        fontSize: 9.5,
      },
      {
        id: 'whale-cloud',
        d: 'M 366 66 C 354 66 352 52 366 49 C 374 34 408 32 420 46 C 436 40 462 48 460 62 C 474 66 468 78 454 78 L 368 78 Z',
        colorNum: 7,
        lx: 414,
        ly: 62,
        fontSize: 9,
      },

      // Ocean background bands
      {
        id: 'whale-sea-upper',
        d: 'M 24 154 Q 118 134 210 150 Q 290 166 370 152 Q 442 138 516 154 L 516 248 Q 422 232 328 248 Q 222 266 122 246 Q 68 236 24 248 Z',
        colorNum: 8,
        lx: 74,
        ly: 196,
        fontSize: 9.5,
      },
      {
        id: 'whale-sea-lower',
        d: 'M 24 248 Q 68 236 122 246 Q 222 266 328 248 Q 422 232 516 248 L 516 346 Q 410 332 310 344 Q 192 358 24 342 Z',
        colorNum: 3,
        lx: 468,
        ly: 298,
        fontSize: 9.5,
      },

      // Sandy seabed
      {
        id: 'whale-sand-left',
        d: 'M 24 342 Q 152 356 266 346 L 266 408 L 24 408 Z',
        colorNum: 2,
        lx: 158,
        ly: 382,
        fontSize: 9.5,
      },
      {
        id: 'whale-sand-right',
        d: 'M 266 346 Q 396 334 516 346 L 516 408 L 266 408 Z',
        colorNum: 6,
        lx: 382,
        ly: 382,
        fontSize: 9.5,
      },

      // Water Spout above whale
      {
        id: 'whale-spout-left',
        d: 'M 214 146 Q 204 106 168 88 Q 144 82 142 104 Q 168 106 196 146 Z',
        colorNum: 7,
        lx: 176,
        ly: 106,
        fontSize: 8,
      },
      {
        id: 'whale-spout-right',
        d: 'M 222 146 Q 232 104 268 86 Q 292 80 294 102 Q 268 106 238 146 Z',
        colorNum: 7,
        lx: 258,
        ly: 106,
        fontSize: 8,
      },

      // Hero Friendly Whale (divided cleanly into coloring segments)
      {
        id: 'whale-head',
        d: 'M 102 222 Q 102 152 184 144 L 210 146 L 204 228 Q 144 236 102 222 Z',
        colorNum: 3,
        lx: 158,
        ly: 192,
        fontSize: 9.5,
      },
      {
        id: 'whale-back',
        d: 'M 210 146 Q 282 146 334 184 L 314 236 Q 260 232 204 228 Z',
        colorNum: 3,
        lx: 266,
        ly: 194,
        fontSize: 9.5,
      },
      {
        id: 'whale-tail-stock',
        d: 'M 334 184 Q 378 212 406 216 L 398 248 Q 354 252 314 236 Z',
        colorNum: 8,
        lx: 358,
        ly: 224,
        fontSize: 9,
      },
      {
        id: 'whale-fluke-top',
        d: 'M 404 216 Q 434 168 476 174 Q 466 212 414 232 Z',
        colorNum: 3,
        lx: 444,
        ly: 198,
        fontSize: 8.5,
      },
      {
        id: 'whale-fluke-bottom',
        d: 'M 414 232 Q 466 238 480 274 Q 434 282 398 248 Z',
        colorNum: 8,
        lx: 444,
        ly: 258,
        fontSize: 8.5,
      },
      {
        id: 'whale-belly-front',
        d: 'M 102 222 Q 144 236 204 228 L 212 284 Q 142 286 106 254 Q 98 238 102 222 Z',
        colorNum: 7,
        lx: 158,
        ly: 258,
        fontSize: 9,
      },
      {
        id: 'whale-belly-rear',
        d: 'M 204 228 Q 260 232 314 236 Q 288 282 212 284 Z',
        colorNum: 5,
        lx: 256,
        ly: 258,
        fontSize: 9,
      },
      {
        id: 'whale-flipper',
        d: 'M 218 258 Q 256 266 276 306 Q 238 318 210 286 Z',
        colorNum: 8,
        lx: 242,
        ly: 290,
        fontSize: 8.5,
      },

      // Bubbles
      {
        id: 'whale-bubble-1',
        d: 'M 64 256 A 16 16 0 1 0 64 288 A 16 16 0 1 0 64 256 Z',
        colorNum: 7,
        lx: 64,
        ly: 273,
        fontSize: 8,
      },
      {
        id: 'whale-bubble-2',
        d: 'M 98 296 A 14 14 0 1 0 98 324 A 14 14 0 1 0 98 296 Z',
        colorNum: 7,
        lx: 98,
        ly: 311,
        fontSize: 7.5,
      },

      // Seaweed & Coral Reef
      {
        id: 'whale-seaweed-left',
        d: 'M 54 398 Q 38 352 54 304 Q 76 336 74 398 Z',
        colorNum: 4,
        lx: 58,
        ly: 360,
        fontSize: 8,
      },
      {
        id: 'whale-seaweed-left-2',
        d: 'M 80 398 Q 74 358 92 322 Q 112 350 102 398 Z',
        colorNum: 4,
        lx: 92,
        ly: 366,
        fontSize: 8,
      },
      {
        id: 'whale-coral-left',
        d: 'M 116 392 Q 108 352 132 332 Q 146 350 144 366 Q 158 340 176 346 Q 180 374 164 394 Z',
        colorNum: 1,
        lx: 146,
        ly: 372,
        fontSize: 8.5,
      },
      {
        id: 'whale-starfish',
        d: 'M 272 344 L 282 366 L 306 368 L 288 384 L 294 406 L 272 394 L 250 406 L 256 384 L 238 368 L 262 366 Z',
        colorNum: 1,
        lx: 272,
        ly: 380,
        fontSize: 8,
      },
      {
        id: 'whale-coral-right',
        d: 'M 332 394 Q 324 354 348 334 Q 362 350 360 368 Q 376 342 394 348 Q 396 376 380 396 Z',
        colorNum: 5,
        lx: 362,
        ly: 372,
        fontSize: 8.5,
      },
      {
        id: 'whale-seaweed-right-1',
        d: 'M 432 398 Q 422 352 442 316 Q 464 346 454 398 Z',
        colorNum: 4,
        lx: 444,
        ly: 362,
        fontSize: 8,
      },
      {
        id: 'whale-seaweed-right-2',
        d: 'M 464 398 Q 462 346 486 306 Q 504 342 490 398 Z',
        colorNum: 4,
        lx: 480,
        ly: 358,
        fontSize: 8,
      },
    ],
    decorations: [
      { type: 'circle', cx: 146, cy: 208, r: 3.4, fill: '#111111' },
      {
        type: 'path',
        d: 'M 104 226 Q 132 240 162 232',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.6,
      },
    ],
  },

  'garden-butterfly': {
    id: 'garden-butterfly',
    name: 'Garden Butterfly Bloom',
    shortLabel: 'Butterfly',
    defaultTitle: 'Butterfly Garden Math Color-by-Number',
    description: 'Symmetric butterfly wings, tulips, sun & hills',
    viewWidth: SCENE_ARTBOARD.width,
    viewHeight: SCENE_ARTBOARD.height,
    regions: [
      // Sky backdrop
      {
        id: 'bfly-sky-left',
        d: 'M 24 22 L 270 22 L 270 116 L 130 130 L 24 146 Z',
        colorNum: 7,
        lx: 184,
        ly: 58,
        fontSize: 9.5,
      },
      {
        id: 'bfly-sky-right',
        d: 'M 270 22 L 516 22 L 516 146 L 410 130 L 270 116 Z',
        colorNum: 7,
        lx: 342,
        ly: 58,
        fontSize: 9.5,
      },
      {
        id: 'bfly-sun',
        d: 'M 74 38 A 34 34 0 1 0 74 106 A 34 34 0 1 0 74 38 Z',
        colorNum: 2,
        lx: 74,
        ly: 73,
        fontSize: 9.5,
      },
      {
        id: 'bfly-cloud-right',
        d: 'M 382 70 C 370 70 370 56 382 53 C 392 38 426 36 438 50 C 454 44 478 52 476 66 C 488 70 484 82 470 82 L 384 82 Z',
        colorNum: 7,
        lx: 430,
        ly: 66,
        fontSize: 9,
      },

      // Rolling meadow hills (bottom)
      {
        id: 'bfly-hill-left',
        d: 'M 24 314 Q 138 286 270 330 L 270 408 L 24 408 Z',
        colorNum: 4,
        lx: 178,
        ly: 378,
        fontSize: 9.5,
      },
      {
        id: 'bfly-hill-right',
        d: 'M 270 330 Q 402 286 516 314 L 516 408 L 270 408 Z',
        colorNum: 4,
        lx: 362,
        ly: 378,
        fontSize: 9.5,
      },

      // Left Upper Butterfly Wing (3 bands + medallion)
      {
        id: 'bfly-l-upper-outer',
        d: 'M 254 152 Q 168 62 76 92 Q 44 128 74 196 Q 112 222 178 214 L 254 188 Z',
        colorNum: 5,
        lx: 112,
        ly: 120,
        fontSize: 9,
      },
      {
        id: 'bfly-l-upper-inner',
        d: 'M 254 156 Q 190 102 124 126 Q 108 164 146 196 Q 194 206 254 186 Z',
        colorNum: 6,
        lx: 196,
        ly: 162,
        fontSize: 9.5,
      },
      {
        id: 'bfly-l-upper-spot',
        d: 'M 146 142 A 22 22 0 1 0 146 186 A 22 22 0 1 0 146 142 Z',
        colorNum: 1,
        lx: 146,
        ly: 165,
        fontSize: 8.5,
      },

      // Right Upper Butterfly Wing (symmetric mirror)
      {
        id: 'bfly-r-upper-outer',
        d: 'M 286 152 Q 372 62 464 92 Q 496 128 466 196 Q 428 222 362 214 L 286 188 Z',
        colorNum: 5,
        lx: 428,
        ly: 120,
        fontSize: 9,
      },
      {
        id: 'bfly-r-upper-inner',
        d: 'M 286 156 Q 350 102 416 126 Q 432 164 394 196 Q 346 206 286 186 Z',
        colorNum: 6,
        lx: 344,
        ly: 162,
        fontSize: 9.5,
      },
      {
        id: 'bfly-r-upper-spot',
        d: 'M 394 142 A 22 22 0 1 0 394 186 A 22 22 0 1 0 394 142 Z',
        colorNum: 1,
        lx: 394,
        ly: 165,
        fontSize: 8.5,
      },

      // Left Lower Butterfly Wing (main + inner + spot)
      {
        id: 'bfly-l-lower-outer',
        d: 'M 254 192 L 154 208 Q 108 238 134 282 Q 180 308 236 278 L 254 236 Z',
        colorNum: 8,
        lx: 158,
        ly: 256,
        fontSize: 9,
      },
      {
        id: 'bfly-l-lower-inner',
        d: 'M 254 198 L 194 218 Q 178 248 202 268 Q 230 274 252 240 Z',
        colorNum: 3,
        lx: 222,
        ly: 244,
        fontSize: 8.5,
      },
      {
        id: 'bfly-l-lower-spot',
        d: 'M 172 252 A 16 16 0 1 0 172 284 A 16 16 0 1 0 172 252 Z',
        colorNum: 2,
        lx: 172,
        ly: 269,
        fontSize: 8,
      },

      // Right Lower Butterfly Wing (symmetric mirror)
      {
        id: 'bfly-r-lower-outer',
        d: 'M 286 192 L 386 208 Q 432 238 406 282 Q 360 308 304 278 L 286 236 Z',
        colorNum: 8,
        lx: 382,
        ly: 256,
        fontSize: 9,
      },
      {
        id: 'bfly-r-lower-inner',
        d: 'M 286 198 L 346 218 Q 362 248 338 268 Q 310 274 288 240 Z',
        colorNum: 3,
        lx: 318,
        ly: 244,
        fontSize: 8.5,
      },
      {
        id: 'bfly-r-lower-spot',
        d: 'M 368 252 A 16 16 0 1 0 368 284 A 16 16 0 1 0 368 252 Z',
        colorNum: 2,
        lx: 368,
        ly: 269,
        fontSize: 8,
      },

      // Butterfly Center Body (Head, Thorax, Abdomen)
      {
        id: 'bfly-head',
        d: 'M 270 116 A 18 18 0 1 0 270 152 A 18 18 0 1 0 270 116 Z',
        colorNum: 5,
        lx: 270,
        ly: 135,
        fontSize: 8.5,
      },
      {
        id: 'bfly-thorax',
        d: 'M 254 150 Q 270 144 286 150 L 288 202 Q 270 208 252 202 Z',
        colorNum: 3,
        lx: 270,
        ly: 178,
        fontSize: 8.5,
      },
      {
        id: 'bfly-abdomen',
        d: 'M 254 202 Q 270 208 286 202 L 282 268 Q 270 286 258 268 Z',
        colorNum: 8,
        lx: 270,
        ly: 240,
        fontSize: 8.5,
      },

      // Left Garden Tulip
      {
        id: 'bfly-flower-left-petal-l',
        d: 'M 54 276 Q 42 308 72 330 L 82 292 Z',
        colorNum: 1,
        lx: 65,
        ly: 306,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-left-petal-c',
        d: 'M 82 272 Q 100 296 96 330 L 72 330 Q 68 296 82 272 Z',
        colorNum: 6,
        lx: 84,
        ly: 308,
        fontSize: 8,
      },
      {
        id: 'bfly-flower-left-petal-r',
        d: 'M 112 276 Q 124 308 96 330 L 88 292 Z',
        colorNum: 1,
        lx: 104,
        ly: 306,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-left-leaf',
        d: 'M 84 398 Q 50 374 44 342 Q 74 352 84 378 Q 98 352 126 344 Q 118 378 84 398 Z',
        colorNum: 4,
        lx: 84,
        ly: 374,
        fontSize: 8,
      },

      // Right Garden Tulip
      {
        id: 'bfly-flower-right-petal-l',
        d: 'M 428 276 Q 416 308 446 330 L 456 292 Z',
        colorNum: 5,
        lx: 439,
        ly: 306,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-right-petal-c',
        d: 'M 456 272 Q 474 296 470 330 L 446 330 Q 442 296 456 272 Z',
        colorNum: 2,
        lx: 458,
        ly: 308,
        fontSize: 8,
      },
      {
        id: 'bfly-flower-right-petal-r',
        d: 'M 486 276 Q 498 308 470 330 L 462 292 Z',
        colorNum: 5,
        lx: 478,
        ly: 306,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-right-leaf',
        d: 'M 458 398 Q 424 374 418 342 Q 448 352 458 378 Q 472 352 500 344 Q 492 378 458 398 Z',
        colorNum: 4,
        lx: 458,
        ly: 374,
        fontSize: 8,
      },

      // Center Daisy Accent on Meadow
      {
        id: 'bfly-center-daisy',
        d: 'M 270 336 L 280 354 L 300 356 L 284 370 L 290 390 L 270 378 L 250 390 L 256 370 L 240 356 L 260 354 Z',
        colorNum: 1,
        lx: 270,
        ly: 367,
        fontSize: 8,
      },
    ],
    decorations: [
      // Butterfly curled antennae
      {
        type: 'path',
        d: 'M 262 118 Q 246 84 226 84',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.8,
      },
      { type: 'circle', cx: 224, cy: 84, r: 3.5, fill: '#111111' },
      {
        type: 'path',
        d: 'M 278 118 Q 294 84 314 84',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.8,
      },
      { type: 'circle', cx: 316, cy: 84, r: 3.5, fill: '#111111' },
      // Tulip stems
      {
        type: 'path',
        d: 'M 84 330 L 84 398',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 2,
      },
      {
        type: 'path',
        d: 'M 458 330 L 458 398',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 2,
      },
    ],
  },
};

export const SCENE_LIST: ColoringScene[] = [
  COLORING_SCENES.stegosaurus,
  COLORING_SCENES['space-rocket'],
  COLORING_SCENES['ocean-whale'],
  COLORING_SCENES['garden-butterfly'],
];
