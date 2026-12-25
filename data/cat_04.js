// 色調（20件／トップレベル3件）
// 形式: ["eng_tag","日本語ラベル"] / ["@clothing","base","ラベル"] / ["@tree","ラベル",[子要素...]] / ["@number","girls","girl","ラベル","女性"]
window.NAI_CAT = window.NAI_CAT || {};
window.NAI_CAT[4] = [
  ["@tree", "色の有無・色調", [["monochrome", "モノクロ"], ["grayscale", "グレースケール"], ["sepia", "セピア"], ["duotone", "2色調"], ["tritone", "3色調"]]],
  ["@tree", "配色", [["pastel_colors", "パステルカラー"], ["vibrant_colors", "鮮やかな色"], ["muted_colors", "くすんだ色"], ["color_coordination", "色の統一感"], ["complementary_colors", "補色"], ["analogous_colors", "類似色"], ["triadic_colors", "トライアド配色（3色）"], ["warm_colors", "暖色"], ["cool_colors", "寒色"], ["primary_colors", "原色"], ["secondary_colors", "二次色"], ["rainbow", "虹色"], ["gradient", "グラデーション"]]],
  ["@tree", "コントラスト", [["high_contrast", "高コントラスト"], ["low_contrast", "低コントラスト"]]]
];
