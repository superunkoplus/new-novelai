// 焦点（15件／トップレベル2件）
// 形式: ["eng_tag","日本語ラベル"] / ["@clothing","base","ラベル"] / ["@tree","ラベル",[子要素...]] / ["@number","girls","girl","ラベル","女性"]
window.NAI_CAT = window.NAI_CAT || {};
window.NAI_CAT[2] = [
  ["@tree", "焦点の場所", [["focus_on_face", "顔に焦点"], ["focus_on_eyes", "目に焦点"], ["focus_on_hair", "髪に焦点"], ["focus_on_breasts", "胸に焦点"], ["focus_on_ass", "お尻に焦点"], ["focus_on_crotch", "股間に焦点"], ["focus_on_legs", "脚に焦点"], ["focus_on_feet", "足先に焦点"], ["focus_on_hands", "手に焦点"], ["focus_on_weapon", "武器に焦点"], ["focus_on_background", "背景に焦点"]]],
  ["@tree", "ピント・ボケ", [["shallow_focus", "浅いピント"], ["deep_focus", "全体にピント"], ["bokeh", "玉ボケ"], ["depth_of_field", "被写界深度（背景ボケ）"]]]
];
