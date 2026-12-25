// 照明（20件／トップレベル4件）
// 形式: ["eng_tag","日本語ラベル"] / ["@clothing","base","ラベル"] / ["@tree","ラベル",[子要素...]] / ["@number","girls","girl","ラベル","女性"]
window.NAI_CAT = window.NAI_CAT || {};
window.NAI_CAT[5] = [
  ["@tree", "光の方向", [["front_lighting", "正面からの光"], ["side_lighting", "横からの光"], ["backlighting", "逆光"], ["rim_lighting", "輪郭を光らせる照明"], ["underlighting", "下からの光"]]],
  ["@tree", "光の質", [["soft_lighting", "柔らかい光"], ["hard_lighting", "硬い光（くっきりした影）"], ["dramatic_lighting", "ドラマチックな照明"], ["natural_lighting", "自然光"], ["artificial_lighting", "人工光"], ["chiaroscuro", "明暗法（強い陰影）"]]],
  ["@tree", "光源", [["sunlight", "日光"], ["moonlight", "月明かり"], ["candlelight", "ろうそくの光"], ["neon_lighting", "ネオンの光"]]],
  ["@tree", "光の効果", [["volumetric_lighting", "立体的な光の筋"], ["light_rays", "光線"], ["lens_flare", "レンズフレア"], ["glow", "発光"], ["bloom", "光のにじみ"]]]
];
