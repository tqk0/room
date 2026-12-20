"use strict";

const BIKE_DATA = {
  "モンキー / ゴリラ (Z50J/AB27)": { engineType: "4st横型", defaultCcIndex: 1, note: "横型エンジンの王道。フレーム内にキャブが収まるためマニホールド角度とタンク干渉に注意。" },
  "スーパーカブ50 / リトルカブ": { engineType: "4st横型", defaultCcIndex: 0, note: "レッグシールドを残す場合、大型キャブやパワフィルは干渉しやすいためマニホールド選びが重要です。" },
  "スーパーカブ70 / 90 (HA02)": { engineType: "4st横型", defaultCcIndex: 1, note: "純正でビッグフィン・ロングクランク(90)。PC20やPB18〜PD22との相性が抜群です。" },
  "ダックス / シャリー (ST50/CF50)": { engineType: "4st横型", defaultCcIndex: 1, note: "プレスフレーム構造のため、キャブが横出しになる専用インマニを使うケースが多いです。" },
  "マグナ50 / JAZZ": { engineType: "4st横型", defaultCcIndex: 1, note: "12V横型エンジン。車格が大きくロングツーリング向きなので実用域（中間開度）のセッティングが鍵。" },
  "モトラ / CT50 / モンキーR": { engineType: "4st横型", defaultCcIndex: 1, note: "モンキーRは純正でヘッドが優秀。フレーム構造上、キャブのクリアランス確認が必須です。" },
  "エイプ50(AC16) / XR50モタード": { engineType: "4st縦型", defaultCcIndex: 0, note: "縦型エンジン。80ccボアアップ＋PC20やPD22が街乗り定番仕様です。" },
  "エイプ100 / XR100モタード": { engineType: "4st縦型", defaultCcIndex: 2, note: "縦型100ccベース。PD22、PE24、TM-MJN24、FCR28など幅広いキャブが選べます。" },
  "NSF100": { engineType: "4st縦型", defaultCcIndex: 2, note: "スポーツ走行・サーキット志向。高回転域の伸びとパーシャルからのツキを重視したセッティングが人気。" },
  "CB50 / ドリーム50": { engineType: "4st縦型", defaultCcIndex: 0, note: "高回転型の縦型エンジン（ドリーム50はDOHC）。薄め焼き付きに注意し、高回転のMJを丁寧に合わせます。" }
};

