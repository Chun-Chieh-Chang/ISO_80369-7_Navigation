/**
 * Comprehensive ISO 80369-7 & ISO 80369-20 Bilingual (EN/ZH) Knowledge Base Helper
 * Guarantees zero blindspots in English mode across all tabs, cards, modals, and figures.
 */

import { fmt } from '../data/isoValues';

export interface TopicI18nData {
  shortSummaryEn: string;
  detailedDescriptionEn: string;
  engineeringRiskEn: string;
  auditFocusEn: string;
}

export interface ClauseI18nData {
  titleEn?: string;
  objectiveEn: string;
  appliesToEn: string;
  typeEn: string;
  fixtureRequiredEn?: string;
  regulatoryTipEn?: string;
  preAssemblyDescEn?: string;
}

export interface FigureI18nData {
  worstCaseReasonEn: string;
  descriptionEn: string;
}

const TOPIC_I18N: Record<string, TopicI18nData> = {
  'fluid-leakage': {
    shortSummaryEn: `Evaluates sealing integrity of 6% Luer taper and threads under ${fmt('leakPressure', { sep: '-' })} positive pressure (Water method: no falling drop / Air decay: leakage rate <= 0.005 Pa·m3/s).`,
    detailedDescriptionEn: `Positive pressure fluid leakage testing is the fundamental cornerstone of medical Luer connector verification. After assembling to a standard metal reference fixture per ISO 80369-20:2024 X.4 b) (lock: collar torque ${fmt('preAssemblyTorqueLock', { sep: '-', unit: ' N.m' })} then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip: ${fmt('preAssemblyForce', { sep: '-' })} axial force then rotation <= 90 deg at torque <= 0.10 N.m), test connectors are evaluated under 300 kPa to 330 kPa hydraulic or pneumatic pressure. Under the Pressure Decay Method (Annex B), pressure is maintained for ${fmt('decayHold', { sep: '-' })} with a maximum allowable leakage rate of 0.005 Pa·m3/s. Per ISO 80369-20:2024 revision, the formula for leakage rate Q has been retired in favor of directly recording differential pressure change (Delta P), calculated via Delta P_max = (Q_max * Delta t) / V. Under the Falling Drop Method (Annex C), pressure is held for ${fmt('hydraulicHold', { sep: '-' })} with zero liquid drop formation or release allowed.`,
    engineeringRiskEn: 'Insufficient surface roughness on the 6% taper (Ra > 0.8 um), micro-flash along the mold parting line, or part ovality from uneven mold shrinkage will compromise cone seal lines and cause immediate leakage under 300 kPa pressure.',
    auditFocusEn: `Inspect pre-test conditioning documentation ((20 +/- 5) deg C, (50 +/- 10) % RH, >= ${fmt('preconditioning')}; X.2.1). For pressure decay, audit whether test system internal volume V was calibrated per ISO 80369-20:2024 Figure B.1 and disclosed in Section .5.`
  },
  'sub-atmospheric-air-leakage': {
    shortSummaryEn: `Evaluates air leakage under ${fmt('vacuumPressure', { sep: ' to ' })} sub-atmospheric pressure held for ${fmt('decayHold', { sep: '-' })} (ISO 80369-20 Annex D vacuum decay; leakage rate <= 0.005 Pa·m3/s).`,
    detailedDescriptionEn: `Sub-atmospheric pressure testing simulates clinical blood aspiration, vacuum tube blood collection, or infusion syringe pull-back. Under vacuum conditions, ambient atmospheric pressure compresses the connector from outside-in while internal negative pressure tends to draw air through micro-voids in the sealing taper. Evaluated per ISO 80369-7 clause 6.2 using ISO 80369-20 Annex D (vacuum decay method: ${fmt('vacuumPressure', { sep: ' to ' })} vacuum held for ${fmt('decayHold', { sep: '-' })}, leakage rate <= 0.005 Pa·m3/s; a greater sub-atmospheric pressure may be used). Annex K (air leakage during aspiration), added in ISO 80369-20:2024, is not cited by ISO 80369-7:2021, which sets no pressure, period or criterion for it, so it cannot serve as clause 6.2 conformance evidence.`,
    engineeringRiskEn: 'Plastic material creep relaxation or taper taper mismatch under negative pressure can suck air across the interface, resulting in fatal clinical air embolism during intravenous procedures.',
    auditFocusEn: 'Review laboratory calibration certificate for negative pressure sensors and verify vacuum line rigid tubing selection to prevent flexible tubing collapse from invalidating volume measurements.'
  },
  'overriding-torque': {
    shortSummaryEn: `Applies ${fmt('overridingTorque', { sep: ' to ' })} destructive over-torque with Figure C.3 worst-case ${fmt('narrowLugWidth')} narrow lug fixture to evaluate collar hoop expansion resistance.`,
    detailedDescriptionEn: `Clinical practitioners frequently over-tighten Luer connectors during emergency or intensive care procedures. Overriding resistance verification subjects assembled connectors to ${fmt('overridingTorque', { sep: ' to ' })} over-torque (1.5x standard assembly torque) for ${fmt('overridingHold', { sep: ' to ' })}. Threads and lugs must not override, strip, or structurally crack. The standard pairs male lock connectors with Figure C.3 (${fmt('narrowLugWidth')} narrowed lug) and female lock connectors with Figure C.6 (worst-case male thread) worst-case metal fixtures.`,
    engineeringRiskEn: `Low material flexural modulus (e.g. unmodified polypropylene < 1200 MPa) allows collar dilation under hoop stress generated by thread flank incline, causing the ${fmt('narrowLugWidth')} narrow lug to slip over thread crests.`,
    auditFocusEn: `Verify that Figure C.3 (male) / Figure C.6 (female) reference connectors were utilized and inspect C.3 dimensional records of lug width (${fmt('narrowLugWidth')} +0.025/0) and back flank angle (30 deg 0/-2).`
  },
  'axial-separation': {
    shortSummaryEn: `Applies ${fmt('separationForceSlip', { sep: '-' })} (Slip) or ${fmt('separationForceLock', { sep: '-' })} (Lock) axial pull force for ${fmt('loadHold', { sep: '-' })} to ensure no separation from reference fixture.`,
    detailedDescriptionEn: `Simulates tensile tension exerted by infusion line tugging or patient posture shifts. Evaluates connector retention strength following standard pre-assembly (${fmt('preAssemblyTorqueLock', { sep: ' to ' })} torque + ${fmt('preAssemblyForce', { sep: ' to ' })} axial push held for ${fmt('preAssemblyHold', { sep: '-' })}). Slip connectors undergo ${fmt('separationForceSlip', { sep: '-' })} axial pull; Lock connectors undergo ${fmt('separationForceLock', { sep: '-' })} axial pull at 10 N/s ramp rate, held for ${fmt('loadHold', { sep: '-' })}.`,
    engineeringRiskEn: `Inadequate collar thread root radius generates excessive stress concentration, leading to catastrophic thread shear fracture under ${fmt('separationForceLock', { sep: ' to ' })} axial pull on lock connectors.`,
    auditFocusEn: 'Verify the pull rate (approximately 10 N/s, Annex F.4 b) and that no force is applied in other directions.'
  },
  'unscrewing-separation': {
    shortSummaryEn: `Applies ${fmt('unscrewTorque', { sep: ' to ' })} reverse unscrewing torque for ${fmt('loadHold', { sep: '-' })} to verify self-locking retention.`,
    detailedDescriptionEn: `Evaluates anti-loosening security of threaded Luer connections subjected to patient movement and tubing torsional resonance. After standard assembly, a reverse unscrewing torque of ${fmt('unscrewTorque', { sep: ' to ' })} is applied for ${fmt('loadHold', { sep: ' to ' })}. The male and female connectors must remain fully engaged without backing off.`,
    engineeringRiskEn: 'Excessive taper lubricity (e.g. silicone oil migration) or sub-standard thread friction coefficients will cause spontaneous unscrewing and dislodgement under minor vibration.',
    auditFocusEn: `Check that the torque measuring means covers ${fmt('unscrewTorque')} (Annex G.3.5; the standard sets no resolution) and that no supplementary force is applied in other directions (G.4 c).`
  },
  'stress-cracking': {
    shortSummaryEn: `Assembles connectors to reference fixtures and conditions at 15 to 30 deg C for not less than ${fmt('assemblyHold')} (Annex E) to evaluate mechanical stress cracking.`,
    detailedDescriptionEn: `Evaluates sustained assembly hoop stress and creep resistance of polymer materials following assembly. Medical plastic Luer components experience high residual hoop stresses when assembled to rigid metal reference fixtures. Under ISO 80369-20 Annex E, specimens are held assembled at 15 to 30 deg C and 10 to 70 % RH for >= ${fmt('assemblyHold')} in air, then subjected to Clause 6.1.1 positive-pressure fluid leakage testing.`,
    engineeringRiskEn: 'Amorphous polymers (e.g. polycarbonate, acrylic) without proper annealing or design are susceptible to stress cracking under sustained assembly hoop strain.',
    auditFocusEn: `Inspect the environment log (15 to 30 deg C, 10 to 70 % RH, E.2.2) over the >= ${fmt('assemblyHold')} hold and review post-conditioning Clause 6.1.1 leakage pass/fail verification data.`
  },
  'dimensional-taper': {
    shortSummaryEn: 'Inspects 6% (1:16.667) Luer taper geometry, socket depth, thread pitch, and lug envelope dimensions per Annex B drawings.',
    detailedDescriptionEn: 'Normative geometric foundation of ISO 80369-7. Mandates 6% taper ratio (taper angle 1 deg 43 min 9 sec), cone outer diameter, socket inner diameter, thread pitch (2.5 mm), and lug profiles across Figures B.1 through B.6. Connectors meeting dimensional tolerances ensure universal interchangeability with all conforming Luer medical devices worldwide.',
    engineeringRiskEn: 'Dimensional drift from injection mold wear or thermal shrinkage variance causes taper angle mismatch, leading to point-contact sealing rather than full-surface taper sealing.',
    auditFocusEn: 'Verify CMM measurement uncertainty and calibration traceability for taper angle, cone diameter at reference line, and thread pitch.'
  },
  'reference-connectors': {
    shortSummaryEn: 'Provides hardened stainless steel reference connectors (Figures C.1-C.6) and calibration criteria (Ra <= 0.8 um, hardened to resist wear).',
    detailedDescriptionEn: `Defines standard reference connectors manufactured from hardened stainless steel (elastic modulus > 3,433 MPa, hardened to resist wear, surface roughness Ra <= 0.8 um) to serve as invariant counter-fixtures during compliance testing. Includes nominal connectors (C.1, C.2, C.4, C.5) and worst-case mechanical testing fixtures (C.3 with ${fmt('narrowLugWidth')} narrow lug, C.6 with worst-case male thread profile, Ø8.0 mm root / Ø7.2 mm crest).`,
    engineeringRiskEn: 'Using unhardened soft stainless steel (e.g. annealed 316) causes galling and premature wear during repeated torque testing, altering test outcomes.',
    auditFocusEn: 'Audit fixture calibration certificates: verify hardness (>= 45 HRC for hardened grades), roughness Ra <= 0.8 um on sealing surfaces, and critical dimensions.'
  },
  'pre-assembly': {
    shortSummaryEn: `Standard pre-assembly, applied in the opposite order for the two connector styles: lock - collar torque ${fmt('preAssemblyTorqueLock', { sep: '-', unit: ' N.m' })} then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip - ${fmt('preAssemblyForce', { sep: '-' })} axial force then rotate <= 90 deg with torque <= 0.10 N.m. Hold ${fmt('preAssemblyHold', { sep: '-' })} then release.`,
    detailedDescriptionEn: `ISO 80369-20:2024 states the pre-assembly procedure at X.4 b) of each test-method annex, and the two connector styles use opposite orders. Locking: rotate the collar of the connector under test to a torque of ${fmt('preAssemblyTorqueLock', { sep: ' to ', unit: ' N.m' })}, then, while continuing to apply that torque, apply an axial force of 26.5 to 27.5 N. Non-locking (slip): apply an axial force of ${fmt('preAssemblyForce', { sep: ' to ' })}, then, while continuing to apply it, rotate with a torque not exceeding 0.10 N.m to give a rotation not exceeding 90 degrees. Both hold for ${fmt('preAssemblyHold', { sep: ' to ' })} and then release. Only Annex G (unscrewing) and Annex H (overriding) are lock-only and define the locking branch alone.`,
    engineeringRiskEn: 'Applying the two loads in the wrong order, or torque-controlling a slip connector instead of limiting rotation to 90 degrees, seats the taper improperly and yields variable, unrepeatable test results.',
    auditFocusEn: 'Verify automated dual-axis pre-assembly apparatus calibration and ensure pre-assembly hold time was maintained strictly between 5 and 6 seconds.'
  },
  'non-interchangeability': {
    shortSummaryEn: 'Enforces cross-discipline lockout matrices to prevent dangerous misconnections between vascular, enteral, neuraxial, and breathing systems.',
    detailedDescriptionEn: 'The core mission of the ISO 80369 standard series is preventing catastrophic medical tubing misconnections. ISO 80369-7 governs vascular/subcutaneous Luer connectors, which are physically and geometrically locked out from enteral (ISO 80369-3 ENFit), breathing (ISO 80369-2), and neuraxial (ISO 80369-6 NRFit) connectors via CAD envelope analysis and forced physical mating tests.',
    engineeringRiskEn: 'Luer fittings on non-vascular medical devices risk wrongful administration of enteral nutrition or anesthetic agents directly into intravascular lines.',
    auditFocusEn: 'Audit CAD 3D envelope interference simulation reports and verify non-interchangeability evaluation per ISO 80369-1 Annex B.'
  },
  'scope-normative-terms': {
    shortSummaryEn: 'Governs scope of application (intravascular/subcutaneous), referenced standard frameworks, and normative terminology definitions.',
    detailedDescriptionEn: 'Defines scope of ISO 80369-7: small-bore connectors intended for use in intravascular or subcutaneous applications of medical devices and accessories. Establishes normative references (ISO 80369-1, ISO 80369-20, ISO 14971) and defines 8 terms in Clause 3 (auxiliary dimension, Luer connector, Luer slip connector, Luer lock connector, normal use, rated, rigid material, semi-rigid material); other terms are taken from ISO 80369-1 and ISO 14971.',
    engineeringRiskEn: 'Misinterpreting scope limits or applying Luer fittings to excluded applications (e.g. enteral or breathing) violates international regulatory mandates.',
    auditFocusEn: 'Verify device intended use classification aligned with ISO 80369-7 scope in technical documentation and DVP design history files.'
  },
  'statistical-analysis-annex-j': {
    shortSummaryEn: 'Turns pass/fail tests into variable-data tests and calculates one-sided tolerance limits (UTL/LTL) with a k factor, giving quantitative conformance evidence (ISO 80369-20:2024 Annex J).',
    detailedDescriptionEn: 'ISO 80369-20:2024 Annex J modifies the attribute (pass/fail) test methods so that they record a quantity, for example the pressure change, the pressure at which a drop falls, the separation force or the unscrewing torque (J.2.1-J.2.7). The data are checked for normality per ISO 5479 (J.3.1), then a one-sided tolerance limit x̄ ± k·s is calculated per ISO 16269-6:2014, with k taken from its tables for the sample size n, confidence (1-α) and proportion p (J.3.2). The confidence and proportion are set by the manufacturer\'s SOP according to the risk of connector failure; the standard fixes neither them nor a minimum sample size. Per A.2.12, variable data typically need fewer samples for the same statistical power. J.2.2, J.2.4 and J.2.6 advise against testing connectors made of materials such as metal to failure, because the reference connector can be damaged.',
    engineeringRiskEn: 'Testing metal connectors to failure can damage the reference connector (J.2.2 / J.2.4 / J.2.6); relying on the sample mean alone, without the tolerance limit, overstates conformance.',
    auditFocusEn: 'Check the normality analysis (ISO 5479), the k-factor source (ISO 16269-6:2014) and the SOP basis for (1-α) and p, and the UTL/LTL calculation with raw data attached.'
  },
  'annexes-rationale-summary': {
    shortSummaryEn: 'Summarizes ISO 80369-7 Annex A (rationale), Annex D (assessment of devices and their connection attributes) and Annex E (usability requirements summary), and ISO 80369-20 Annex A (rationale), Annex L (IMDRF essential principles) and Annexes I / K, which ISO 80369-7:2021 does not cite (Annex K is new in 2024).',
    detailedDescriptionEn: `Synthesizes clinical and engineering justifications behind ISO 80369-7 requirements. Details why ${fmt('leakPressure')} was selected as the pressure limit (covering clinical infusion pump maximum operating pressures), why ${fmt('separationForceLock')} (Lock) and ${fmt('separationForceSlip')} (Slip) represent clinical pulling resistance, and documents the transition from legacy ISO 594-1/2 to ISO 80369-7 and ISO 80369-20:2024.`,
    engineeringRiskEn: 'Designing connectors without understanding clinical force limits leads to over-designed bulky fittings or under-designed prone-to-failure products.',
    auditFocusEn: 'Ensure risk management files (ISO 14971) cite ISO 80369-7 Annex rationales when establishing clinical hazard mitigations.'
  }
};

