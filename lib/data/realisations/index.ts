// ============================================================
// AGRÉGATEUR DES BATCHES DE RÉALISATIONS
// ============================================================
// L'agent hebdomadaire ajoute un nouveau fichier de batch chaque
// semaine (nom = `YYYY-WNN.ts`), exporte `export const BATCH:
// RealisationData[] = [...]`, puis ajoute son import + spread ici.
//
// Convention du nom de fichier :
//   - 2026-W18.ts  → semaine ISO 18 de 2026
//   - 2026-W19.ts  → semaine ISO 19 de 2026
//   - etc.
//
// Cet index alimente `lib/realisations.ts`. Le batch initial (30
// réalisations seedées au lancement du site) reste dans
// `lib/data/mock.ts → REALISATIONS`.
// ============================================================

import type { RealisationData } from '../mock';
import { BATCH as W19 } from './2026-W19';
import { BATCH as W20 } from './2026-W20';
import { BATCH as W21 } from './2026-W21';
import { BATCH as W22 } from './2026-W22';
import { BATCH as W23 } from './2026-W23';
import { BATCH as W24 } from './2026-W24';
import { BATCH as W25 } from './2026-W25';
import { BATCH as W26 } from './2026-W26';
import { BATCH as W27 } from './2026-W27';
import { BATCH as W28 } from './2026-W28';
import { BATCH as W29 } from './2026-W29';
import { BATCH as W30 } from './2026-W30';
import { BATCH as W31 } from './2026-W31';
import { BATCH as W32 } from './2026-W32';
import { BATCH as W33 } from './2026-W33';
import { BATCH as W34 } from './2026-W34';
import { BATCH as W35 } from './2026-W35';
import { BATCH as W36 } from './2026-W36';
import { BATCH as W37 } from './2026-W37';
import { BATCH as W38 } from './2026-W38';
import { BATCH as W39 } from './2026-W39';
import { BATCH as W40 } from './2026-W40';
import { BATCH as W41 } from './2026-W41';
import { BATCH as W42 } from './2026-W42';
import { BATCH as W43 } from './2026-W43';
import { BATCH as W44 } from './2026-W44';
import { BATCH as W45 } from './2026-W45';
import { BATCH as W46 } from './2026-W46';
import { BATCH as W47 } from './2026-W47';
import { BATCH as W48 } from './2026-W48';
import { BATCH as W49 } from './2026-W49';
import { BATCH as W50 } from './2026-W50';
import { BATCH as W51 } from './2026-W51';

// === Batches hebdomadaires (à enrichir chaque semaine) ===
// Format : import { BATCH as W18 } from './2026-W18';
//          puis ajouter ...W18 dans le tableau ci-dessous.

export const BATCHES_HEBDO: RealisationData[] = [
  ...W19,
  ...W20,
  ...W21,
  ...W22,
  ...W23,
  ...W24,
  ...W25,
  ...W26,
  ...W27,
  ...W28,
  ...W29,
  ...W30,
  ...W31,
  ...W32,
  ...W33,
  ...W34,
  ...W35,
  ...W36,
  ...W37,
  ...W38,
  ...W39,
  ...W40,
  ...W41,
  ...W42,
  ...W43,
  ...W44,
  ...W45,
  ...W46,
  ...W47,
  ...W48,
  ...W49,
  ...W50,
  ...W51,
];