const CARB_DATA = {
  "KEIHIN 純正 PB14 (エイプ50等)": { maker: "ケイヒン", baseMj: 72, baseSj: 38, mjStep: 3, sjStep: 3, baseScrew: 1.5, screwType: "AS", note: "エイプ50(AC16)純正キャブ。50ccフルノーマルでMJ#60・SJ#35が基準です。ASはD型ドライバーが必要（全ネジ大MJ・APE用PJ使用／純正ニードルは3段調整）。" },
  "KEIHIN 純正 PB16 / PC18": { maker: "ケイヒン", baseMj: 75, baseSj: 35, mjStep: 3, sjStep: 3, baseScrew: 1.5, screwType: "PS", note: "ノーマル〜ライトボアアップ向け。エンジン側下のD型スクリュー（PS）は緩めると濃くなります。" },
  "KEIHIN PC20": { maker: "ケイヒン", baseMj: 85, baseSj: 35, mjStep: 5, sjStep: 3, baseScrew: 1.5, screwType: "AS", note: "4miniの定番。エアクリ側のマイナスネジがAS（締めると濃くなる）です。" },
  "KEIHIN PE20": { maker: "ケイヒン", baseMj: 90, baseSj: 42, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", note: "4mini定番の強制開閉キャブ。ケイヒン丸大MJ使用。※デイトナ製タイプ1/2のエアブリード付SJの場合は#55〜65付近と番手が大きく異なります。" },
  "KEIHIN PE21 (汎用/社外等)": { maker: "ケイヒン/社外", baseMj: 95, baseSj: 42, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", note: "21φクラスPE系キャブ。本体仕様（エアブリード有無）によりSJの基準が変わるため現車の番手も要確認。" },
  "KEIHIN PD22": { maker: "ケイヒン", baseMj: 95, baseSj: 38, mjStep: 5, sjStep: 3, baseScrew: 1.5, screwType: "PS", note: "エイプ100や90cc系に定番。下側のパイロットスクリュー(PS)は緩めると濃くなります（※一部年式でAS仕様あり）。" },
  "KEIHIN PE24": { maker: "ケイヒン", baseMj: 105, baseSj: 38, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", note: "ボアアップ車の超定番。ケイヒン丸大MJを使用。セッティングが出しやすく扱いやすいキャブです。" },
  "KEIHIN PE28": { maker: "ケイヒン", baseMj: 125, baseSj: 40, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", note: "100cc超のハイチューン〜250単気筒向け大口径丸型バルブ。中速のツキと高回転の伸びのバランスが良いです。" },
  "KEIHIN PWK28": { maker: "ケイヒン", baseMj: 120, baseSj: 38, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", note: "フラットバルブでレスポンス抜群。低開度（SJ〜ニードル）の合わせ込みがシビアになりやすいです。" },
  "PWK34 (KOSO / DIPPER / 汎用)": { maker: "ケイヒンタイプ", baseMj: 115, baseSj: 40, mjStep: 5, sjStep: 2, baseScrew: 1.5, screwType: "AS", baseFor250: true, note: "250cc単気筒等に人気のφ34ビッグキャブ（ケイヒン用MJ/SJ互換）。実走ではMJ#110〜115付近で合う例が多いです。パワージェット付きは高回転が濃くなりやすいため注意。" },
  "KEIHIN CR-mini22": { maker: "ケイヒン", baseMj: 95, baseSj: 45, mjStep: 5, sjStep: 3, baseScrew: 1.75, screwType: "AS", note: "4ストミニレース定番のCRキャブ。ジェット類はPEと共通です。ASの効きが良く微調整しやすいです。" },
  "KEIHIN FCR28": { maker: "ケイヒン", baseMj: 108, baseSj: 42, mjStep: 4, sjStep: 2, baseScrew: 1.25, screwType: "PS", note: "4mini〜250単気筒にも人気のレーシングキャブ（加速ポンプ付）。基本は下側のPS（緩めると濃く）でアイドリング〜極低開度を合わせます。" },
  "MIKUNI VM22 (汎用/中華キット等)": { maker: "ミクニ", baseMj: 95, baseSj: 15, mjStep: 5, sjStep: 2.5, baseScrew: 1.5, screwType: "AS", note: "手軽な中華キットやライトチューン定番。本体ロットによってAS仕様とPS仕様が混在するため、ネジ位置を要確認。" },
  "PZ22 (汎用/中華キャブ)": { maker: "汎用(ミクニタイプ)", baseMj: 95, baseSj: 15, mjStep: 5, sjStep: 2.5, baseScrew: 1.5, screwType: "AS", note: "手軽な汎用φ22キャブ。メーカー・ロットでジェット規格やネジ位置が異なるため、現車の番手とAS/PSの位置を必ず確認してください。" },
  "MIKUNI VM26 (キタコ仕様)": { maker: "ミクニ", baseMj: 150, baseSj: 15, mjStep: 5, sjStep: 2.5, baseScrew: 1.5, screwType: "AS", note: "キタコVM26（4J13ニードル等）基準。ミクニ丸大MJ・VM22/210型SJを使用。" },
  "MIKUNI VM26 (武川仕様)": { maker: "ミクニ", baseMj: 190, baseSj: 22.5, mjStep: 10, sjStep: 2.5, baseScrew: 1.25, screwType: "AS", note: "武川VM26（5E75ニードル等）基準。インナーパーツの違いでキタコ製よりMJ番号が大きくなります。" },
  "YOSHIMURA TM-MJN24": { maker: "ヨシムラ(ミクニ)", baseMj: 95, baseSj: 25, mjStep: 2.5, sjStep: 2.5, baseScrew: 0.75, screwType: "AS", note: "フラットバルブ×MJN。ミクニ六角大MJを使用。ASは全閉から3/4回転付近が基準とシビアめです。" },
  "YOSHIMURA YD-MJN24": { maker: "ヨシムラ", baseMj: 85, baseSj: 42, mjStep: 2.5, sjStep: 3, baseScrew: 1, screwType: "AS", note: "モンキー用ダウンドラフトMJN。MJNノズルは標準3段目が基準、MJはミクニ六角大、SJはケイヒン系に近い番手体系です。" },
  "YOSHIMURA YD-MJN28": { maker: "ヨシムラ", baseMj: 100, baseSj: 45, mjStep: 2.5, sjStep: 3, baseScrew: 1, screwType: "AS", note: "大排気量ヘッド（88〜124cc+ビッグバルブ）向けダウンドラフトMJN。急開よりもスムーズなスロットルワーク向き。" }
};

const CC_LIST = ["50cc (ノーマル)", "75〜88cc (定番ボアアップ)", "100〜110cc (ミドルチューン)", "115〜125cc (ハイチューン/中華125等)", "200〜250cc (単気筒・FTR等)"];
const HEAD_OPTIONS = ["純正ヘッド・純正カム", "社外スポーツカムのみ", "社外ビッグバルブヘッド + ハイカム"];
const AIR_OPTIONS = ["純正エアクリーナーBOX", "パワーフィルター", "ファンネル / 直キャブ"];
const EXHAUST_OPTIONS = ["純正マフラー", "社外マフラー（ストリート/静かめ）", "社外レーシング / 抜け重視・直管系"];
const SEASON_OPTIONS = ["夏（暑い・25℃以上）", "春・秋（標準・10〜25℃）", "冬（寒い・10℃以下）"];
const SYM_LOW_OPTIONS = ["特になし（良好）", "濃い（アイドリング不安定・生ガス臭い・カブる）", "薄い（発進で息継ぎ・回転の落ちが遅い）"];
const SYM_MID_OPTIONS = ["特になし（良好）", "濃い（ボコつく・吹け上がりが重い）", "薄い（ツキが悪い・パーシャルで息継ぎ）"];
const SYM_HIGH_OPTIONS = ["特になし（良好）", "濃い（ボコつく・重い・黒煙・頭打ち）", "薄い（息継ぎ・ガス欠感・高回転が伸びない）"];
const SYM_OTHER_OPTIONS = ["アクセルオフでアフターファイア（パンパン鳴る）", "急開すると一瞬息継ぎする（ツキが悪い）", "エンジンが温まると調子が悪くなる"];
const PLUG_OPTIONS = ["未確認 / きつね色（良好）", "真っ白・電極が溶け気味（かなり薄い）", "真っ黒で湿っている（かなり濃い）"];

function fmt(value) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 100) / 100);
}

// Pythonのround()と同じく、ちょうど中間の値を偶数側へ丸める。
function roundHalfEven(value) {
  const floor = Math.floor(value);
  const diff = value - floor;
  if (diff < 0.5) return floor;
  if (diff > 0.5) return floor + 1;
  return floor % 2 === 0 ? floor : floor + 1;
}

function calcBaseSetting(carbName, ccClass, headSpec, airFilter, exhaust, season) {
  const carb = CARB_DATA[carbName];
  let mj = carb.baseMj;
  let sj = carb.baseSj;
  const clip = 3;
  const screwTurn = carb.baseScrew;

  if (carb.baseFor250) {
    if (ccClass === CC_LIST[0]) { mj -= carb.mjStep * 4; sj -= carb.sjStep * 2; }
    else if (ccClass === CC_LIST[1]) { mj -= carb.mjStep * 3; sj -= carb.sjStep; }
    else if (ccClass === CC_LIST[2]) { mj -= carb.mjStep * 2; sj -= carb.sjStep * 0.5; }
    else if (ccClass === CC_LIST[3]) { mj -= carb.mjStep; }
  } else {
    if (ccClass === CC_LIST[0]) { mj -= carb.mjStep * 2; sj -= carb.sjStep; }
    else if (ccClass === CC_LIST[2]) { mj += carb.mjStep; sj += carb.sjStep * 0.5; }
    else if (ccClass === CC_LIST[3]) { mj += carb.mjStep * 2; sj += carb.sjStep; }
    else if (ccClass === CC_LIST[4]) { mj += carb.mjStep * 3; sj += carb.sjStep * 1.5; }
  }

  if (headSpec === "社外スポーツカムのみ") mj += carb.mjStep * 0.5;
  else if (headSpec === "社外ビッグバルブヘッド + ハイカム") { mj += carb.mjStep; sj += carb.sjStep * 0.5; }

  if (airFilter === "純正エアクリーナーBOX") mj -= carb.mjStep;
  else if (airFilter === "ファンネル / 直キャブ") mj += carb.mjStep;

  if (exhaust === "純正マフラー") mj -= carb.mjStep;
  else if (exhaust === "社外レーシング / 抜け重視・直管系") mj += carb.mjStep;

  if (season === "夏（暑い・25℃以上）") mj -= carb.mjStep;
  else if (season === "冬（寒い・10℃以下）") mj += carb.mjStep;

  mj = Math.min(300, Math.max(50, roundHalfEven(mj * 2) / 2));
  sj = carb.sjStep === 2.5 ? roundHalfEven(sj * 2) / 2 : roundHalfEven(sj);
  sj = Math.min(80, Math.max(10, sj));
  return { mj, sj, clip, screwTurn };
}

function diagnoseSymptoms(carbName, curMj, curSj, curClip, curScrew, symLow, symMid, symHigh, symOther, plugColor) {
  const carb = CARB_DATA[carbName];
  const screwType = carb.screwType;
  let newMj = curMj;
  let newSj = curSj;
  let newClip = curClip;
  let newScrew = curScrew;
  const advices = [];
  const warnings = [];

  if (symHigh === SYM_HIGH_OPTIONS[1]) {
    newMj -= carb.mjStep;
    advices.push(`全開域が濃い症状：MJを1ランク下げます（#${fmt(curMj)} → #${fmt(newMj)}）。`);
  } else if (symHigh === SYM_HIGH_OPTIONS[2]) {
    newMj += carb.mjStep;
    advices.push(`全開域が薄い症状：焼き付き防止のためMJを上げます（#${fmt(curMj)} → #${fmt(newMj)}）。`);
  }

  if (symMid === SYM_MID_OPTIONS[1]) {
    if (curClip > 1) {
      newClip -= 1;
      advices.push(`中間域が濃い症状：クリップを1段「上げ」てニードルを下げます（${curClip}段目 → ${newClip}段目）。`);
    } else {
      advices.push("中間域が濃いですが、クリップが既に最上段（1段目）です。MJを下げるか、より太いニードルを検討してください。");
    }
  } else if (symMid === SYM_MID_OPTIONS[2]) {
    if (curClip < 5) {
      newClip += 1;
      advices.push(`中間域が薄い症状：クリップを1段「下げ」てニードルを上げます（${curClip}段目 → ${newClip}段目）。`);
    } else {
      advices.push("中間域が薄いですが、クリップが既に最下段（5段目）です。MJを上げるか、より細いニードルを検討してください。");
    }
  }

  if (screwType === "AS") {
    if (symLow === SYM_LOW_OPTIONS[1]) {
      newScrew += 0.5;
      advices.push(`低開度が濃い症状（AS仕様）：エアスクリューを半回転「開け（緩め）」ます（${curScrew}回転 → ${newScrew}回転戻し）。`);
      if (newScrew > 2.5) {
        newSj -= carb.sjStep;
        newScrew = carb.baseScrew;
        advices.push(`ASが2.5回転以上開くため、SJを1ランク下げてASを基準(${newScrew}回転)に戻すのがベストです（SJ #${fmt(curSj)} → #${fmt(newSj)}）。`);
      }
    } else if (symLow === SYM_LOW_OPTIONS[2]) {
      newScrew -= 0.5;
      advices.push(`低開度が薄い症状（AS仕様）：エアスクリューを半回転「締め」ます（${curScrew}回転 → ${Math.max(0.25, newScrew)}回転戻し）。`);
      if (newScrew < 0.5) {
        newSj += carb.sjStep;
        newScrew = carb.baseScrew;
        advices.push(`ASが0.5回転未満まで締まるため、SJを1ランク上げてASを基準(${newScrew}回転)に戻すのがベストです（SJ #${fmt(curSj)} → #${fmt(newSj)}）。`);
      }
    }
  } else {
    if (symLow === SYM_LOW_OPTIONS[1]) {
      newScrew -= 0.5;
      advices.push(`低開度が濃い症状（PS仕様）：パイロットスクリューを半回転「締め」て混合気を減らします（${curScrew}回転 → ${Math.max(0.25, newScrew)}回転戻し）。`);
      if (newScrew < 0.75) {
        newSj -= carb.sjStep;
        newScrew = carb.baseScrew;
        advices.push(`PSが0.75回転未満まで締まるため、SJを1ランク下げてPSを基準(${newScrew}回転)に戻すのがベストです（SJ #${fmt(curSj)} → #${fmt(newSj)}）。`);
      }
    } else if (symLow === SYM_LOW_OPTIONS[2]) {
      newScrew += 0.5;
      advices.push(`低開度が薄い症状（PS仕様）：パイロットスクリューを半回転「開け（緩め）」て混合気を増やします（${curScrew}回転 → ${newScrew}回転戻し）。`);
      if (newScrew > 2.5) {
        newSj += carb.sjStep;
        newScrew = carb.baseScrew;
        advices.push(`PSが2.5回転以上開くため、SJを1ランク上げてPSを基準(${newScrew}回転)に戻すのがベストです（SJ #${fmt(curSj)} → #${fmt(newSj)}）。`);
      }
    }
  }

  if (symOther.includes(SYM_OTHER_OPTIONS[0])) {
    if (symLow === SYM_LOW_OPTIONS[0]) {
      newSj += carb.sjStep;
      advices.push(`アフターファイア対策：エンブレ時のスロー燃料不足が疑われるためSJを上げます（#${fmt(curSj)} → #${fmt(newSj)}）。※マフラー排気漏れでも鳴るのでフランジ要確認！`);
    } else {
      advices.push("アフターファイア：低開度の燃料不足、またはマフラー接続部の排気漏れの可能性があります。");
    }
  }

  if (symOther.includes(SYM_OTHER_OPTIONS[1])) {
    if (carbName.includes("FCR")) {
      advices.push("急開時の息継ぎ（FCR）：加速ポンプの噴射量・タイミング（ダイヤフラムやロッド調整）を見直すと劇的に改善することがあります。");
    } else {
      advices.push("急開時の息継ぎ：大口径キャブは急開すると流速が落ちて薄くなりがちです。少しクリップを下げるか、スロー系を濃くすると改善します。");
    }
  }

  if (symOther.includes(SYM_OTHER_OPTIONS[2])) {
    warnings.push("温間時のみの不調は、濃すぎ（カブり）か、「タペットクリアランス不良」「イグニッションコイル熱ダレ」の可能性もあります。");
  }

  if (plugColor === PLUG_OPTIONS[1]) {
    if (symHigh === SYM_HIGH_OPTIONS[0]) {
      newMj += carb.mjStep;
      advices.push(`プラグが真っ白なため補正：体感の症状がなくても焼け色が薄いため、安全のためMJを上げます（#${fmt(curMj)} → #${fmt(newMj)}）。`);
    }
    warnings.push("プラグが真っ白です！ 全開走行を続けると焼き付き・ピストン溶損の危険があります。まずMJを上げて様子を見てください。");
  } else if (plugColor === PLUG_OPTIONS[2]) {
    warnings.push("プラグが黒く湿っています。セッティング前に新品プラグへ交換するか清掃してから再テストしてください。");
  }

  if (advices.length === 0) {
    advices.push(`大きな不調はありません。${screwType}を1/4回転ずつ回して最もアイドリングが高く安定する位置を探してみてください。`);
  }

  return {
    mj: Math.min(300, Math.max(50, newMj)),
    sj: Math.min(80, Math.max(10, newSj)),
    clip: newClip,
    screw: Math.max(0.25, newScrew),
    advices,
    warnings
  };
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const history = [];
  let lastResult = null;

  function fillSelect(id, options, selectedIndex = 0) {
    const select = $(id);
    select.replaceChildren(...options.map((option) => {
      const element = document.createElement("option");
      element.value = option;
      element.textContent = option;
      return element;
    }));
    select.selectedIndex = selectedIndex;
    return select;
  }

  function fillRadioGroup(id, name, options, selectedIndex) {
    const container = $(id);
    container.replaceChildren(...options.map((option, index) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = option;
      input.checked = index === selectedIndex;
      label.append(input, document.createTextNode(option));
      return label;
    }));
  }

  function fillCheckboxGroup(id, options) {
    const container = $(id);
    container.replaceChildren(...options.map((option) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "sym-other";
      input.value = option;
      label.append(input, document.createTextNode(option));
      return label;
    }));
  }

  function selectedSeason() {
    return document.querySelector('input[name="season"]:checked').value;
  }

  function metric(label, value, delta = "") {
    const box = document.createElement("div");
    box.className = "metric";
    const small = document.createElement("small");
    small.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = value;
    box.append(small, strong);
    if (delta) {
      const em = document.createElement("em");
      em.textContent = delta;
      box.append(em);
    }
    return box;
  }

  function currentSpec() {
    return {
      bike: $("bike").value,
      cc: $("cc").value,
      head: $("head").value,
      carb: $("carb").value,
      air: $("air").value,
      exhaust: $("exhaust").value,
      season: selectedSeason()
    };
  }

  function refreshBase(resetCurrent = true) {
    const spec = currentSpec();
    const bike = BIKE_DATA[spec.bike];
    const carb = CARB_DATA[spec.carb];
    const base = calcBaseSetting(spec.carb, spec.cc, spec.head, spec.air, spec.exhaust, spec.season);

    const note = $("machine-note");
    note.replaceChildren();
    const bikeNote = document.createElement("p");
    bikeNote.textContent = `${bike.engineType}：${bike.note}`;
    const carbNote = document.createElement("p");
    carbNote.textContent = `${spec.carb}：${carb.note}`;
    note.append(bikeNote, carbNote);

    $("base-result").replaceChildren(
      metric("基準 MJ", `#${fmt(base.mj)}`),
      metric("基準 SJ", `#${fmt(base.sj)}`),
      metric("クリップ（上から）", `${base.clip}段目`),
      metric(`${carb.screwType} 戻し`, `${base.screwTurn} 回転`)
    );
    $("screw-label").textContent = `${carb.screwType} `;

    if (resetCurrent) {
      $("current-mj").value = base.mj;
      $("current-sj").value = base.sj;
      $("current-screw").value = base.screwTurn;
    }
    return base;
  }

  function signed(value, suffix = "") {
    return `${value > 0 ? "+" : ""}${fmt(value)}${suffix}`;
  }

  function renderHistory() {
    const section = $("history-section");
    section.hidden = history.length === 0;
    if (!history.length) return;
    const table = $("history-table");
    const headers = Object.keys(history[0]);
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    headers.forEach((header) => {
      const th = document.createElement("th");
      th.textContent = header;
      headRow.append(th);
    });
    thead.append(headRow);
    const tbody = document.createElement("tbody");
    history.forEach((row) => {
      const tr = document.createElement("tr");
      headers.forEach((header) => {
        const td = document.createElement("td");
        td.textContent = row[header];
        tr.append(td);
      });
      tbody.append(tr);
    });
    table.replaceChildren(thead, tbody);
  }

  fillSelect("bike", Object.keys(BIKE_DATA));
  fillSelect("cc", CC_LIST, BIKE_DATA[$("bike").value].defaultCcIndex);
  fillSelect("head", HEAD_OPTIONS);
  fillSelect("carb", Object.keys(CARB_DATA));
  fillSelect("air", AIR_OPTIONS, 1);
  fillSelect("exhaust", EXHAUST_OPTIONS, 1);
  fillRadioGroup("season", "season", SEASON_OPTIONS, 1);
  fillSelect("current-clip", [1, 2, 3, 4, 5], 2);
  fillSelect("sym-low", SYM_LOW_OPTIONS);
  fillSelect("sym-mid", SYM_MID_OPTIONS);
  fillSelect("sym-high", SYM_HIGH_OPTIONS);
  fillCheckboxGroup("sym-other", SYM_OTHER_OPTIONS);
  fillSelect("plug", PLUG_OPTIONS);
  refreshBase(true);

  $("bike").addEventListener("change", () => {
    $("cc").selectedIndex = BIKE_DATA[$("bike").value].defaultCcIndex;
    refreshBase(true);
  });
  ["cc", "head", "carb", "air", "exhaust"].forEach((id) => {
    $(id).addEventListener("change", () => refreshBase(true));
  });
  document.querySelectorAll('input[name="season"]').forEach((input) => {
    input.addEventListener("change", () => refreshBase(true));
  });

  $("diagnosis-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const spec = currentSpec();
    const carb = CARB_DATA[spec.carb];
    const current = {
      mj: Number($("current-mj").value),
      sj: Number($("current-sj").value),
      clip: Number($("current-clip").value),
      screw: Number($("current-screw").value)
    };
    const other = [...document.querySelectorAll('input[name="sym-other"]:checked')].map((input) => input.value);
    const result = diagnoseSymptoms(
      spec.carb, current.mj, current.sj, current.clip, current.screw,
      $("sym-low").value, $("sym-mid").value, $("sym-high").value, other, $("plug").value
    );
    lastResult = { spec, current, result, screwLabel: carb.screwType, plug: $("plug").value };

    $("result-metrics").replaceChildren(
      metric("推奨 MJ", `#${fmt(result.mj)}`, result.mj !== current.mj ? signed(result.mj - current.mj) : ""),
      metric("推奨 SJ", `#${fmt(result.sj)}`, result.sj !== current.sj ? signed(result.sj - current.sj) : ""),
      metric("クリップ（上から）", `${result.clip}段目`, result.clip !== current.clip ? signed(result.clip - current.clip, "段") : ""),
      metric(`${carb.screwType} 戻し`, `${result.screw} 回転`, result.screw !== current.screw ? signed(Math.round((result.screw - current.screw) * 100) / 100) : "")
    );

    const adviceList = $("advice-list");
    adviceList.replaceChildren(...result.advices.map((advice) => {
      const li = document.createElement("li");
      li.textContent = advice;
      return li;
    }));
    const warningList = $("warning-list");
    warningList.replaceChildren(...result.warnings.map((warning) => {
      const p = document.createElement("p");
      p.className = "warning";
      p.textContent = warning;
      return p;
    }));
    $("save-message").textContent = "";
    $("result").hidden = false;
    $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("save-history").addEventListener("click", () => {
    if (!lastResult) return;
    const { spec, current, result, screwLabel, plug } = lastResult;
    const now = new Date();
    const pad = (value) => String(value).padStart(2, "0");
    history.push({
      "日時": `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`,
      "車種": spec.bike,
      "キャブ": spec.carb,
      "現状": `MJ#${fmt(current.mj)} / SJ#${fmt(current.sj)} / ${current.clip}段 / ${screwLabel}${current.screw}`,
      "推奨": `MJ#${fmt(result.mj)} / SJ#${fmt(result.sj)} / ${result.clip}段 / ${screwLabel}${result.screw}`,
      "プラグ": plug,
      "メモ": $("memo").value
    });
    renderHistory();
    $("save-message").textContent = "履歴に記録しました。下のセッティング履歴から確認・CSV保存できます。";
  });

  $("download-csv").addEventListener("click", () => {
    if (!history.length) return;
    const headers = Object.keys(history[0]);
    const escapeCsv = (value) => `"${String(value).replaceAll('"', '""')}"`;
    const csv = [headers, ...history.map((row) => headers.map((header) => row[header]))]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\r\n");
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const now = new Date();
    const pad = (value) => String(value).padStart(2, "0");
    link.href = url;
    link.download = `carb_setting_log_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    BIKE_DATA, CARB_DATA, CC_LIST, HEAD_OPTIONS, AIR_OPTIONS, EXHAUST_OPTIONS, SEASON_OPTIONS,
    SYM_LOW_OPTIONS, SYM_MID_OPTIONS, SYM_HIGH_OPTIONS, SYM_OTHER_OPTIONS, PLUG_OPTIONS,
    calcBaseSetting, diagnoseSymptoms
  };
}