const CLAUSE_I18N: Record<string, ClauseI18nData> = {
  'iso7-6.1': {
    titleEn: 'Fluid Leakage by Pressure',
    objectiveEn: `Verify that assembled Luer connectors exhibit no liquid leakage under ${fmt('leakPressure', { sep: '-' })} positive pressure (Falling drop: no drop in ${fmt('hydraulicHold', { sep: '-' })} / Pressure decay: rate <= 0.005 Pa·m3/s in ${fmt('decayHold', { sep: '-' })}).`,
    appliesToEn: 'Male & female Luer lock and slip connectors (vascular & subcutaneous)',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'Disclose the test medium (water or air) and the pressure decay system volume V. ISO 80369-7 and ISO 80369-20 do not specify a sample size; justify it statistically (see ISO 80369-20 Annex J).'
  },
  'iso7-6.2': {
    titleEn: 'Sub-atmospheric Air Leakage',
    objectiveEn: `Verify that assembled Luer connectors prevent air ingress under ${fmt('vacuumPressure', { sep: ' to ' })} sub-atmospheric pressure over ${fmt('decayHold', { sep: '-' })} (Annex D vacuum decay, leakage rate <= 0.005 Pa·m3/s).`,
    appliesToEn: 'Male & female Luer lock and slip connectors',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'Critical for blood line access and syringe infusion sets to prevent clinical air embolism.'
  },
  'iso7-6.3': {
    titleEn: 'Stress Cracking',
    objectiveEn: `Verify that connectors left assembled to the reference connector for not less than ${fmt('assemblyHold')} (ISO 80369-20 Annex E, 15-30 deg C) then meet the Clause 6.1.1 fluid leakage requirement. The leakage result is the sole acceptance criterion; the standard sets no visual crack criterion.`,
    appliesToEn: 'Male & female Luer lock and slip connectors made of polymer materials',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'Pay special attention to molded residual hoop stresses in polycarbonate and acrylic transparent luer fittings.'
  },
  'iso7-6.4': {
    titleEn: 'Resistance to Separation from Axial Load',
    objectiveEn: `Verify that assembled connectors remain joined without separation under ${fmt('separationForceSlip', { sep: '-' })} (Slip) or ${fmt('separationForceLock', { sep: '-' })} (Lock) axial pull force held for ${fmt('loadHold', { sep: '-' })}.`,
    appliesToEn: 'Male & female Luer lock and slip connectors',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Male Lock: Fig. C.3 (Worst-case) / Female Lock: Fig. C.6 (Worst-case) | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: `For male lock connectors, testing MUST pair with Fig.C.3 (${fmt('narrowLugWidth')} narrow lug worst-case fixture).`
  },
  'iso7-6.5': {
    titleEn: 'Resistance to Separation from Unscrewing',
    objectiveEn: `Verify that threaded Luer lock connections remain locked without unscrewing when subjected to ${fmt('unscrewTorque', { sep: ' to ' })} reverse torque for ${fmt('loadHold', { sep: '-' })}.`,
    appliesToEn: 'Male & female Luer lock connectors only',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 (Nominal) / Female Lock: Fig. C.4 (Nominal) (Lock only)',
    regulatoryTipEn: 'Validates self-locking taper friction to avoid spontaneous disconnection under patient movements.'
  },
  'iso7-6.6': {
    titleEn: 'Resistance to Overriding',
    objectiveEn: `Verify that Luer lock threads and lugs do not strip, override, or cock under ${fmt('overridingTorque', { sep: ' to ' })} destructive over-torque held for ${fmt('overridingHold', { sep: '-' })}.`,
    appliesToEn: 'Male & female Luer lock connectors only',
    typeEn: 'Requirement',
    fixtureRequiredEn: `Male Lock: Fig. C.3 (${fmt('narrowLugWidth', { unit: 'mm' })} Worst-case) / Female Lock: Fig. C.6 (Worst-case) (Lock only)`,
    regulatoryTipEn: `Standard strictly mandates pre-assembly (${fmt('preAssemblyTorqueLock', { sep: '-' })} + 27.5 N push for ${fmt('preAssemblyHold', { sep: '-' })}) prior to applying 0.17 N·m overriding torque. Over-tightening directly is non-compliant deviation.`
  },
  'iso7-annex-f': {
    objectiveEn: 'Table F.1 summarizes the Luer connector design requirements in 33 criteria (Clause 4.1 NOTE 3): fluid, pressure, flowrate, bore, temperature, layout, materials, labelling, reuse and incompatibility with other ISO 80369 parts. It contains no test procedure; acceptance values remain in Clauses 5 and 6.',
    appliesToEn: 'Design inputs, product specifications and risk management',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Table F.1 can serve as a design input; −40 °C to 60 °C and 0 to 1 200 ml/min are design summary values, not Clause 6 test conditions.'
  },
  'iso7-annex-g': {
    objectiveEn: 'Summarizes the design assessment per ISO 80369-1:2018, 6.1 (Clause 4.1 NOTE 4): G.2 CAD non-interconnectable analysis and Table G.1 possible misconnections, G.3 design verification, G.4 design validation, G.5 design review.',
    appliesToEn: 'Non-interconnectable risk assessment, design history file',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Cite the Annex G CAD analysis and Table G.1 in the misconnection risk analysis; derived connector designs still need ISO 80369-1:2018 Annex B verification per Clause 4.1.'
  },
  'iso7-annex-h': {
    objectiveEn: 'Table H.1 maps the clauses of this document to the essential principles of ISO 16142-1:2016 (Clause 4.1 NOTE 5); conformance is one means of demonstrating those principles, and other means are possible.',
    appliesToEn: 'Essential principles checklist, technical documentation',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'ISO 80369-20:2024 maps to the IMDRF essential principles 5.3.3, 5.5.1 and 5.5.5 in its Annex L; the two tables cover different references and do not replace each other.'
  },
  'iso7-annex-i': {
    objectiveEn: 'Table I.1 maps the clauses of this document to the GSPR of regulation (EU) 2017/745 Annex I; Table I.2 maps them to the EHSR of Machinery Directive 2006/42/EC (Clause 4.1 NOTE 6). A GSPR not in Table I.1 is not addressed by this document.',
    appliesToEn: 'EU MDR technical documentation GSPR checklist',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'When citing this document for GSPR 10.5, 14.1, 20.4 or 20.5, state that it covers them only partially and add other evidence.'
  },
  'iso7-annex-j': {
    objectiveEn: 'Lists the 31 defined terms used in this document and their sources: 8 are defined in Clause 3; the rest come from ISO 80369-1:2018, ISO 14971:2019, ISO 80369-20:2015 and IEC 62366-1:2015.',
    appliesToEn: 'Terminology in test reports and technical documentation',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'ISO 80369-7:2021 describes Luer connectors as male / female; ISO 80369-20:2024 uses cone / socket, so note the correspondence when a report cites both.'
  },
  'iso7-clause-4': {
    titleEn: 'General Requirements & Non-Interchangeability',
    objectiveEn: 'Ensure dimensional and mechanical lockout preventing misconnection with other medical small-bore connectors (ISO 80369-1).',
    appliesToEn: 'All ISO 80369-7 Luer connectors',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Non-interchangeability test fixtures per ISO 80369-1',
    regulatoryTipEn: 'Document cross-application misconnection hazards in the ISO 14971 risk management file, including the known Annex G Table G.1 misconnection.'
  },
  'iso7-clause-5.1': {
    titleEn: 'Dimensional Requirements',
    objectiveEn: 'Verify that connector dimensions conform fully to Annex B engineering drawings (Fig.B.1 to B.6).',
    appliesToEn: 'All Luer connectors',
    typeEn: 'Specification Clause',
    fixtureRequiredEn: 'Precision CMM / optical vision measuring machine',
    regulatoryTipEn: 'Include complete dimensional inspection report (FAIR) in regulatory technical dossier.'
  },
  'iso20-annex-b': {
    titleEn: 'Annex B - Pressure Decay Positive Pressure Leakage Test Method',
    objectiveEn: 'Air is introduced into the connection and pressurized for the test period to show the pressure loss is not exceeded (B.1). Pressure, period, test volume and pressure-change threshold come from the application part.',
    appliesToEn: 'All medical small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'The 2024 edition judges by pressure change instead of leakage rate (A.2.4); gauge accuracy ±0.3 %, timing ±1 s (B.3.5, B.3.6); disclose the test volume (B.5 k) and the pressure change (B.5 m).'
  },
  'iso20-annex-c': {
    titleEn: 'Annex C - Falling Drop Positive Pressure Liquid Leakage Test Method',
    objectiveEn: 'Water is introduced into the connection and pressurized for the test period to show no water leaks from the connection (C.1).',
    appliesToEn: 'All medical small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'Expel the air and dry the outside of the assembly before pressurizing (C.4 b, c); water may be dyed with methylene blue (C.3.7).'
  },
  'iso20-annex-d': {
    titleEn: 'Annex D - Sub-atmospheric Air Leakage Test Method (Vacuum Decay)',
    objectiveEn: `Measures the change in subatmospheric pressure over time after vacuum is applied to the bore (D.1); test volume, period, start pressure and maximum pressure change come from the application part (ISO 80369-7 6.2: ${fmt('vacuumPressure')}, ${fmt('decayHold')}).`,
    appliesToEn: 'All small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'ISO 80369-7:2021 6.2 cites Annex D only; Annex K cannot replace it. Where the specified vacuum cannot be reached at altitude, raise the ambient pressure around the connector (D.3.4).'
  },
  'iso20-annex-e': {
    titleEn: 'Annex E - Stress Cracking Test Method',
    objectiveEn: `Leave the connector assembled to the reference connector for not less than ${fmt('assemblyHold')} at 15-30 deg C / 10-70 % RH, then confirm it seals by the leakage test of the application standard (ISO 80369-7: clause 6.1.1).`,
    appliesToEn: 'Polymer small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: `Log the ambient conditions (15-30 deg C, 10-70 % RH) and the elapsed time (accuracy +/- 10 min over at least ${fmt('assemblyHold')}, E.3.4); record any unusual features observed per E.5 h).`
  },
  'iso20-annex-f': {
    titleEn: 'Annex F - Resistance to Separation from Axial Load Test Method',
    objectiveEn: 'Applies the axial separation force at approximately 10 N/s up to the value of the application part and holds it for the test period; the connection shall be maintained (F.1, F.4).',
    appliesToEn: 'All small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.3 (Worst-case) / Female Lock: Fig. C.6 (Worst-case) | Male Slip: Fig. C.5 / Female Slip: Fig. C.2',
    regulatoryTipEn: 'Inspect tensile load cell calibration and alignment verification records.'
  },
  'iso20-annex-g': {
    titleEn: 'Annex G - Resistance to Separation from Unscrewing Test Method',
    objectiveEn: `Applies the unscrewing torque of the application part to the collar of a locking connector for the test period (ISO 80369-7 6.5: ${fmt('unscrewTorque')} for ${fmt('loadHold')}); the connection shall be maintained (G.1, G.4).`,
    appliesToEn: 'Threaded small-bore connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Male Lock: Fig. C.1 (Nominal) / Female Lock: Fig. C.4 (Nominal) (Lock only)',
    regulatoryTipEn: 'ISO 80369-7:2021 6.5 cites Annex G only; Annex I (peak disconnection torque) cannot replace it.'
  },
  'iso20-annex-h': {
    titleEn: 'Annex H - Resistance to Overriding Test Method',
    objectiveEn: `After the H.4 a) assembly, applies the torque of the application part (ISO 80369-7 6.6: ${fmt('overridingTorque')} for ${fmt('overridingHold')}) and checks that the threads or lugs are not overridden and that there is no cocking (H.1, H.4).`,
    appliesToEn: 'Threaded lock connectors',
    typeEn: 'Test Method',
    fixtureRequiredEn: `Male Lock: Fig. C.3 (${fmt('narrowLugWidth', { unit: 'mm' })} Worst-case) / Female Lock: Fig. C.6 (Worst-case) (Lock only)`,
    regulatoryTipEn: 'Document both pre-assembly conditions and final destructive torque hold parameters.'
  },
  'iso20-annex-j': {
    titleEn: 'Annex J - Statistical Variability Analysis Method',
    objectiveEn: 'Modifies the attribute (pass/fail) test methods to measure to failure or to a measured value, and calculates a statistical tolerance limit (UTL/LTL) to show the application standard acceptance value is met.',
    appliesToEn: 'Test methods that can be modified for variable data (J.2.1-J.2.7: Annexes B, C, D, F, G, H, I; not Annex E)',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Apparatus of each original test method; statistical software',
    regulatoryTipEn: 'Variable data typically need fewer samples than attribute tests for the same statistical power (A.2.12).'
  },
  'iso20-annex-k': {
    titleEn: 'Annex K - Air Leakage During Aspiration Test Method (new in 2024; not required by ISO 80369-7:2021)',
    objectiveEn: 'Water-filled connectors are connected below a transparent water vessel and placed under sub-atmospheric pressure while the vessel is inspected for a continuous bubble stream. ISO 80369-7:2021 Clause 6 does not cite this annex and sets no pressure, period or criterion for it, so it cannot serve as ISO 80369-7 conformance evidence.',
    appliesToEn: 'Liquid-conveying small-bore connectors, only where the application standard specifies it; the clause 6.2 test for ISO 80369-7 Luer connectors is Annex D',
    typeEn: 'Test Method (supplementary)',
    fixtureRequiredEn: 'Transparent cylindrical water vessel and vacuum source (Figure K.1)',
    regulatoryTipEn: 'ISO 80369-20 A.2.13 notes Annex K can suit liquid-conveying connections better than Annex D, but ISO 80369-7:2021 clause 6.2 cites Annex D only; regulatory submissions must still show 6.2 conformance with Annex D results.'
  },
  'iso7-annex-a': {
    titleEn: 'Rationale and Guidance',
    objectiveEn: `Details the clinical and scientific rationale for key test parameters: ${fmt('leakPressure')} pressure, ${fmt('separationForceLock')} / ${fmt('separationForceSlip')} axial pull force, and ${fmt('overridingTorque')} torque limits.`,
    appliesToEn: 'R&D design validation and risk management documentation',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Technical background documentation',
    regulatoryTipEn: 'Best reference when preparing ISO 14971 risk analysis reports to justify safety margins to notified bodies.'
  },
  'iso7-annex-b': {
    titleEn: 'Dimensional Drawings for Luer Connectors',
    objectiveEn: 'Provides complete CAD dimensions and tolerance matrices for male and female Luer lock and slip connectors (Fig.B.1 to B.6).',
    appliesToEn: 'Mold design and production full-dimensional inspection',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'CMM and optical projector / vision measuring system',
    regulatoryTipEn: 'Submission practice (not a standard requirement): attach complete 2D dimensioned drawings and a 3D envelope drawing.'
  },
  'iso7-annex-c': {
    titleEn: 'Reference Connectors (Fig.C.1 to C.6)',
    objectiveEn: 'Provides precise 3D geometry and material specifications for 6 standardized hardened stainless steel reference connectors as the globally unified test basis.',
    appliesToEn: 'All ISO 80369-7 physical and mechanical performance tests',
    typeEn: 'Reference Fixture',
    fixtureRequiredEn: `Corrosion-resistant rigid-material precision fixtures (ISO C.1: ${fmt('roughnessRa')}; rigid = E > 3,433 MPa / practice, not a requirement: 17-4PH ≥45 HRC or nitrided 316)`,
    regulatoryTipEn: 'Submission practice (not a standard requirement): attach measurement reports and drawing traceability for the reference connectors.'
  },
  'iso7-annex-d': {
    objectiveEn: 'Table D.1 lists examples of medical devices and accessories in intravascular or hypodermic applications, with the working group assessment of each connection: flowrate range, type of fluid, type of connection, hazards (therapy disruption, patient haemorrhage from fluid loss, disrupted sample collection, infection control) and functionality needed (locking, slip, flowrate control). It contains no test procedure or acceptance value.',
    appliesToEn: 'Product classification, risk management and design inputs (ISO 80369-7 Clause 4.1 NOTE 1)',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Cite the Table D.1 assessment as a hazard identification input; cite Clause 4.1 and ISO 80369-1:2018 Annex B as non-interchangeability evidence.'
  },
  'iso7-annex-e': {
    titleEn: 'Summary of the Usability Requirements for Luer Connectors (informative)',
    objectiveEn: 'Summarizes the usability requirements for Luer connectors for intravascular or hypodermic applications: E.1 user profile (Table E.1), E.2 use scenarios (Table E.2), E.3 use environments (facilities, use temperature), E.4 other attributes and E.5 generic user needs. It contains no performance tests and no test matrix.',
    appliesToEn: 'Usability engineering (IEC 62366-1) and risk management inputs',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Cite the Annex E user profile and use scenarios in the usability engineering file; plan performance tests from ISO 80369-7 Clause 6.'
  },
  'iso7-clause-5': {
    titleEn: 'Dimensional Requirements for Luer Connectors',
    objectiveEn: 'Precisely specifies the 6% taper (1:16.667), engagement length (≥7.5 mm), and thread pitch for male and female Luer connectors to ensure global interoperability.',
    appliesToEn: 'All ISO 80369-7 Luer lock and slip connectors',
    typeEn: 'Specification Clause',
    fixtureRequiredEn: 'CMM / 6% Optical Projector / Gauges (No Annex C Fixture)',
    regulatoryTipEn: 'Submission practice (not a standard requirement): a full dimensional inspection report against the Figures / Tables B.1–B.8 tolerances can support the file.'
  },
  'iso20-clause-1': {
    titleEn: 'Scope of Common Test Methods',
    objectiveEn: 'Defines the scope of common laboratory test methods applicable to all ISO 80369 series small-bore connectors.',
    appliesToEn: 'All application parts of the ISO / IEC 80369 series and the ISO 18250 series',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'None (scope clause)',
    regulatoryTipEn: 'ISO 80369-20 does not require laboratory accreditation; using an ISO/IEC 17025 laboratory is a company or submission choice, not a requirement of this standard.'
  },
  'iso20-clause-2': {
    titleEn: 'Normative References',
    objectiveEn: 'Lists the two normatively referenced documents: ISO 14971:2019 (risk management) and ISO 80369-1 (general requirements for small-bore connectors).',
    appliesToEn: 'Checking the edition of the referenced documents',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'None (this clause contains no test procedure)',
    regulatoryTipEn: 'Instrument accuracy is set in each annex X.3 (e.g. B.3.5 timing ±1 s, B.3.6 pressure ±0.3 %); calibration and traceability belong to the laboratory quality system, not to this clause.'
  },
  'iso20-clause-3': {
    titleEn: 'Terms and Definitions',
    objectiveEn: 'Defines the term "type test" (3.1); other terms such as cone, socket, connector and test method are taken from ISO 80369-1 and ISO 14971.',
    appliesToEn: 'Laboratory test reports and data records',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Test report terminology review checklist',
    regulatoryTipEn: 'Consistent and unambiguous nomenclature is the foundation of regulatory report quality and audit compliance.'
  },
  'iso20-clause-4': {
    titleEn: 'General Requirements & Test Conditions',
    objectiveEn: 'Clause 4 lists the test methods and their annexes in Table 1 (Annexes B-I, K), allows modification per Annex J for statistical analysis, and states all tests are type tests. Preconditioning and environmental conditions are not in Clause 4 but in each annex X.2 (e.g. B.2.1 / B.2.2).',
    appliesToEn: 'All ISO 80369-20 annex test methods',
    typeEn: 'Test Method',
    fixtureRequiredEn: 'Temperature and humidity controlled conditioning chamber',
    regulatoryTipEn: 'Connectors of hygroscopic materials (e.g. Nylon PA) must be preconditioned (annex X.2.1); preconditioning need not be performed for non-hygroscopic materials.'
  },
  'iso20-annex-a': {
    titleEn: 'Annex A - Rationale and Guidance (informative)',
    objectiveEn: 'Explains the rationale and history of each ISO 80369-20 test method (Annexes B to K) for readers who did not take part in developing the standard. It contains no test procedure and no dimensional measurement method.',
    appliesToEn: 'Background to the ISO 80369-20 test methods (not a test method)',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Dimensional conformance (ISO 80369-7 Clause 5) is shown against the ISO 80369-7 Annex B drawings, not ISO 80369-20 Annex A.'
  },
  'iso20-annex-i': {
    titleEn: 'Annex I - Disconnection by Unscrewing Test Method (not required by ISO 80369-7:2021)',
    objectiveEn: 'Confirms that connectors connected and disconnected several times a day can be unscrewed by the user: apply an increasing unscrewing torque until separation and record the peak torque. ISO 80369-7:2021 Clause 6 does not cite this annex and sets no torque limit or reference connector for it, so it cannot serve as clause 6.5 (Annex G) or other ISO 80369-7 conformance evidence.',
    appliesToEn: 'Locking and slip connectors, only where the application standard specifies it; not specified for ISO 80369-7 Luer connectors',
    typeEn: 'Test Method (supplementary)',
    fixtureRequiredEn: 'Reference connector specified by the application standard (none specified by ISO 80369-7:2021)',
    regulatoryTipEn: 'Usable as supplementary ease-of-disconnection evidence for usability engineering (IEC 62366); ISO 80369-7:2021 clause 6.5 conformance must still be shown with Annex G results.'
  },
  'iso7-clause-1': {
    titleEn: 'Scope of ISO 80369-7',
    objectiveEn: 'Defines that ISO 80369-7 applies to small-bore Luer connectors used in intravascular or subcutaneous medical applications.',
    appliesToEn: 'All IV infusion lines, syringes, indwelling needles, stopcocks, and catheter connector interfaces',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Regulatory applicability review checklist',
    regulatoryTipEn: 'First step for 510(k)/CE submissions: confirm regulatory classification and scope of applicable standard.'
  },
  'iso7-clause-2': {
    titleEn: 'Normative References',
    objectiveEn: 'Lists indispensable normative references for ISO 80369-7 testing: ISO 80369-1 (general non-interchangeability) and ISO 80369-20 (common test methods).',
    appliesToEn: 'ISO 80369-1 and ISO 80369-20 current editions',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Standards traceability records',
    regulatoryTipEn: 'The ISO 594 series has been replaced by the ISO 80369 series (ISO 80369-20 A.2.7 and A.2.13 call it the withdrawn ISO 594 series).'
  },
  'iso7-clause-3': {
    titleEn: 'Terms and Definitions',
    objectiveEn: 'Defines 8 terms: auxiliary dimension, Luer connector, Luer slip connector, Luer lock connector, normal use, rated, rigid material and semi-rigid material; other terms are taken from ISO 80369-1, ISO 14971 and other standards.',
    appliesToEn: 'All Luer connector technical documents and engineering drawings',
    typeEn: 'Requirement',
    fixtureRequiredEn: 'Specification document review',
    regulatoryTipEn: 'Align DHF (Design History File) nomenclature table with Clause 3 definitions to prevent regulatory RFIs.'
  },
  'iso20-annex-l': {
    objectiveEn: 'Table L.1 maps this document to the IMDRF/GRRP WG/N47:2018 essential principles: 5.3.3, 5.5.1 and 5.5.5 each correspond to Clause 4 and Annexes B to K, and each is only partially covered. An essential principle absent from Table L.1 is not addressed by this document.',
    appliesToEn: 'Essential principles checklist in the technical documentation',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'When citing Annex L, also cite the application standard (e.g. ISO 80369-7) and manufacturing evidence to cover what Table L.1 says this document does not.'
  },
  'iso20-annex-m': {
    objectiveEn: 'Lists the 13 italicized defined terms and their sources: only type test (3.1) is defined in this document; the rest come from ISO 80369-1 (accessory, application, cone, connection, connector, small-bore, socket, test method) and ISO 14971:2019 (manufacturer, medical device, procedure, risk).',
    appliesToEn: 'Terminology in test reports and technical documentation',
    typeEn: 'General Principle',
    fixtureRequiredEn: 'Not applicable (informative annex, no apparatus)',
    regulatoryTipEn: 'Source clause numbers follow the third edition of ISO 80369-1; check the numbers if you cite ISO 80369-1:2018.'
  },
  'iso20-general-procedure': {
    titleEn: 'Assembly Step Shared by Annexes B–I and K',
    objectiveEn: 'Collects the assembly step repeated in the X.4 procedure of Annexes B-I and K (a summary by this tool; ISO 80369-20 has no separate general-procedure clause). Annexes G and H have the locking branch only.',
    appliesToEn: 'All ISO 80369-20 performance test annexes',
    typeEn: 'Test Method',
    fixtureRequiredEn: `Calibrated Torque Driver (${fmt('preAssemblyTorqueLock')}) & Axial Force Rig (${fmt('preAssemblyForce')})`,
    regulatoryTipEn: 'Engineering suggestion, not a standard requirement: an automated system can record the torque and axial-force curves as objective evidence that the X.4 a) pre-assembly was performed.'
  }
};

