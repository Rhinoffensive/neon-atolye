import type { Doc, PathItem, PlanSettings, StripProfile, TextItem } from './types';
import { boardEqualizer } from '../templates';
import { BOARD_COLORS, centredBoard } from '../board';
import { channelForColor } from '../controller';
import { flattenPath } from '../geom/svgpath';
import { boundsOf } from '../geom/vec';

let counter = 0;
export function uid(prefix = 'id'): string {
  counter = (counter + 1) % 1e6;
  return `${prefix}_${Date.now().toString(36)}${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** 6x12 mm side-bend silicone neon, 12 V, 120 LED/m, cut every 25 mm. */
export function defaultProfile(over: Partial<StripProfile> = {}): StripProfile {
  return {
    id: uid('prof'),
    name: 'Kırmızı 6 mm',
    color: '#ff2a3a',
    jacketColor: '#f5e1e3',
    cutUnit: 25,
    ledsPerUnit: 3,
    ledPitch: 25 / 3,
    blindCutAnywhere: true,
    width: 6,
    height: 12,
    rMinWarn: 30,
    rMinHard: 12,
    capFeed: 8,
    capBlind: 4,
    cableExit: 'bottom',
    wattPerM: 8,
    voltage: 12,
    maxRunMm: 5000,
    diffusion: 0.6,
    stockMm: 10000,
    ...over,
  };
}

export const ledPitchOf = (p: Pick<StripProfile, 'cutUnit' | 'ledsPerUnit'>): number =>
  p.cutUnit / Math.max(1, p.ledsPerUnit);

/** Bring documents saved by older versions up to date (fills new fields). */
export function normalizeDoc(d: Doc): Doc {
  const base = defaultProfile();
  return {
    ...d,
    settings: { ...defaultSettings(), ...d.settings },
    profiles: d.profiles.map((p) => {
      const q = { ...base, ...p };
      if (!(p as Partial<StripProfile>).ledsPerUnit)
        q.ledsPerUnit = Math.max(1, Math.round(q.cutUnit / (p.ledPitch || q.cutUnit / 3)));
      if ((p as Partial<StripProfile>).blindCutAnywhere === undefined) q.blindCutAnywhere = true;
      q.ledPitch = ledPitchOf(q);
      return q;
    }),
  };
}

export const PRESET_COLORS: { name: string; color: string; jacket: string }[] = [
  { name: 'Buz mavisi', color: '#3aa0ff', jacket: '#e8f1fb' },
  { name: 'Mavi', color: '#2f6bff', jacket: '#dfe8ff' },
  { name: 'Kırmızı', color: '#ff2a3a', jacket: '#f5e1e3' },
  { name: 'Altın sarısı', color: '#ffb31a', jacket: '#f7edd9' },
  { name: 'Sarı', color: '#ffd21f', jacket: '#f8f1d8' },
  { name: 'Amber', color: '#ff9a1a', jacket: '#f8e9d6' },
  { name: 'Turuncu', color: '#ff6a1a', jacket: '#f8e6da' },
  { name: 'Pembe', color: '#ff3fb4', jacket: '#f8e2f0' },
  { name: 'Mor', color: '#a64dff', jacket: '#ece2f8' },
  { name: 'Yeşil', color: '#2dff6a', jacket: '#e2f5e8' },
  { name: 'Sıcak beyaz', color: '#ffd9a0', jacket: '#f4f1ea' },
  { name: 'Soğuk beyaz', color: '#e8f4ff', jacket: '#f2f4f6' },
];

export function defaultSettings(): PlanSettings {
  return {
    clearance: 2,
    freeEndMode: 'lit',
    cornerAngle: 35,
    maxFilletDeviation: 3,
    maxPieceLength: 1500,
    joinTolerance: 1.5,
    entry: null,
    standoff: 20,
    board: null,
  };
}

export function defaultText(profileId: string, over: Partial<TextItem> = {}): TextItem {
  return {
    id: uid('txt'),
    kind: 'text',
    profileId,
    x: 0,
    y: 0,
    rotation: 0,
    text: 'eczane',
    fontId: 'HersheySans1',
    capHeight: 120,
    letterSpacing: 0,
    lineSpacing: 1.6,
    ...over,
  };
}

/**
 * Strip on hand per colour (mm): what the starting project and the Ultima Online templates are
 * planned against. There is one blue roll, ice blue; the starting project calls it "Mavi".
 */
const STOCK_ON_HAND: Record<string, number> = {
  'Buz mavisi': 3000,
  Mavi: 3000,
  Yeşil: 2000,
  Sarı: 2000,
  Amber: 4000,
  Kırmızı: 3000,
};

/** Strip on hand of a preset colour (mm); colours that are not on hand count as a 10 m roll. */
export const stockOnHand = (colorName?: string): number => (colorName ? STOCK_ON_HAND[colorName] : undefined) ?? 10000;

/** The project the app opens with (and "Yeni proje"): the equalizer for a 100 × 70 cm MDF. */
export function newDoc(): Doc {
  const groupId = uid('grp');
  const profiles: StripProfile[] = [];
  const parts = boardEqualizer();
  const items: PathItem[] = parts.map((part) => {
    const preset = PRESET_COLORS.find((c) => c.color === part.color);
    const prof = defaultProfile({
      name: `${part.name} 6 mm`,
      color: part.color,
      jacketColor: preset?.jacket ?? '#f2f4f6',
      stockMm: stockOnHand(part.name),
    });
    profiles.push(prof);
    return {
      id: uid('path'),
      kind: 'path',
      name: `Ekolayzır · ${part.name}`,
      profileId: prof.id,
      x: 0,
      y: 0,
      rotation: 0,
      d: part.d,
      groupId,
      // RGB controller wiring by level: blue bars on B, green and yellow on G, amber and red on R
      channel: channelForColor(part.color),
    };
  });
  // a 100 × 70 cm board painted black, centred on the neon
  const centre = boundsOf(parts.flatMap((p) => flattenPath(p.d, 2).map((s) => s.pts)));
  const settings = { ...defaultSettings(), board: centredBoard(1000, 700, centre, BOARD_COLORS[0].color) };
  return { version: 1, name: 'Ekolayzır 100×70', profiles, items, settings };
}
