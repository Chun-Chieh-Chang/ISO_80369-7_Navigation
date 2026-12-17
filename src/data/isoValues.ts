/**
 * ISO 80369-7 / ISO 80369-20 values that several screens, exports and helpers repeat.
 * One place to read them, one formatter to print them. Sentences in the data files stay
 * literal; src/utils/isoValues.test.ts fails if any of them drifts from this table.
 */

export interface IsoValue {
  /** Lower end of a range, or the value itself. */
  lo: number;
  /** Upper end of a range. */
  hi?: number;
  /** Unit with its leading space, as the text prints it (' N', ' kPa', ' µm'). */
  unit: string;
  /** Decimals printed for lo and hi. */
  dec: number | [number, number];
  /** Separator between the ends of a range. */
  sep: string;
  /** Text before the value ('≤', 'Ra ≤ '). */
  prefix?: string;
  /** Where the value comes from. */
  source: string;
}

export const ISO_VALUES = {
  /** Pre-assembly axial force. */
  preAssemblyForce: { lo: 26.5, hi: 27.5, unit: ' N', dec: 1, sep: '–', source: 'ISO 80369-20 H.4 a), X.4 b)' },
  /** Pre-assembly collar torque of lock connectors. */
  preAssemblyTorqueLock: { lo: 0.08, hi: 0.12, unit: ' N·m', dec: 2, sep: '–', source: 'ISO 80369-20 H.4 a), X.4 b)' },
  /** Pre-assembly torque limit of slip connectors. */
  preAssemblyTorqueSlip: { lo: 0.1, unit: ' N·m', dec: 2, sep: '–', prefix: '≤', source: 'ISO 80369-20 H.4 a), X.4 b)' },
  /** Hold time of the pre-assembly before release. */
  preAssemblyHold: { lo: 5, hi: 6, unit: ' s', dec: 0, sep: '–', source: 'ISO 80369-20 H.4 a), X.4 b)' },
  /** Torque applied in the resistance-to-overriding test. */
  overridingTorque: { lo: 0.15, hi: 0.17, unit: ' N·m', dec: 2, sep: '–', source: 'ISO 80369-7 6.6; ISO 80369-20 Annex H' },
  /** Time the overriding torque is held. */
  overridingHold: { lo: 5, hi: 10, unit: ' s', dec: 0, sep: '–', source: 'ISO 80369-7 6.6; ISO 80369-20 Annex H' },
  /** Reverse torque in the resistance-to-unscrewing test. */
  unscrewTorque: { lo: 0.018, hi: 0.02, unit: ' N·m', dec: 3, sep: '–', source: 'ISO 80369-7 6.5; ISO 80369-20 Annex G' },
  /** Hold of the applied load in the unscrewing (Annex G) and separation (Annex F) tests. */
  loadHold: { lo: 10, hi: 15, unit: ' s', dec: 0, sep: '–', source: 'ISO 80369-7 6.4, 6.5; ISO 80369-20 Annex F, G' },
  /** Axial separation force of lock connectors. */
  separationForceLock: { lo: 32, hi: 35, unit: ' N', dec: 0, sep: '–', source: 'ISO 80369-7 6.4; ISO 80369-20 Annex F' },
  /** Axial separation force of slip connectors. */
  separationForceSlip: { lo: 23, hi: 25, unit: ' N', dec: 0, sep: '–', source: 'ISO 80369-7 6.4; ISO 80369-20 Annex F' },
  /** Positive test pressure. */
  leakPressure: { lo: 300, hi: 330, unit: ' kPa', dec: 0, sep: '–', source: 'ISO 80369-7 6.1.2, 6.1.3' },
  /** Sub-atmospheric test pressure. */
  vacuumPressure: { lo: 80, hi: 88, unit: ' kPa', dec: 1, sep: '–', source: 'ISO 80369-7 6.2; ISO 80369-20 Annex D' },
  /** Pressure-decay leakage rate limit. */
  leakRateLimit: { lo: 0.005, unit: ' Pa·m³/s', dec: 3, sep: '–', prefix: '≤ ', source: 'ISO 80369-7 6.1.2, 6.2' },
  /** Hold time of the pressure-decay and vacuum-decay methods. */
  decayHold: { lo: 15, hi: 20, unit: ' s', dec: 0, sep: '–', source: 'ISO 80369-7 6.1.2, 6.2' },
  /** Hold time of the hydraulic (falling drop) method. */
  hydraulicHold: { lo: 30, hi: 35, unit: ' s', dec: 0, sep: '–', source: 'ISO 80369-7 6.1.3' },
  /** Surface roughness limit of the reference connectors. */
  roughnessRa: { lo: 0.8, unit: ' µm', dec: 1, sep: '–', prefix: 'Ra ≤ ', source: 'ISO 80369-7 Annex C.1' },
  /** Narrowed lug width of the worst-case reference connector. */
  narrowLugWidth: { lo: 2.71, unit: ' mm', dec: 2, sep: '–', source: 'ISO 80369-7 Annex C.3' },
  /** Nominal lug width of the reference connector. */
  nominalLugWidth: { lo: 3.5, unit: ' mm', dec: 2, sep: '–', source: 'ISO 80369-7 Annex C.1' },
  /** Assembly hold before the stress-cracking leakage test. */
  assemblyHold: { lo: 48, unit: ' h', dec: 0, sep: '–', source: 'ISO 80369-7 6.3; ISO 80369-20 Annex E' },
  /** Preconditioning time. */
  preconditioning: { lo: 24, unit: ' h', dec: 0, sep: '–', source: 'ISO 80369-20 X.2.1' },
  /** Ambient temperature during the 48 h hold. */
  holdTemperature: { lo: 15, hi: 30, unit: ' °C', dec: 0, sep: '–', source: 'ISO 80369-20 Annex E.2.2' }
} satisfies Record<string, IsoValue>;

export type IsoValueId = keyof typeof ISO_VALUES;

/** Optional overrides: how one sentence happens to print the value. */
export interface IsoFormat {
  sep?: string;
  unit?: string;
  prefix?: string;
  dec?: number | [number, number];
}

const fixed = (n: number, d: number) => n.toFixed(d);

/** Prints a value the way the sentence around it writes it, e.g. fmt('leakPressure') → '300–330 kPa'. */
export const fmt = (id: IsoValueId, o: IsoFormat = {}): string => {
  const v: IsoValue = ISO_VALUES[id];
  const dec = o.dec ?? v.dec;
  const [dLo, dHi] = Array.isArray(dec) ? dec : [dec, dec];
  const prefix = o.prefix ?? v.prefix ?? '';
  const unit = o.unit ?? v.unit;
  const body = v.hi === undefined ? fixed(v.lo, dLo) : `${fixed(v.lo, dLo)}${o.sep ?? v.sep}${fixed(v.hi, dHi)}`;
  return `${prefix}${body}${unit}`;
};