const FIGURE_I18N: Record<string, FigureI18nData> = {
  'A.1': {
    worstCaseReasonEn: 'Establishes normative cross-discipline physical lockout baseline, ensuring medical small-bore connectors from different clinical domains cannot misconnect.',
    descriptionEn: 'ISO 80369 Family non-interchangeability geometry matrix: vascular (Luer -7), enteral (ENFit -3), neuraxial (NRFit -6), and breathing (-2) isolation architecture.'
  },
  'B.1': {
    worstCaseReasonEn: 'Standard male Luer slip connector (L1), intended for non-threaded sliding engagement.',
    descriptionEn: '6% (1:16.667) male Luer slip connector CAD dimensional drawing: cone length e >= 7.5 mm, small-end diameter Od 3.970-4.035 mm, large-end diameter Og 4.375-4.440 mm, and taper slope.'
  },
  'B.2': {
    worstCaseReasonEn: 'Standard female Luer slip connector (L1), intended for receiving male slip cone.',
    descriptionEn: '6% female Luer slip connector CAD dimensional drawing: major ID OD 4.225-4.270 mm, minor ID OG 3.820-3.865 mm, and internal socket angle.'
  },
  'B.3': {
    worstCaseReasonEn: 'Equipped with standard rigid collar and internal threads, providing robust locking interface with female lugs.',
    descriptionEn: 'Male Luer lock connector with rigid internal thread collar CAD drawing: thread pitch = 2.5 mm, 25 deg thread profile, crest position t <= 3.2 mm, and projection c >= 2.1 mm.'
  },
  'B.4': {
    worstCaseReasonEn: 'Features rotatable collar for flexible clinical line positioning while preventing line kink.',
    descriptionEn: 'Male Luer lock connector with rotatable thread collar CAD drawing: specifies swivel clearance, retaining groove, and axial play limits.'
  },
  'B.5': {
    worstCaseReasonEn: 'Alternative design incorporating external collar with internal threads for syringe tips and stopcocks.',
    descriptionEn: 'Male Luer lock connector with external collar CAD drawing: specifies thread dimensions, collar outer diameter, and engagement depth.'
  },
  'B.6': {
    worstCaseReasonEn: 'Standard female Luer lock connector (L2) with dual symmetric lugs for secure thread engagement.',
    descriptionEn: `Female Luer lock connector with threaded lugs CAD drawing: specifies lug width ${fmt('nominalLugWidth')}, lead chamfers, and external envelope.`
  },
  'B.7': {
    worstCaseReasonEn: 'Female Luer lock connector variant B with right-angled lugs, common in injection-molded components.',
    descriptionEn: 'Female Luer lock connector with right-angled lugs CAD drawing: specifies right-angle profile, radius, and lug width.'
  },
  'B.8': {
    worstCaseReasonEn: 'Female Luer lock connector variant C with extended lugs for high-torque manual handling.',
    descriptionEn: 'Female Luer lock connector variant C CAD drawing: specifies extended profile, grip tabs, and dimensional envelope.'
  },
  'C.1': {
    worstCaseReasonEn: `Nominal female Luer lock reference connector (${fmt('nominalLugWidth')} lug width, Ra <= 0.8 um) for standard leakage and durability testing.`,
    descriptionEn: `Female Luer lock metal reference connector (Nominal, Fig.C.1): hardened stainless steel, ${fmt('nominalLugWidth')} lug width, Ra <= 0.8 um, used for testing male lock connectors in 6.1/6.2 leakage, 6.3 stress cracking, 6.5 unscrewing and non-interconnectable characteristics.`
  },
  'C.2': {
    worstCaseReasonEn: 'Nominal male Luer slip reference connector for evaluating female slip connectors.',
    descriptionEn: 'Male Luer slip metal reference connector (Nominal, Fig.C.2): hardened stainless steel, 6% precision ground taper, used for testing female slip connectors in 6.1/6.2 leakage, 6.3 stress cracking, 6.4 axial separation and non-interconnectable characteristics.'
  },
  'C.3': {
    worstCaseReasonEn: `Mandated worst-case female reference connector (narrowed ${fmt('narrowLugWidth')} lug width, 30 deg flank angle). Severe stress concentration tests hoop expansion and shear resistance under 6.4 pull and 6.6 overriding!`,
    descriptionEn: `Worst-case female reference connector (Fig.C.3): narrowed ${fmt('narrowLugWidth')} lug width (-22% area), 30 deg back flank angle. Mandated for Clause 6.4 axial separation and Clause 6.6 overriding torque tests.`
  },
  'C.4': {
    worstCaseReasonEn: 'Nominal male Luer lock reference connector for evaluating female lock connectors under standard conditions.',
    descriptionEn: 'Male Luer lock metal reference connector (Nominal, Fig.C.4): precision internal threads and 6% male cone, used for testing female lock connectors in 6.1/6.2 leakage, 6.3 stress cracking, 6.5 unscrewing and non-interconnectable characteristics.'
  },
  'C.5': {
    worstCaseReasonEn: 'Nominal female Luer slip reference connector for evaluating male slip connectors.',
    descriptionEn: 'Female Luer slip metal reference connector (Nominal, Fig.C.5): precision internal socket, Ra <= 0.8 um, used for testing male slip connectors in 6.1/6.2 leakage, 6.3 stress cracking, 6.4 axial separation and non-interconnectable characteristics.'
  },
  'C.6': {
    worstCaseReasonEn: 'Mandated worst-case male Luer lock reference connector with minimized thread engagement profile for mechanical testing of female connectors.',
    descriptionEn: 'Worst-case male Luer lock reference connector (Fig.C.6): hardened stainless steel, minimized thread profile, mandated for testing female Luer lock mechanical retention.'
  },
  'SML': {
    worstCaseReasonEn: 'Small-volume Luer connector profile used in ophthalmic, pediatric, and low-dead-space syringes.',
    descriptionEn: 'Small-volume Luer connector profile CAD drawing: minimizes internal residual dead volume while preserving 6% taper seal.'
  },
  'ISO20-B.1': {
    worstCaseReasonEn: 'Standard laboratory test rig schematic for positive pressure decay testing.',
    descriptionEn: 'ISO 80369-20 Figure B.1: Testing apparatus layout for pressure decay positive pressure leakage method, including air source, shut-off valve, precision transducer, and test volume.'
  },
  'ISO20-B.2': {
    worstCaseReasonEn: `Pressure decay test curve stages: Charge -> Settle (Thermal equalization) -> Measure (${fmt('decayHold', { sep: '-' })}) -> Exhaust.`,
    descriptionEn: 'ISO 80369-20 Annex B.4 pressure decay process curve diagram: illustrates pressurization, stabilization, differential pressure measurement (Delta P), and exhaust cycle.'
  },
  'ISO20-C.1': {
    worstCaseReasonEn: 'Standard laboratory test apparatus layout for positive pressure liquid leakage testing.',
    descriptionEn: 'ISO 80369-20 Figure C.1: Falling drop liquid leakage test apparatus layout, showing water reservoir, de-aeration chamber, pressure regulator, and observation plate.'
  },
  'ISO20-D.1': {
    worstCaseReasonEn: 'Standard vacuum decay test apparatus schematic.',
    descriptionEn: 'ISO 80369-20 Figure D.1: Testing apparatus layout for sub-atmospheric air leakage under vacuum decay, showing vacuum pump, shut-off valve, and negative pressure transducer.'
  },
  'ISO20-E.1': {
    worstCaseReasonEn: 'Stress cracking test setup schematic.',
    descriptionEn: `ISO 80369-20 Annex E stress cracking test procedure schematic: assembled connector held assembled at 15 to 30 deg C for >= ${fmt('assemblyHold')}, followed by Clause 6.1.1 fluid leakage testing.`
  },
  'ISO20-F.1': {
    worstCaseReasonEn: 'Universal tensile testing machine setup for axial pull load separation tests.',
    descriptionEn: 'ISO 80369-20 Figure F.1: Apparatus setup for resistance to separation from axial load, showing axial alignment grips and load cell.'
  },
  'ISO20-G.1': {
    worstCaseReasonEn: 'Torsional test bench setup for unscrewing torque evaluation.',
    descriptionEn: 'ISO 80369-20 Figure G.1: Apparatus setup for resistance to separation from unscrewing torque, illustrating torque gauge and rotational drive.'
  },
  'ISO20-H.1': {
    worstCaseReasonEn: 'Overriding torque test bench and collar hoop stress expansion schematic.',
    descriptionEn: 'ISO 80369-20 Figure H.1: Overriding torque test apparatus schematic, showing torque transducer, rotary chuck, and Figure C.3 worst-case reference fixture.'
  },
  'ISO20-J.1': {
    worstCaseReasonEn: 'Dual-axis pre-assembly apparatus concept schematic (Enersol S15A concept).',
    descriptionEn: `Pre-assembly schematic for the X.4 assembly step of ISO 80369-20:2024 (not an ISO figure). Lock: collar torque ${fmt('preAssemblyTorqueLock', { sep: '-' })}, then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip: ${fmt('preAssemblyForce', { sep: '-' })} axial force, then rotate ≤ 90° at ${fmt('preAssemblyTorqueSlip', { prefix: '≤ ' })}; hold ${fmt('preAssemblyHold', { sep: '-' })} and release.`
  },
  'ISO20-K.1': {
    worstCaseReasonEn: 'Aspiration bubble detection test apparatus schematic.',
    descriptionEn: 'ISO 80369-20 Figure K.1: Air leakage during aspiration apparatus, with water-filled connectors below a transparent water vessel, manometer, stop valve and vacuum source. Not cited by ISO 80369-7:2021; clause 6.2 conformance uses Annex D.'
  }
};

