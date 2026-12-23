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
        d: 'M 252 56 C 238 56 236 42 250 38 C 258 22 288 20 300 32 C 316 24 344 30 344 46 C 356 49 354 62 340 62 L 256 62 Z',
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

      // Prehistoric fern fronds (cleanly spaced, plump segments so every equation fits comfortably)
      {
        id: 'dino-fern-far-left-tip',
        d: 'M 14 196 Q 48 172 88 182 L 82 212 Q 46 214 14 196 Z',
        colorNum: 4,
        lx: 58,
        ly: 196,
        fontSize: 8,
      },
      {
        id: 'dino-fern-far-left-base',
        d: 'M 88 182 Q 112 192 126 226 L 102 234 Q 90 218 82 212 Z',
        colorNum: 4,
        lx: 98,
        ly: 210,
        fontSize: 7.5,
      },
      {
        id: 'dino-fern-mid-left-tip',
        d: 'M 22 132 Q 62 120 96 146 L 80 174 Q 46 162 22 132 Z',
        colorNum: 4,
        lx: 64,
        ly: 148,
        fontSize: 8,
      },
      {
        id: 'dino-fern-mid-left-base',
        d: 'M 96 146 Q 116 164 126 202 L 104 206 Q 86 188 76 174 Z',
        colorNum: 4,
        lx: 98,
        ly: 175,
        fontSize: 7.5,
      },
      {
        id: 'dino-fern-up-left-tip',
        d: 'M 54 66 Q 98 72 118 112 L 94 126 Q 68 102 54 66 Z',
        colorNum: 4,
        lx: 88,
        ly: 101,
        fontSize: 8,
      },
      {
        id: 'dino-fern-up-left-base',
        d: 'M 118 112 Q 130 148 134 198 L 116 202 Q 108 158 92 126 Z',
        colorNum: 4,
        lx: 116,
        ly: 156,
        fontSize: 7.5,
      },
      {
        id: 'dino-fern-top-tip',
        d: 'M 134 26 Q 168 62 162 116 L 130 114 Q 124 72 134 26 Z',
        colorNum: 4,
        lx: 146,
        ly: 84,
        fontSize: 8,
      },
      {
        id: 'dino-fern-top-base',
        d: 'M 160 116 Q 162 162 158 212 L 134 210 Q 132 160 130 114 Z',
        colorNum: 4,
        lx: 145,
        ly: 162,
        fontSize: 8,
      },
      {
        id: 'dino-fern-right-tip',
        d: 'M 224 54 Q 222 104 196 142 L 170 126 Q 188 84 224 54 Z',
        colorNum: 4,
        lx: 196,
        ly: 106,
        fontSize: 8,
      },
      {
        id: 'dino-fern-right-base',
        d: 'M 196 142 Q 184 176 174 212 L 156 206 Q 162 166 170 126 Z',
        colorNum: 4,
        lx: 176,
        ly: 164,
        fontSize: 7.5,
      },

      // Meadow ground & hills (every label placed strictly in its visible unoccluded pocket)
      {
        id: 'dino-meadow-left-upper',
        d: 'M 26 256 Q 68 238 114 256 Q 152 266 178 276 L 154 294 Q 102 290 46 286 Q 20 274 26 256 Z',
        colorNum: 4,
        lx: 54,
        ly: 268,
        fontSize: 8,
      },
      {
        id: 'dino-meadow-left-lower',
        d: 'M 42 284 Q 106 290 162 296 L 176 352 Q 112 374 52 356 Q 26 328 42 284 Z',
        colorNum: 6,
        lx: 118,
        ly: 344,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-center-left',
        d: 'M 162 298 L 266 294 L 274 360 Q 212 374 148 360 L 162 298 Z',
        colorNum: 6,
        lx: 192,
        ly: 334,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-center-right',
        d: 'M 266 294 L 366 294 L 376 364 Q 326 376 274 360 L 266 294 Z',
        colorNum: 4,
        lx: 292,
        ly: 334,
        fontSize: 8.5,
      },
      {
        id: 'dino-meadow-far-right',
        d: 'M 366 294 Q 446 286 496 310 Q 516 336 480 358 Q 434 372 376 364 L 366 294 Z',
        colorNum: 6,
        lx: 438,
        ly: 340,
        fontSize: 9,
      },
      {
        id: 'dino-meadow-bottom-left',
        d: 'M 106 354 Q 168 364 236 364 L 242 396 Q 178 408 118 392 Q 94 374 106 354 Z',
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

      // Stegosaurus dorsal plates along back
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

      // Stegosaurus tail & plump tail spikes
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
        d: 'M 114 292 Q 138 276 154 260 L 172 288 Q 144 316 108 326 Z',
        colorNum: 5,
        lx: 140,
        ly: 296,
        fontSize: 8.5,
      },
      {
        id: 'dino-tail-tip',
        d: 'M 44 324 Q 78 302 114 292 L 108 326 Q 74 342 44 324 Z',
        colorNum: 8,
        lx: 88,
        ly: 316,
        fontSize: 8,
      },
      {
        id: 'dino-spike-1',
        d: 'M 78 308 Q 70 278 80 250 Q 100 270 112 294 Z',
        colorNum: 1,
        lx: 90,
        ly: 288,
        fontSize: 7.2,
      },
      {
        id: 'dino-spike-2',
        d: 'M 108 294 Q 104 262 114 232 Q 134 252 142 276 Z',
        colorNum: 2,
        lx: 120,
        ly: 270,
        fontSize: 7.5,
      },
      {
        id: 'dino-spike-3',
        d: 'M 136 278 Q 136 246 150 220 Q 168 242 168 264 Z',
        colorNum: 1,
        lx: 152,
        ly: 256,
        fontSize: 7.2,
      },

      // Stegosaurus segmented body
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
        ly: 329,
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
        ly: 329,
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

      // Foreground meadow blossom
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
      { type: 'circle', cx: 454, cy: 288, r: 2.6, fill: '#111111' },
      {
        type: 'path',
        d: 'M 454 307 Q 463 305 468 301',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.4,
      },
      { type: 'circle', cx: 264, cy: 374, r: 2.5, fill: '#111111' },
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
      // Deep space sky quadrants
      {
        id: 'space-sky-top-left',
        d: 'M 24 22 L 250 22 L 232 146 L 24 166 Z',
        colorNum: 3,
        lx: 156,
        ly: 128,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-top-right',
        d: 'M 250 22 L 516 22 L 516 176 L 308 146 Z',
        colorNum: 5,
        lx: 382,
        ly: 54,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-mid-left',
        d: 'M 24 166 L 204 150 L 182 292 L 24 316 Z',
        colorNum: 5,
        lx: 68,
        ly: 274,
        fontSize: 9.5,
      },
      {
        id: 'space-sky-mid-right',
        d: 'M 336 150 L 516 176 L 516 318 L 358 292 Z',
        colorNum: 3,
        lx: 410,
        ly: 192,
        fontSize: 9.5,
      },

      // Crescent Moon (clean Bezier crescent, wide comfortable interior)
      {
        id: 'space-moon',
        d: 'M 114 44 C 54 44 46 126 114 126 C 84 114 84 56 114 44 Z',
        colorNum: 2,
        lx: 78,
        ly: 85,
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

      // Ringed Planet (upper right — wide outer wing & thick front band)
      {
        id: 'space-planet-ring-back',
        d: 'M 446 92 Q 492 84 508 106 Q 508 124 466 130 L 456 112 Z',
        colorNum: 2,
        lx: 484,
        ly: 110,
        fontSize: 7.5,
      },
      {
        id: 'space-planet-top',
        d: 'M 392 118 A 38 38 0 0 1 468 118 Q 430 128 392 118 Z',
        colorNum: 6,
        lx: 430,
        ly: 100,
        fontSize: 8.5,
      },
      {
        id: 'space-planet-bottom',
        d: 'M 394 134 Q 430 144 466 134 A 38 38 0 0 1 394 134 Z',
        colorNum: 6,
        lx: 430,
        ly: 148,
        fontSize: 8.5,
      },
      {
        id: 'space-planet-ring-front',
        d: 'M 366 124 Q 430 148 494 124 Q 498 110 482 112 Q 430 128 378 112 Q 362 110 366 124 Z',
        colorNum: 2,
        lx: 430,
        ly: 128,
        fontSize: 7.5,
      },

      // Earth horizon at bottom (land sits flush to outer edges so ocean stays unbroken)
      {
        id: 'space-earth-ocean-left',
        d: 'M 24 334 Q 112 316 196 330 L 182 408 L 24 408 Z',
        colorNum: 7,
        lx: 152,
        ly: 368,
        fontSize: 9,
      },
      {
        id: 'space-earth-land-left',
        d: 'M 24 342 Q 86 336 118 362 Q 116 396 74 408 L 24 408 Z',
        colorNum: 4,
        lx: 68,
        ly: 374,
        fontSize: 9,
      },
      {
        id: 'space-earth-ocean-right',
        d: 'M 344 330 Q 430 316 516 334 L 516 408 L 358 408 Z',
        colorNum: 7,
        lx: 386,
        ly: 368,
        fontSize: 9,
      },
      {
        id: 'space-earth-land-right',
        d: 'M 516 342 Q 454 336 422 362 Q 424 396 466 408 L 516 408 Z',
        colorNum: 4,
        lx: 472,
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
        ly: 358,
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
        d: 'M 198 218 Q 154 248 150 296 L 204 278 Z',
        colorNum: 1,
        lx: 178,
        ly: 268,
        fontSize: 8.5,
      },
      {
        id: 'space-fin-right',
        d: 'M 342 218 Q 386 248 390 296 L 336 278 Z',
        colorNum: 1,
        lx: 362,
        ly: 268,
        fontSize: 8.5,
      },

      // Rocket Body Segments (mid cabin cleanly split left/right around porthole so both flanks have clues)
      {
        id: 'space-rocket-nose',
        d: 'M 270 34 Q 314 72 326 112 L 214 112 Q 226 72 270 34 Z',
        colorNum: 1,
        lx: 270,
        ly: 86,
        fontSize: 9.5,
      },
      {
        id: 'space-rocket-upper',
        d: 'M 214 112 L 326 112 Q 338 144 344 170 L 196 170 Q 202 144 214 112 Z',
        colorNum: 7,
        lx: 270,
        ly: 142,
        fontSize: 9.5,
      },
      {
        id: 'space-rocket-mid-left',
        d: 'M 196 170 L 270 170 L 270 254 L 204 254 Q 194 214 196 170 Z',
        colorNum: 8,
        lx: 214,
        ly: 212,
        fontSize: 8.5,
      },
      {
        id: 'space-rocket-mid-right',
        d: 'M 270 170 L 344 170 Q 346 214 336 254 L 270 254 Z',
        colorNum: 8,
        lx: 326,
        ly: 212,
        fontSize: 8.5,
      },
      {
        id: 'space-rocket-lower',
        d: 'M 204 254 L 336 254 L 324 282 L 216 282 Z',
        colorNum: 7,
        lx: 270,
        ly: 269,
        fontSize: 9,
      },
      {
        id: 'space-rocket-nozzle',
        d: 'M 232 282 L 308 282 L 316 296 L 224 296 Z',
        colorNum: 3,
        lx: 270,
        ly: 290,
        fontSize: 8,
      },

      // Porthole window (wide 18pt top bezel for clear ring label + generous glass circle)
      {
        id: 'space-window-ring',
        d: 'M 270 170 A 42 42 0 1 0 270 254 A 42 42 0 1 0 270 170 Z',
        colorNum: 1,
        lx: 270,
        ly: 180,
        fontSize: 7.5,
      },
      {
        id: 'space-window-glass',
        d: 'M 270 189 A 23 23 0 1 0 270 235 A 23 23 0 1 0 270 189 Z',
        colorNum: 2,
        lx: 270,
        ly: 212,
        fontSize: 9,
      },

      // Floating planets / meteors
      {
        id: 'space-comet-head',
        d: 'M 180 56 A 20 20 0 1 0 180 96 A 20 20 0 1 0 180 56 Z',
        colorNum: 6,
        lx: 180,
        ly: 76,
        fontSize: 8,
      },
      {
        id: 'space-meteor-bottom',
        d: 'M 476 284 A 20 20 0 1 0 476 324 A 20 20 0 1 0 476 284 Z',
        colorNum: 5,
        lx: 476,
        ly: 304,
        fontSize: 8,
      },
    ],
    decorations: [
      { type: 'circle', cx: 52, cy: 142, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 344, cy: 76, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 486, cy: 204, r: 2.2, fill: '#111111' },
      { type: 'circle', cx: 142, cy: 278, r: 2.2, fill: '#111111' },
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
      // Sky bands (horizon cleanly divided left/right of the water spout so zero pockets are unlabeled)
      {
        id: 'whale-sky-upper',
        d: 'M 24 22 L 516 22 L 516 86 L 24 86 Z',
        colorNum: 7,
        lx: 236,
        ly: 52,
        fontSize: 9.5,
      },
      {
        id: 'whale-sky-horizon-left',
        d: 'M 24 86 L 218 86 L 218 152 Q 124 138 24 154 Z',
        colorNum: 6,
        lx: 96,
        ly: 128,
        fontSize: 9,
      },
      {
        id: 'whale-sky-horizon-right',
        d: 'M 218 86 L 516 86 L 516 154 Q 442 138 370 152 Q 294 162 218 152 Z',
        colorNum: 6,
        lx: 404,
        ly: 120,
        fontSize: 9.5,
      },
      {
        id: 'whale-sun',
        d: 'M 86 40 A 34 34 0 1 0 86 108 A 34 34 0 1 0 86 40 Z',
        colorNum: 2,
        lx: 86,
        ly: 74,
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

      // Ocean background bands (upper sea cleanly divided left/right behind the whale)
      {
        id: 'whale-sea-upper-left',
        d: 'M 24 154 Q 124 138 218 152 L 218 250 Q 120 260 24 248 Z',
        colorNum: 8,
        lx: 62,
        ly: 196,
        fontSize: 9.5,
      },
      {
        id: 'whale-sea-upper-right',
        d: 'M 218 152 Q 294 162 370 152 Q 442 138 516 154 L 516 248 Q 422 232 328 242 L 218 250 Z',
        colorNum: 8,
        lx: 422,
        ly: 174,
        fontSize: 9,
      },
      {
        id: 'whale-sea-lower',
        d: 'M 24 248 Q 120 260 218 250 L 328 242 Q 422 232 516 248 L 516 346 Q 410 332 310 344 Q 192 358 24 342 Z',
        colorNum: 3,
        lx: 330,
        ly: 294,
        fontSize: 9.5,
      },

      // Sandy seabed (labels placed cleanly between corals and starfish)
      {
        id: 'whale-sand-left',
        d: 'M 24 342 Q 152 356 266 346 L 266 408 L 24 408 Z',
        colorNum: 2,
        lx: 208,
        ly: 382,
        fontSize: 9,
      },
      {
        id: 'whale-sand-right',
        d: 'M 266 346 Q 396 334 516 346 L 516 408 L 266 408 Z',
        colorNum: 6,
        lx: 326,
        ly: 382,
        fontSize: 9,
      },

      // Water Spout above whale (contiguous stem meeting smoothly at x=218)
      {
        id: 'whale-spout-left',
        d: 'M 218 148 L 218 86 Q 178 74 148 92 Q 140 108 164 114 Q 186 112 200 148 Z',
        colorNum: 7,
        lx: 178,
        ly: 100,
        fontSize: 8,
      },
      {
        id: 'whale-spout-right',
        d: 'M 218 148 L 218 86 Q 258 74 288 92 Q 296 108 272 114 Q 250 112 236 148 Z',
        colorNum: 7,
        lx: 258,
        ly: 100,
        fontSize: 8,
      },

      // Hero Friendly Whale
      {
        id: 'whale-head',
        d: 'M 102 222 Q 102 152 184 144 L 210 146 L 204 228 Q 144 236 102 222 Z',
        colorNum: 3,
        lx: 162,
        ly: 184,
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
        lx: 264,
        ly: 248,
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
        d: 'M 64 256 A 18 18 0 1 0 64 292 A 18 18 0 1 0 64 256 Z',
        colorNum: 7,
        lx: 64,
        ly: 274,
        fontSize: 8,
      },
      {
        id: 'whale-bubble-2',
        d: 'M 102 294 A 16 16 0 1 0 102 326 A 16 16 0 1 0 102 294 Z',
        colorNum: 7,
        lx: 102,
        ly: 310,
        fontSize: 7.5,
      },

      // Seaweed & Coral Reef
      {
        id: 'whale-seaweed-left',
        d: 'M 48 398 Q 34 352 50 302 Q 74 334 72 398 Z',
        colorNum: 4,
        lx: 54,
        ly: 360,
        fontSize: 8,
      },
      {
        id: 'whale-seaweed-left-2',
        d: 'M 78 398 Q 72 356 90 320 Q 112 350 104 398 Z',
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
        ly: 374,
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
        d: 'M 358 394 Q 350 354 374 334 Q 388 350 386 368 Q 402 342 420 348 Q 422 376 406 396 Z',
        colorNum: 5,
        lx: 388,
        ly: 374,
        fontSize: 8.5,
      },
      {
        id: 'whale-seaweed-right-1',
        d: 'M 434 398 Q 424 352 444 316 Q 466 346 456 398 Z',
        colorNum: 4,
        lx: 446,
        ly: 362,
        fontSize: 8,
      },
      {
        id: 'whale-seaweed-right-2',
        d: 'M 466 398 Q 464 346 488 306 Q 506 342 492 398 Z',
        colorNum: 4,
        lx: 482,
        ly: 358,
        fontSize: 8,
      },
    ],
    decorations: [
      { type: 'circle', cx: 146, cy: 208, r: 3.2, fill: '#111111' },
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
        ly: 52,
        fontSize: 9.5,
      },
      {
        id: 'bfly-sky-right',
        d: 'M 270 22 L 516 22 L 516 146 L 410 130 L 270 116 Z',
        colorNum: 7,
        lx: 334,
        ly: 52,
        fontSize: 9.5,
      },
      {
        id: 'bfly-sun',
        d: 'M 74 38 A 34 34 0 1 0 74 106 A 34 34 0 1 0 74 38 Z',
        colorNum: 2,
        lx: 74,
        ly: 72,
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
        lx: 184,
        ly: 378,
        fontSize: 9.5,
      },
      {
        id: 'bfly-hill-right',
        d: 'M 270 330 Q 402 286 516 314 L 516 408 L 270 408 Z',
        colorNum: 4,
        lx: 356,
        ly: 378,
        fontSize: 9.5,
      },

      // Left Upper Butterfly Wing
      {
        id: 'bfly-l-upper-outer',
        d: 'M 254 152 Q 168 62 76 92 Q 44 128 74 196 Q 112 222 178 214 L 254 188 Z',
        colorNum: 5,
        lx: 90,
        ly: 142,
        fontSize: 9,
      },
      {
        id: 'bfly-l-upper-inner',
        d: 'M 254 156 Q 190 102 124 126 Q 108 164 146 196 Q 194 206 254 186 Z',
        colorNum: 6,
        lx: 198,
        ly: 164,
        fontSize: 9.5,
      },
      {
        id: 'bfly-l-upper-spot',
        d: 'M 146 142 A 22 22 0 1 0 146 186 A 22 22 0 1 0 146 142 Z',
        colorNum: 1,
        lx: 146,
        ly: 164,
        fontSize: 8.5,
      },

      // Right Upper Butterfly Wing
      {
        id: 'bfly-r-upper-outer',
        d: 'M 286 152 Q 372 62 464 92 Q 496 128 466 196 Q 428 222 362 214 L 286 188 Z',
        colorNum: 5,
        lx: 450,
        ly: 142,
        fontSize: 9,
      },
      {
        id: 'bfly-r-upper-inner',
        d: 'M 286 156 Q 350 102 416 126 Q 432 164 394 196 Q 346 206 286 186 Z',
        colorNum: 6,
        lx: 342,
        ly: 164,
        fontSize: 9.5,
      },
      {
        id: 'bfly-r-upper-spot',
        d: 'M 394 142 A 22 22 0 1 0 394 186 A 22 22 0 1 0 394 142 Z',
        colorNum: 1,
        lx: 394,
        ly: 164,
        fontSize: 8.5,
      },

      // Left Lower Butterfly Wing (label cleanly positioned above spot & outside inner wing)
      {
        id: 'bfly-l-lower-outer',
        d: 'M 254 192 L 154 208 Q 108 238 134 282 Q 180 308 236 278 L 254 236 Z',
        colorNum: 8,
        lx: 156,
        ly: 230,
        fontSize: 8.5,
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
        d: 'M 172 252 A 18 18 0 1 0 172 288 A 18 18 0 1 0 172 252 Z',
        colorNum: 2,
        lx: 172,
        ly: 270,
        fontSize: 8,
      },

      // Right Lower Butterfly Wing
      {
        id: 'bfly-r-lower-outer',
        d: 'M 286 192 L 386 208 Q 432 238 406 282 Q 360 308 304 278 L 286 236 Z',
        colorNum: 8,
        lx: 384,
        ly: 230,
        fontSize: 8.5,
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
        d: 'M 368 252 A 18 18 0 1 0 368 288 A 18 18 0 1 0 368 252 Z',
        colorNum: 2,
        lx: 368,
        ly: 270,
        fontSize: 8,
      },

      // Butterfly Center Body
      {
        id: 'bfly-head',
        d: 'M 270 114 A 19 19 0 1 0 270 152 A 19 19 0 1 0 270 114 Z',
        colorNum: 5,
        lx: 270,
        ly: 133,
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

      // Left Garden Tulip (non-overlapping adjacent petals & generous leaf base)
      {
        id: 'bfly-flower-left-petal-l',
        d: 'M 42 276 Q 32 314 68 334 L 74 292 Z',
        colorNum: 1,
        lx: 56,
        ly: 308,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-left-petal-c',
        d: 'M 86 266 Q 104 294 102 334 L 68 334 Q 66 294 86 266 Z',
        colorNum: 6,
        lx: 86,
        ly: 308,
        fontSize: 8,
      },
      {
        id: 'bfly-flower-left-petal-r',
        d: 'M 128 276 Q 138 314 102 334 L 98 292 Z',
        colorNum: 1,
        lx: 115,
        ly: 308,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-left-leaf',
        d: 'M 86 402 Q 44 388 38 348 Q 70 354 86 364 Q 102 354 134 348 Q 128 388 86 402 Z',
        colorNum: 4,
        lx: 86,
        ly: 382,
        fontSize: 8.5,
      },

      // Right Garden Tulip (non-overlapping adjacent petals & generous leaf base)
      {
        id: 'bfly-flower-right-petal-l',
        d: 'M 412 276 Q 402 314 438 334 L 444 292 Z',
        colorNum: 5,
        lx: 426,
        ly: 308,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-right-petal-c',
        d: 'M 456 266 Q 474 294 472 334 L 438 334 Q 436 294 456 266 Z',
        colorNum: 2,
        lx: 456,
        ly: 308,
        fontSize: 8,
      },
      {
        id: 'bfly-flower-right-petal-r',
        d: 'M 498 276 Q 508 314 472 334 L 468 292 Z',
        colorNum: 5,
        lx: 485,
        ly: 308,
        fontSize: 7.5,
      },
      {
        id: 'bfly-flower-right-leaf',
        d: 'M 456 402 Q 414 388 408 348 Q 440 354 456 364 Q 472 354 504 348 Q 498 388 456 402 Z',
        colorNum: 4,
        lx: 456,
        ly: 382,
        fontSize: 8.5,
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
      {
        type: 'path',
        d: 'M 262 116 Q 246 84 226 84',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.8,
      },
      { type: 'circle', cx: 224, cy: 84, r: 3.5, fill: '#111111' },
      {
        type: 'path',
        d: 'M 278 116 Q 294 84 314 84',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 1.8,
      },
      { type: 'circle', cx: 316, cy: 84, r: 3.5, fill: '#111111' },
      // Tulip stems connect petals to leaf cup without crossing leaf labels
      {
        type: 'path',
        d: 'M 86 334 L 86 364',
        fill: 'none',
        stroke: '#111111',
        strokeWidth: 2,
      },
      {
        type: 'path',
        d: 'M 456 334 L 456 364',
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
