"use strict";

const assert = require("node:assert/strict");
const {
  CC_LIST, HEAD_OPTIONS, AIR_OPTIONS, EXHAUST_OPTIONS, SEASON_OPTIONS,
  SYM_LOW_OPTIONS, SYM_MID_OPTIONS, SYM_HIGH_OPTIONS, SYM_OTHER_OPTIONS, PLUG_OPTIONS,
  calcBaseSetting, diagnoseSymptoms
} = require("../app.js");

// Streamlit版 app.py の計算式を手計算した代表ケース。
assert.deepEqual(
  calcBaseSetting("KEIHIN 純正 PB14 (エイプ50等)", CC_LIST[1], HEAD_OPTIONS[0], AIR_OPTIONS[1], EXHAUST_OPTIONS[1], SEASON_OPTIONS[1]),
  { mj: 72, sj: 38, clip: 3, screwTurn: 1.5 }
);

assert.deepEqual(
  calcBaseSetting("KEIHIN 純正 PB16 / PC18", CC_LIST[0], HEAD_OPTIONS[0], AIR_OPTIONS[1], EXHAUST_OPTIONS[1], SEASON_OPTIONS[1]),
  { mj: 69, sj: 32, clip: 3, screwTurn: 1.5 }
);

// PC20: 85 + ビッグバルブ5 + ファンネル5 + レーシング5 + 冬5 = 105。
// SJは35 + 1.5 = 36.5。Python round()の偶数丸めにより36になる。
assert.deepEqual(
  calcBaseSetting("KEIHIN PC20", CC_LIST[1], HEAD_OPTIONS[2], AIR_OPTIONS[2], EXHAUST_OPTIONS[2], SEASON_OPTIONS[2]),
  { mj: 105, sj: 36, clip: 3, screwTurn: 1.5 }
);

assert.deepEqual(
  calcBaseSetting("PWK34 (KOSO / DIPPER / 汎用)", CC_LIST[4], HEAD_OPTIONS[0], AIR_OPTIONS[1], EXHAUST_OPTIONS[1], SEASON_OPTIONS[1]),
  { mj: 115, sj: 40, clip: 3, screwTurn: 1.5 }
);

const pc20Diagnosis = diagnoseSymptoms(
  "KEIHIN PC20", 85, 35, 3, 1.5,
  SYM_LOW_OPTIONS[1], SYM_MID_OPTIONS[2], SYM_HIGH_OPTIONS[2], [], PLUG_OPTIONS[0]
);
assert.equal(pc20Diagnosis.mj, 90);
assert.equal(pc20Diagnosis.sj, 35);
assert.equal(pc20Diagnosis.clip, 4);
assert.equal(pc20Diagnosis.screw, 2);
assert.equal(pc20Diagnosis.advices.length, 3);

const pd22Diagnosis = diagnoseSymptoms(
  "KEIHIN PD22", 95, 38, 3, 0.75,
  SYM_LOW_OPTIONS[1], SYM_MID_OPTIONS[0], SYM_HIGH_OPTIONS[0], [SYM_OTHER_OPTIONS[0]], PLUG_OPTIONS[0]
);
assert.equal(pd22Diagnosis.mj, 95);
assert.equal(pd22Diagnosis.sj, 35);
assert.equal(pd22Diagnosis.clip, 3);
assert.equal(pd22Diagnosis.screw, 1.5);
assert.equal(pd22Diagnosis.advices.length, 3);

const plugDiagnosis = diagnoseSymptoms(
  "KEIHIN PC20", 85, 35, 3, 1.5,
  SYM_LOW_OPTIONS[0], SYM_MID_OPTIONS[0], SYM_HIGH_OPTIONS[0], [], PLUG_OPTIONS[1]
);
assert.equal(plugDiagnosis.mj, 90);
assert.equal(plugDiagnosis.warnings.length, 1);

console.log("All carb-web logic tests passed.");