const TERM_DICTIONARY_EN: Record<string, string> = {
  // Application Domains & Anatomical Classifications
  '血管應用 (-7)': 'Vascular App (-7)',
  '腸道應用 (-3)': 'Enteral App (-3)',
  '神經軸 (-6)': 'Neuraxial App (-6)',
  '防呆互斥矩陣 Lockout': 'Lockout Matrix',
  '非通用介面，100% 避免跨應用誤接': 'Non-interchangeable interface preventing misconnections',
  '預防靜脈藥物誤注入脊髓或腸胃道': 'Preventing IV Drug Misconnection into Spine/Enteral',
  '3D CAD 碰撞分析 & 實體強制互接測試': '3D CAD Collision Analysis & Physical Lockout Mating',
  '包絡尺寸參考 (Annex B Fig.B.6)': 'Envelope dimension reference (Annex B Fig.B.6)',
  '標準未規定（依實驗室 SOP）': 'Not specified by the standard (lab SOP)',
  '加載速率': 'Loading Rate',

  // Geometric Dimensions & Features
  '錐體長度 e': 'Cone Length e',
  '小端直徑 Ød': 'Small End Ød',
  '大端直徑 Øg': 'Large End Øg',
  '大端內徑 ØD': 'Large ID ØD',
  '小端內徑 ØG': 'Small ID ØG',
  '公錐小端直徑 Ød': 'Small End Diameter Ød',
  '最小配合長度 Min Length': 'Min Engagement Length',
  '圓錐斜率 Taper Ratio': 'Taper Ratio (6%)',
  '錐度斜率 Taper Angle': 'Taper Angle (3.44°, auxiliary dimension)',
  '錐度 (Taper)': '6% Taper',
  '6% 內錐面': '6% Internal Cone',
  '6% Luer 標稱錐度': '6% Luer Nominal Taper',
  'NRFit 20% 大錐度': 'NRFit 20% Steep Taper',
  'ENFit 反向鎖定結構': 'ENFit Reverse Lock Geometry',
  '螺距 Pitch': 'Thread Pitch (2.5 mm)',
  '外螺紋 (Thread)': 'External Thread',
  '螺紋特徵': 'Thread Characteristics',
  '螺紋結構': 'Thread Structure',
  '投影量 c': 'Projection c',
  '牙型角度': 'Thread Flank Angle',
  '25° (雙線螺紋)': '25° (Double-start Thread)',
  '360° 全周螺紋': '360° Continuous Full Thread',
  '標稱全螺紋/雙線螺紋': 'Nominal Full / Double-start Thread',
  '最壞情況極限牙型': 'Worst-case Limit Thread Profile',
  '套環結構': 'Collar Structure',
  '獨立 360° 旋轉套環': 'Independent 360° Swivel Collar',
  '防管路扭曲 (Anti-Torsion)': 'Anti-torsion Tubing Protection',
  '主要功能': 'Main Function',
  '耳翼寬度': 'Lug Width',
  '背側角度': 'Flank Angle',
  '耳翼樣態': 'Lug Profile',
  '包絡直徑': 'Envelope Diameter',
  'Ø7.80 mm (最大外界)': 'Ø7.80 mm (Max Envelope)',
  'Variant A 直角耳翼': 'Variant A Right-angled Lug',
  '耳翼寬度 (Tab Width)': 'Lug Width (Tab Width)',
  '背側角度 (Flank Angle)': 'Flank Angle (30°)',
  '標準耳翼寬度 Tab Width': 'Standard Lug Width',
  '標稱母耳翼 C.1 Tab Width': `Nominal Lug Width (C.1 ${fmt('nominalLugWidth', { unit: 'mm' })})`,
  '極限母耳翼 C.3 Tab Width': `Worst-Case Lug Width (C.3 ${fmt('narrowLugWidth', { unit: 'mm' })})`,
  '3.50 (C.1 標稱)': `${fmt('nominalLugWidth')} (C.1 Nominal)`,
  '3.50 mm (標稱)': `${fmt('nominalLugWidth')} (Nominal)`,
  '2.71 (縮窄 22%)': `${fmt('narrowLugWidth')} (-22% narrowed)`,
  '2.71 mm (縮窄 22%)': `${fmt('narrowLugWidth')} (-22% narrowed)`,
  '30° (外撐力更大)': '30° (higher outward hoop force)',
  '僅 2 顆對稱耳翼 ("ears")': '2 symmetric lugs ("ears")',
  '特徵結構': 'Structural Features',
  '用途': 'Application Scope',

  // Connector Gender & Types
  '適用類型': 'Applies To',
  '適用受測物': 'Applies To',
  '母滑動 (Female Slip)': 'Female Slip',
  '公滑動 (Male Slip)': 'Male Slip',
  '母鎖定 (Female Lock)': 'Female Lock',
  '公鎖定 (Male Lock)': 'Male Lock',
  '母魯爾鎖定 (Female Lock)': 'Female Luer Lock',
  '公魯爾鎖定 (Male Lock)': 'Male Luer Lock',
  '母魯爾滑動 (Female Slip)': 'Female Luer Slip',
  '公魯爾滑動 (Male Slip)': 'Male Luer Slip',
  '母魯爾鎖定': 'Female Luer Lock',
  '公魯爾鎖定': 'Male Luer Lock',
  '母魯爾滑動': 'Female Luer Slip',
  '公魯爾滑動': 'Male Luer Slip',
  '公金屬件': 'Male Metal Fixture',
  '母金屬件': 'Female Metal Fixture',

  // Reference Fixtures & Materials
  '最壞夾具': 'Worst-Case Fixture',
  '最壞情況夾具': 'Worst-Case Fixture',
  '極限夾具 Critical Fixture': 'Critical Fixture',
  'Fig.C.3 (2.71mm 耳翼)': `Fig. C.3 (${fmt('narrowLugWidth', { unit: 'mm' })} narrow lug)`,
  'Fig.C.3 (公件) / Fig.C.6 (母件)': 'Fig. C.3 (Male) / Fig. C.6 (Female)',
  'Fig.C.3 (公件受測) / Fig.C.6 (母件受測)': 'Fig. C.3 (Male test) / Fig. C.6 (Female test)',
  'Fig.C.3 (公受測) / Fig.C.6 (母受測)': 'Fig. C.3 (Male) / Fig. C.6 (Female)',
  'Fig.C.3 (公受測物最壞情況) / Fig.C.6 (母受測物最壞情況)': 'Fig. C.3 (Male worst-case) / Fig. C.6 (Female worst-case)',
  'Fig.C.3 (公件: 2.71mm 窄耳翼) / Fig.C.6 (母件: 最壞情況公螺紋)': `Fig. C.3 (Male: ${fmt('narrowLugWidth', { unit: 'mm' })} narrow lug) / Fig. C.6 (Female: worst-case thread)`,
  '材質要求 Material': 'Material Requirement',
  '表面粗糙度 Surface Finish': `Surface Roughness (${fmt('roughnessRa')})`,
  '表面粗糙度': 'Surface Roughness (Ra)',
  'ISO C.1: 耐腐蝕剛性材料、Ra ≤ 0.8 μm（鋼種與硬度未規定；17-4PH 等屬實務選擇）': `Corrosion-resistant rigid material, ${fmt('roughnessRa')} (steel grade and hardness not specified; 17-4PH etc. is practice)`,

  // Quantitative Test Parameters & Conditions
  '裝配扭矩 Assembly Torque': 'Assembly Torque',
  '標準裝配扭矩 Assembly Torque': 'Assembly Torque',
  '預裝配扭矩 Assembly Torque': 'Pre-assembly Torque',
  '預裝配扭矩': 'Pre-assembly Torque',
  '預裝配軸向力 Axial Force': 'Pre-assembly Axial Force',
  '裝配軸向推力 Axial Force': 'Axial Assembly Force',
  '預裝配軸推力': 'Pre-assembly Push Force',
  '預裝配推力': 'Pre-assembly Push Force',
  '預裝配時間 Hold Time': 'Pre-assembly Hold Time',
  '裝配保持時間 Hold Time': 'Assembly Hold Time',
  '保持時間 Hold Time': 'Hold Time',
  '持壓時間 Hold Time': 'Hold Time',
  '持壓時間': 'Hold Time',
  '保持時間': 'Hold Time',
  '測試靜置時間 Duration': 'Conditioning Duration',
  '靜置時間 Conditioning Time': 'Conditioning Duration',
  '靜置時間': 'Conditioning Duration',
  '測試壓力 Test Pressure': 'Test Pressure',
  '測試壓力': 'Test Pressure',
  '感測器精度': 'Sensor Accuracy',
  '氣壓降極限 Max Leakage Rate': 'Max Leakage Rate Limit',
  '氣壓壓降極限 Max Leakage Rate': 'Max Leakage Rate Limit',
  '洩漏極限 Max Leakage Rate': 'Max Leakage Rate Limit',
  '洩漏極限': 'Leakage Rate Limit',
  '負壓極限 Test Vacuum': 'Test Vacuum',
  '負壓範圍': 'Vacuum Range',
  '真空負壓 Test Vacuum': 'Test Vacuum',
  '水滴法持壓 Hold Time': 'Falling Drop Hold Time',
  '壓降法持壓 Hold Time': 'Pressure Decay Hold Time',
  '破壞扭矩 Over-torque': 'Breaking Over-torque',
  '過載扭矩': 'Over-torque',
  '測試扭矩 Test Torque': 'Test Torque',
  '伺服轉速': 'Rotational Speed',
  '軸向拉力 Pull Force': 'Axial Pull Force',
  '鎖定型軸向力 Lock Force': 'Lock Axial Pull Force',
  '滑動型軸向力 Slip Force': 'Slip Axial Pull Force',
  'Lock 測試拉力': `Lock Pull Force (${fmt('separationForceLock')})`,
  'Slip 測試拉力': `Slip Pull Force (${fmt('separationForceSlip')})`,
  '預旋扭矩 Pre-Torque': 'Pre-Torque',
  '反向扭矩 Reverse Torque': 'Reverse Torque',
  '反向扭矩 Unscrewing Torque': 'Unscrewing Torque',
  'Annex G 反旋力': 'Annex G Unscrewing Torque',
  'Annex I 拆卸峰值': 'Annex I Peak Removal Force',
  'Annex I 拆卸峰值 (僅供參考)': 'Annex I Peak Disconnection Torque (reference only)',
  '物理機制 Physics': 'Physical Mechanism',
  '失敗模式 Failure Mode': 'Failure Mode',
  '機構系統 Mechanism': 'Mechanical Mechanism',
  '適用標準 Target Standard': 'Target Standard',
  '防錯設計 Misconnection Proof': 'Misconnection Proofing',
  '風險管制 Safety Risk': 'Safety Risk Control',
  '引用規範 References': 'Normative References',
  '核心術語 Core Terms': 'Core Terms',
  '統計方法 Method': 'Statistical Method',
  '常態性測試 Normality Test': 'Normality Test',
  '容許限 UTL/LTL': 'Tolerance Limit (UTL/LTL)',
  '變量容差限度 UTL/LTL': 'Tolerance Limit (UTL/LTL)',
  'k 係數 k-Factor': 'k-Factor',
  '最小樣本數 Min n': 'Minimum Sample Size n',
  '置信水準 / 遵從率 95/95': 'Confidence / Conformance (95/95)',
  '原理附錄 Rationale Annex': 'Rationale Annex',
  '評估附錄 Assessment Annex': 'Assessment Annex',
  '測試矩陣 Summary Matrix': 'Summary Matrix',
  '可用性要求摘要 Usability Summary': 'Usability Requirements Summary',
  'IMDRF 基本原則對照 IMDRF Principles': 'IMDRF Essential Principles',
  '術語索引 Term Index': 'Index of Defined Terms',
  '測試方法': 'Test Method',
  '合格標準': 'Acceptance Criteria',
  '試驗條件': 'Test Conditions',
  '試驗環境 Ambient Environment': 'Ambient Environment',
  '靜置環境 Environment': 'Conditioning Environment',
  '環境溫度 Temperature': 'Ambient Temperature',
  '環境溫度': 'Ambient Temperature',
  '測試介質': 'Test Medium',
  '檢測基準': 'Inspection Criteria',
  '預處理環境 Preconditioning (ISO 80369-20)': 'Preconditioning (ISO 80369-20)',
  '測試執行環境 Test Environment': 'Test Environment',
  '法規效力': 'Regulatory Validity',

  // Failure & Physical Descriptions
  '環向應力膨脹 (Hoop Expansion) 滑脫': 'Hoop Expansion Overriding Failure',
  '6% 錐面摩擦自鎖力 (Self-locking taper)': '6% Cone Friction Self-Locking Force',
  '雙軸線性導軌重錘與定扭矩盤 (S15A 原理)': 'Biaxial Linear Guide Deadweight & Torque Disk (S15A)',
  '容許限分析 (Tolerance Limit Analysis)': 'Tolerance Limit Analysis (UTL/LTL)',
  '必須先驗證數據符合常態分佈（如 Shapiro-Wilk）': 'Verify data follows normal distribution (e.g. Shapiro-Wilk)',
  '單側公差上限 (Upper Tolerance Limit)': 'Upper Tolerance Limit (UTL)',
  '依樣本數 n 與信心水準 (95%/99%) 查表決定': 'Determined via table lookup for sample size n & confidence level (95%/99%)',
  '無水滴擴散': 'Zero droplet formation or dripping',
  '水下沉浸目視氣泡法': 'Submerged Visual Bubble Method',
  '無連續產生氣泡流': 'No continuous bubble stream',
  '❌ 不被 FDA / TFDA 認可': '❌ Not accepted by FDA / TFDA',

  // Stages & Chronological Values
  '1. 充氣 (Fill)': '1. Fill Phase',
  '2. 穩定 (Stabilize)': '2. Stabilize Phase',
  '3. 測試 (Test)': '3. Test Phase',
  '4. 排氣 (Exhaust)': '4. Exhaust Phase',
  '0 ~ 5 秒 (對應 Annex B.4 c 施加壓力)': '0 – 5 s (Pressurization per Annex B.4 c)',
  '5 ~ 15 秒 (隔離氣源熱平衡與蠕變穩定)': '5 – 15 s (Thermal equilibrium & stabilization)',
  '15 ~ 35 秒 (對應 Annex B.4 d/e 量測 ΔP)': '15 – 35 s (ΔP differential measurement per Annex B.4 d/e)',
  '35 秒後 (測試結束釋放壓力)': 'After 35 s (Test complete, exhaust pressure)',
  '15 ~ 20 秒': `${fmt('decayHold', { sep: ' – ' })}`,
  '30 ~ 35 秒': `${fmt('hydraulicHold', { sep: ' – ' })}`,
  '5 ~ 6 秒': `${fmt('preAssemblyHold', { sep: ' – ' })}`,
  '5 - 6 秒': `${fmt('preAssemblyHold', { sep: ' – ' })}`,
  '≥ 48 小時': `≥ ${fmt('assemblyHold')}`,
  '32 ~ 35 N (10-15秒)': `${fmt('separationForceLock', { sep: ' – ' })} (${fmt('loadHold')})`,
  '23 ~ 25 N (10-15秒)': `${fmt('separationForceSlip', { sep: ' – ' })} (${fmt('loadHold')})`,
  '0.02 N·m (持壓 10s)': '0.02 N·m (hold 10 s)',
  '靜置 10~15 分鐘後量測': 'Measure after 10–15 min relaxation',
  '去離子水 (De-aerated Water)': 'De-aerated Distilled Water',
  '依應用標準規定 (ISO 80369-7:2021 未規定)': 'Per application standard (not specified by ISO 80369-7:2021)',
  '依應用標準規定 (ISO 80369-7:2021 未規定；0.24 N·m 為 I.3.4 量測設備最低量程，非判定值)': 'Per application standard (not specified by ISO 80369-7:2021; 0.24 N·m is the I.3.4 minimum instrument range, not a limit)',

  // Units & Basic Modifiers
  '秒': 's',
  '小時': 'h',
  '分': 'min'
};

export const getTopicShortSummary = (topic: any, isEn: boolean): string => {
  if (!topic) return '';
  if (!isEn) return topic.shortSummaryZh || '';
  if (topic.shortSummaryEn) return topic.shortSummaryEn;
  return TOPIC_I18N[topic.id]?.shortSummaryEn || topic.shortSummaryZh || '';
};

export const getTopicDetailedDescription = (topic: any, isEn: boolean): string => {
  if (!topic) return '';
  if (!isEn) return topic.detailedDescriptionZh || '';
  if (topic.detailedDescriptionEn) return topic.detailedDescriptionEn;
  return TOPIC_I18N[topic.id]?.detailedDescriptionEn || topic.detailedDescriptionZh || '';
};

export const getClauseObjective = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.objectiveZh || '';
  if (clause.objectiveEn) return clause.objectiveEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.objectiveEn || clause.objectiveZh || '';
};

export const getClauseAppliesTo = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.appliesToZh || '';
  if (clause.appliesToEn) return clause.appliesToEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.appliesToEn || clause.appliesToZh || '';
};

export const getClauseTitle = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.titleZh || '';
  if (clause.titleEn) return clause.titleEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.titleEn || clause.titleZh || '';
};

export const getClauseType = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.typeZh || '';
  if (clause.typeEn) return clause.typeEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.typeEn || (clause.standard?.includes('80369-20') ? 'Test Method' : 'Requirement');
};

export const getClauseRegulatoryTip = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.regulatoryTipZh || '';
  if (clause.regulatoryTipEn) return clause.regulatoryTipEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.regulatoryTipEn || clause.regulatoryTipZh || '';
};

export const getClauseFixture = (clause: any, isEn: boolean): string => {
  if (!clause) return '';
  if (!isEn) return clause.fixtureRequiredZh || '';
  if (clause.fixtureRequiredEn) return clause.fixtureRequiredEn;
  const id = clause.id || '';
  return CLAUSE_I18N[id]?.fixtureRequiredEn || clause.fixtureRequiredZh || '';
};

export const getFigureWorstCaseReason = (fig: any, isEn: boolean): string => {
  if (!fig) return '';
  if (!isEn) return fig.worstCaseReasonZh || '';
  if (fig.worstCaseReasonEn) return fig.worstCaseReasonEn;
  const id = fig.id || '';
  return FIGURE_I18N[id]?.worstCaseReasonEn || fig.worstCaseReasonZh || '';
};

export const getFigureDescription = (fig: any, isEn: boolean): string => {
  if (!fig) return '';
  if (!isEn) return fig.descriptionZh || fig.description || '';
  if (fig.descriptionEn) return fig.descriptionEn;
  if (fig.description && fig.description !== fig.descriptionZh) return fig.description;
  const id = fig.id || '';
  return FIGURE_I18N[id]?.descriptionEn || fig.descriptionZh || '';
};

/**
 * Universal text translator with comprehensive dictionary lookup and intelligent CJK extraction fallbacks.
 */
export const translateHighlightText = (text: string, isEn: boolean): string => {
  if (!text) return '';
  if (!isEn) return text;
  
  const trimmed = text.trim();
  if (TERM_DICTIONARY_EN[trimmed]) {
    return TERM_DICTIONARY_EN[trimmed];
  }

  // Check if string contains CJK
  const cjkRegex = /[\u4e00-\u9fff]/;
  if (!cjkRegex.test(trimmed)) {
    return trimmed;
  }

  // Fallback 1: Extract English substring from parentheses e.g. "公魯爾鎖定 (Male Lock)" -> "Male Lock"
  const parenMatch = trimmed.match(/\(([A-Za-z0-9\s.,'°%≥≤·\-–/±]+)\)/);
  if (parenMatch && parenMatch[1] && !cjkRegex.test(parenMatch[1])) {
    return parenMatch[1].trim();
  }

  // Fallback 2: Extract trailing English text after Chinese e.g. "裝配扭矩 Assembly Torque" -> "Assembly Torque"
  const trailingEnMatch = trimmed.match(/[\u4e00-\u9fff]+\s+([A-Za-z0-9\s()·.\-–/±%≥≤]+)$/);
  if (trailingEnMatch && trailingEnMatch[1] && !cjkRegex.test(trailingEnMatch[1])) {
    return trailingEnMatch[1].trim();
  }

  // Fallback 3: Common substring replacements
  let replaced = trimmed
    .replace(/秒/g, ' s')
    .replace(/小時/g, ' h')
    .replace(/分鐘/g, ' min')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/推力/g, 'Axial Force')
    .replace(/拉力/g, 'Pull Force')
    .replace(/扭矩/g, 'Torque')
    .replace(/真空/g, 'Vacuum')
    .replace(/負壓/g, 'Vacuum')
    .replace(/水壓法/g, 'Hydraulic')
    .replace(/氣壓法/g, 'Pressure Decay')
    .replace(/水或空氣/g, 'Water or Air')
    .replace(/預處理/g, 'Preconditioning')
    .replace(/測試執行/g, 'Test')
    .replace(/相對濕度/g, 'Relative Humidity')
    .replace(/環境溫度/g, 'Ambient Temp')
    .replace(/持壓/g, 'Hold')
    .replace(/保持/g, 'Hold')
    .replace(/標準/g, 'Standard');

  // Strip remaining solitary CJK characters if meaningful English exists
  if (/[A-Za-z0-9]/.test(replaced)) {
    replaced = replaced.replace(/[\u4e00-\u9fff]+/g, '').trim();
  }

  return replaced || trimmed;
};

/**
 * Translates quantitative conditions strings (temperature, pressure, hold time, media) into English.
 */
export const translateQuantitativeCondition = (text?: string, isEn?: boolean): string => {
  if (!text) return '';
  if (!isEn) return text;

  const trimmed = text.trim();
  if (TERM_DICTIONARY_EN[trimmed]) return TERM_DICTIONARY_EN[trimmed];

  const cjkRegex = /[\u4e00-\u9fff]/;
  if (!cjkRegex.test(trimmed)) return trimmed;

  // Specific common patterns
  if (trimmed.includes('(Lock)') && trimmed.includes('微旋')) {
    return `${fmt('preAssemblyTorqueLock')} (Lock) / ${fmt('preAssemblyTorqueSlip', { prefix: '≤ ' })} (Slip, rotate ≤ 90°)`;
  }
  if (trimmed.startsWith('標準未規定') && trimmed.includes('尺寸量測溫度')) {
    return 'Not specified by the standard (measuring temperature per the laboratory procedure)';
  }
  if (trimmed.includes('預處理') && trimmed.includes('20 ± 5') && trimmed.includes('15°C – 30°C')) {
    return 'Preconditioning: (20 ± 5)°C / Test: 15°C – 30°C (each annex X.2, e.g. B.2.1 / B.2.2)';
  }
  if (trimmed.includes(`≥ ${fmt('preconditioning', { unit: ' 小時' })}`)) return `≥ ${fmt('preconditioning')} (Preconditioning)`;
  if (trimmed.includes('相對濕度 RH')) {
    return 'RH: Preconditioning (50 ± 10)% / Test 10% – 70%';
  }
  if (trimmed.includes('水滴法') && trimmed.includes('壓降法')) {
    return `${fmt('hydraulicHold')} (Hydraulic) / ${fmt('decayHold')} (Pneumatic)`;
  }
  if (trimmed === '水或空氣') return 'Water or Air';
  if (trimmed.includes('蒸餾水') || trimmed.includes('亞甲藍')) {
    return 'Distilled / potable water (methylene blue dye optional)';
  }
  if (trimmed.includes('80.0') && trimmed.includes('真空負壓')) {
    return `${fmt('vacuumPressure')} (Vacuum)`;
  }
  if (trimmed.includes('80.0') && trimmed.includes('負壓')) {
    return `${fmt('vacuumPressure')} (Vacuum)`;
  }
  if (trimmed.includes('指定測試時間')) return 'Designated test duration';
  if (trimmed.includes('透明水容器')) return 'Transparent water vessel (~1/3 filled)';
  if (trimmed.includes('0.018') && trimmed.includes('反向')) {
    return `${fmt('unscrewTorque')} (Reverse)`;
  }
  if (trimmed.includes('10 - 15 分鐘') && trimmed.includes('靜置')) {
    return '10–15 min (Relaxation)';
  }
  if (trimmed.includes('按產品規格上限')) {
    return 'Per the application part limit (ISO 80369-7:2021 sets none)';
  }
  if (trimmed.includes(`${fmt('preAssemblyForce', { sep: ' - ' })}`) && trimmed.includes('軸向推力')) {
    return `${fmt('preAssemblyForce')} (Axial Push Force)`;
  }
  if (trimmed.includes(`${fmt('hydraulicHold', { sep: ' - ', unit: ' 秒' })}`)) return `${fmt('hydraulicHold')}`;
  if (trimmed.includes(`${fmt('decayHold', { sep: ' - ', unit: ' 秒' })}`) || trimmed.includes('15 秒 - 20 秒')) return `${fmt('decayHold')}`;
  if (trimmed.includes(`${fmt('loadHold', { sep: ' - ', unit: ' 秒' })}`) || trimmed.includes('10 秒 - 15 秒')) return `${fmt('loadHold')}`;
  if (trimmed.includes(`${fmt('overridingHold', { sep: ' - ', unit: ' 秒' })}`) || trimmed.includes('5 秒 - 10 秒')) return `${fmt('overridingHold')}`;
  if (trimmed.includes(`${fmt('preAssemblyHold', { sep: ' - ', unit: ' 秒' })}`)) return `${fmt('preAssemblyHold')}`;

  return translateHighlightText(trimmed, true);
};

/**
 * Returns English or Chinese test procedure steps for any clause.
 */
export const getClauseTestProcedureSteps = (clause: any, isEn: boolean): string[] => {
  if (!clause) return [];
  if (!isEn) return clause.testProcedureStepsZh || [];
  if (clause.testProcedureStepsEn && clause.testProcedureStepsEn.length > 0) {
    return clause.testProcedureStepsEn;
  }

  // Standard step templates for well-known ISO clauses
  const id = clause.id || '';
  if (id === 'iso7-6.1' || id === '6.1') {
    return [
      `Condition connector at (20 ± 5) °C and (50 ± 10) % RH for not less than ${fmt('preconditioning')} (ISO 80369-20:2024, X.2.1).`,
      `Pre-assemble to the reference connector per ISO 80369-20:2024 X.4 b): lock - collar torque ${fmt('preAssemblyTorqueLock', { sep: '-', unit: ' N.m' })} first, then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip - ${fmt('preAssemblyForce', { sep: '-' })} axial force first, then rotate <= 90 deg with torque <= 0.10 N.m. Hold ${fmt('preAssemblyHold', { sep: '-' })} then release.`,
      'Connect assembled test specimen to pressure test apparatus and purge internal air (hydraulic) or connect to dry pneumatic circuit with known system volume V.',
      `Apply (300 to 330) kPa test pressure and maintain for designated hold time: ${fmt('hydraulicHold')} for hydraulic falling drop or ${fmt('decayHold')} for pneumatic pressure decay.`,
      'Inspect for falling drop of liquid or record differential pressure change ΔP and verify compliance with acceptance criteria.'
    ];
  }
  if (id === 'iso7-6.2' || id === '6.2') {
    return [
      `Precondition connectors of hygroscopic material at (20 ± 5) °C and (50 ± 10) % RH for not less than ${fmt('preconditioning')} (ISO 80369-20:2024 D.2.1).`,
      `Pre-assemble to the reference connector per ISO 80369-20:2024 X.4 b): lock - collar torque ${fmt('preAssemblyTorqueLock', { sep: '-', unit: ' N.m' })} first, then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip - ${fmt('preAssemblyForce', { sep: '-' })} axial force first, then rotate <= 90 deg with torque <= 0.10 N.m. Hold ${fmt('preAssemblyHold', { sep: '-' })} then release.`,
      'Connect specimen to the ISO 80369-20 Annex D vacuum decay test system.',
      `Draw sub-atmospheric vacuum of (80.0 to 88.0) kPa and maintain for ${fmt('decayHold')}.`,
      `Record the pressure change ΔP over the ${fmt('decayHold')} hold and convert it to a leakage rate.`
    ];
  }
  if (id === 'iso7-6.3' || id === '6.3') {
    return [
      `Pre-assemble to the reference connector per ISO 80369-20:2024 X.4 b): lock - collar torque ${fmt('preAssemblyTorqueLock', { sep: '-', unit: ' N.m' })} first, then ${fmt('preAssemblyForce', { sep: '-' })} axial force; slip - ${fmt('preAssemblyForce', { sep: '-' })} axial force first, then rotate <= 90 deg with torque <= 0.10 N.m. Hold ${fmt('preAssemblyHold', { sep: '-' })} then release.`,
      `Leave the connector under test and reference connector assembled at ${fmt('holdTemperature')} and 10–70 % RH for not less than ${fmt('assemblyHold')} per ISO 80369-20 Annex E (E.2.2, E.4 b).`,
      `Without disassembling, perform the Clause 6.1.1 fluid leakage test (6.1.2 pressure decay or 6.1.3 positive-pressure liquid leakage, ${fmt('leakPressure')}). Do not use the 6.2 sub-atmospheric test. The leakage test preconditioning need not be repeated.`,
      'Record any unusual features observed in the test report per Annex E.5 h); these observations are not an acceptance criterion.'
    ];
  }
  if (id === 'iso7-6.4' || id === '6.4') {
    return [
      'Pre-assemble connector to the designated reference connector per ISO 80369-20 Annex F.4 (lock: Figure C.3 for male, Figure C.6 for female; slip: Figure C.5 for male, Figure C.2 for female).',
      'Mount assembled specimen in universal tensile testing machine using self-aligning grips.',
      `Apply the axial pull force at approximately 10 N/s (Annex F.4 b), with no force in other directions, until reaching ${fmt('separationForceSlip')} for slip connectors or ${fmt('separationForceLock')} for lock connectors.`,
      `Maintain peak axial pull load for ${fmt('loadHold')}.`,
      'Verify that connector remains completely assembled without separating from reference connector.'
    ];
  }
  if (id === 'iso7-6.5' || id === '6.5') {
    return [
      `Assemble the Luer lock connector to the Figure C.1 (male) / C.4 (female) reference connector per Annex G.4 a): collar torque ${fmt('preAssemblyTorqueLock')}, then, keeping the torque, ${fmt('preAssemblyForce')} axial force; hold ${fmt('preAssemblyHold')} and release.`,
      'Mount specimen in low-torque torsional test bench with axis strictly aligned.',
      `Apply an unscrewing torque of ${fmt('unscrewTorque', { sep: ' to ' })} to the collar, with no supplementary force in other directions (Annex G.4 b, c).`,
      `Maintain reverse unscrewing torque for ${fmt('loadHold')}.`,
      'Verify that threaded connection remains engaged without unscrewing or separating.'
    ];
  }
  if (id === 'iso7-6.6' || id === '6.6') {
    return [
      `Mandatory assembly to the reference connector (Figure C.3 for male, Figure C.6 for female) per Annex H.4 a): collar torque ${fmt('preAssemblyTorqueLock')}, then, keeping the torque, ${fmt('preAssemblyForce')} axial force; hold ${fmt('preAssemblyHold')} and release.`,
      'Mount assembly into rotary torque testing bench.',
      `Apply ${fmt('overridingTorque', { sep: ' to ' })}; for a floating or rotatable collar apply the unscrewing torque to the collar (Annex H.4 b). The standard sets no loading rate.`,
      `Maintain (0.15 to 0.17) N·m torque for ${fmt('overridingHold', { sep: ' to ' })}.`,
      'Confirm that the threads or lugs of the reference connector have not completely extended past those of the connector under test and that there is no cocking (Annex H.4 d).'
    ];
  }

  // Fallback: translate steps if available
  if (clause.testProcedureStepsZh && clause.testProcedureStepsZh.length > 0) {
    return clause.testProcedureStepsZh.map((step: string) => translateHighlightText(step, true));
  }

  return ['Follow standard protocol per ISO 80369-20 test clause methodology.'];
};

/** Common non-conformances of a clause in the chosen language (the English list when the record has one). */
export const getClauseCommonNonConformances = (clause: any, isEn: boolean): string[] => {
  if (!clause) return [];
  if (!isEn) return clause.commonNonConformancesZh || [];
  if (clause.commonNonConformancesEn && clause.commonNonConformancesEn.length > 0) return clause.commonNonConformancesEn;
  return (clause.commonNonConformancesZh || []).map((item: string) => translateHighlightText(item, true));
};

/**
 * Returns English or Chinese acceptance criteria for any clause.
 */
export const getClauseAcceptanceCriteria = (clause: any, isEn: boolean): string[] => {
  if (!clause) return [];
  if (!isEn) return clause.acceptanceCriteriaZh || [];
  if (clause.acceptanceCriteriaEn && clause.acceptanceCriteriaEn.length > 0) {
    return clause.acceptanceCriteriaEn;
  }

  const id = clause.id || '';
  if (id === 'iso7-6.1' || id === '6.1') {
    return [
      'Hydraulic method (6.1.3): No leakage sufficient to form a falling drop of water over (30 to 35) s at (300 to 330) kPa (visual check per ISO 80369-20 C.4 f)).',
      `Pneumatic pressure decay (6.1.2): Maximum leakage rate shall not exceed ${fmt('leakRateLimit', { prefix: '' })} over (15 to 20) s at (300 to 330) kPa.`,
      'A greater applied pressure may be used with either method (6.1.2, 6.1.3); passing either method satisfies 6.1.1. Pressure, hold time and acceptance values are set by ISO 80369-7 6.1.2 / 6.1.3, not by an ISO 80369-20 annex.'
    ];
  }
  if (id === 'iso7-6.2' || id === '6.2') {
    return [
      `Vacuum decay method (Annex D): Maximum leakage rate shall not exceed ${fmt('leakRateLimit', { prefix: '' })} over (15 to 20) s at (80.0 to 88.0) kPa negative pressure.`,
      'A greater applied sub-atmospheric pressure may be used. ISO 80369-20 Annex K is not cited by ISO 80369-7:2021.'
    ];
  }
  if (id === 'iso7-6.3' || id === '6.3') {
    return [
      `Statutory Acceptance: Shall meet the requirements of Clause 6.1.1 (6.1.2 pressure decay or 6.1.3 positive-pressure liquid leakage at ${fmt('leakPressure', { sep: ' to ' })}) after not less than ${fmt('assemblyHold')} assembly hold. This is the sole acceptance criterion; the standard sets no visual crack or crazing criterion (unusual features are only a report item, E.5 h).`
    ];
  }
  if (id === 'iso7-6.4' || id === '6.4') {
    return [
      'Slip connectors: Shall not separate from the reference connector (Figure C.5, female reference for male connectors under test; Figure C.2, male reference for female connectors under test) under 23 N to 25 N axial force for (10 to 15) s.',
      'Lock connectors: Shall not separate from the reference connector (Figure C.3, female reference for male connectors under test; Figure C.6, male reference for female connectors under test) under 32 N to 35 N axial force for (10 to 15) s.'
    ];
  }
  if (id === 'iso7-6.5' || id === '6.5') {
    return [
      'Luer lock connectors shall not separate from the reference connector under (0.018 to 0.020) N·m unscrewing torque for (10 to 15) s.'
    ];
  }
  if (id === 'iso7-6.6' || id === '6.6') {
    return [
      'Luer lock connectors shall not override the threads or lugs of the reference connector (Figure C.3, female reference for male connectors under test; Figure C.6, male reference for female connectors under test) under (0.15 to 0.17) N·m torque for (5 to 10) s.',
      'ISO 80369-20:2024 H.4 d) additionally requires confirming there is no cocking and that the connectors stay axially aligned; ISO 80369-7:2021 6.6 itself does not state this.'
    ];
  }
  if (id === 'iso7-clause-5' || id === 'iso7-clause-5.1') {
    return [
      'Dimensions and tolerances shall conform to ISO 80369-7 Figures and Tables B.1 through B.8 (Clause 5); the standard sets no sample size or statistical rule.',
      'The conical mating surface has a nominal 6 % (Luer) taper (auxiliary taper angle (3.44°), see Tables B.1 and B.2).'
    ];
  }

  // Fallback: translate criteria items
  if (clause.acceptanceCriteriaZh && clause.acceptanceCriteriaZh.length > 0) {
    return clause.acceptanceCriteriaZh.map((crit: string) => translateHighlightText(crit, true));
  }

  return ['Must comply with acceptance limits specified in the applicable ISO standard clause.'];
};

export const formatUnit = (unit?: string, isEn?: boolean): string => {
  if (!unit) return '';
  if (!isEn) return unit;
  if (unit === '秒') return 's';
  if (unit === '小時') return 'h';
  if (unit === '分') return 'min';
  return unit;
};


/** Read-only view of the English mirror tables, for the content inventory. */
export const I18N_CONTENT_MAPS = {
  topics: TOPIC_I18N,
  clauses: CLAUSE_I18N,
  figures: FIGURE_I18N,
  terms: TERM_DICTIONARY_EN
} as const;
