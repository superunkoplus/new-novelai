const COLORS = [
  { label: "アクア", value: "aqua" },
  { label: "黒", value: "black" },
  { label: "青", value: "blue" },
  { label: "茶", value: "brown" },
  { label: "緑", value: "green" },
  { label: "灰", value: "grey" },
  { label: "橙", value: "orange" },
  { label: "ピンク", value: "pink" },
  { label: "紫", value: "purple" },
  { label: "赤", value: "red" },
  { label: "白", value: "white" },
  { label: "黄", value: "yellow" },
  { label: "金", value: "gold" },
  { label: "銀", value: "silver" },
];

const CATEGORIES = [
  {
    "name": "構図・アングル",
    "tags": [
      {
        "label": "view 上から",
        "text": "view_from_above"
      },
      {
        "label": "view 下から",
        "text": "view_from_below"
      },
      {
        "label": "dutch angle",
        "text": "dutch_angle"
      },
      {
        "label": "upside-down",
        "text": "upside-down"
      },
      {
        "label": "foreshortening",
        "text": "foreshortening"
      },
      {
        "label": "perspective",
        "text": "perspective"
      },
      {
        "label": "vanishing point",
        "text": "vanishing_point"
      },
      {
        "label": "fisheye",
        "text": "fisheye"
      },
      {
        "label": "extreme perspective",
        "text": "extreme_perspective"
      },
      {
        "label": "multiple views",
        "text": "multiple_views"
      },
      {
        "label": "side view",
        "text": "side_view"
      },
      {
        "label": "front view",
        "text": "front_view"
      },
      {
        "label": "back view",
        "text": "back_view"
      },
      {
        "label": "three-quarter view",
        "text": "three-quarter_view"
      },
      {
        "label": "クローズアップ",
        "text": "close-up"
      },
      {
        "label": "extreme クローズアップ",
        "text": "extreme_close-up"
      },
      {
        "label": "medium shot",
        "text": "medium_shot"
      },
      {
        "label": "long shot",
        "text": "long_shot"
      },
      {
        "label": "全身",
        "text": "full_body"
      },
      {
        "label": "上半身",
        "text": "upper_body"
      },
      {
        "label": "lower 体",
        "text": "lower_body"
      },
      {
        "label": "カウボーイショット",
        "text": "cowboy_shot"
      },
      {
        "label": "後ろから",
        "text": "from_behind"
      },
      {
        "label": "横から",
        "text": "from_side"
      },
      {
        "label": "上から",
        "text": "from_above"
      },
      {
        "label": "下から",
        "text": "from_below"
      },
      {
        "label": "見てる",
        "text": "looking_at_viewer"
      },
      {
        "label": "looking away",
        "text": "looking_away"
      },
      {
        "label": "looking back",
        "text": "looking_back"
      },
      {
        "label": "looking up",
        "text": "looking_up"
      },
      {
        "label": "looking down",
        "text": "looking_down"
      },
      {
        "label": "looking to the side",
        "text": "looking_to_the_side"
      }
    ]
  },
  {
    "name": "検閲",
    "tags": [
      {
        "label": "bar censor",
        "text": "bar_censor"
      },
      {
        "label": "mosaic censor",
        "text": "mosaic_censor"
      },
      {
        "label": "pixel censor",
        "text": "pixel_censor"
      },
      {
        "label": "scribble censor",
        "text": "scribble_censor"
      },
      {
        "label": "heart censor",
        "text": "heart_censor"
      },
      {
        "label": "flower censor",
        "text": "flower_censor"
      },
      {
        "label": "star censor",
        "text": "star_censor"
      },
      {
        "label": "light censor",
        "text": "light_censor"
      },
      {
        "label": "steam censor",
        "text": "steam_censor"
      },
      {
        "label": "fog censor",
        "text": "fog_censor"
      },
      {
        "label": "object censor",
        "text": "object_censor"
      },
      {
        "label": "髪 censor",
        "text": "hair_censor"
      },
      {
        "label": "clothing censor",
        "text": "clothing_censor"
      },
      {
        "label": "hand censor",
        "text": "hand_censor"
      },
      {
        "label": "arm censor",
        "text": "arm_censor"
      },
      {
        "label": "leg censor",
        "text": "leg_censor"
      },
      {
        "label": "tail censor",
        "text": "tail_censor"
      },
      {
        "label": "speech bubble censor",
        "text": "speech_bubble_censor"
      },
      {
        "label": "text censor",
        "text": "text_censor"
      },
      {
        "label": "sticker censor",
        "text": "sticker_censor"
      },
      {
        "label": "黒 censor",
        "text": "black_censor"
      },
      {
        "label": "白 censor",
        "text": "white_censor"
      },
      {
        "label": "transparent censor",
        "text": "transparent_censor"
      }
    ]
  },
  {
    "name": "人数・性別",
    "tags": [
      {
        "label": "一人の女の子",
        "text": "1girl"
      },
      {
        "label": "二人の女の子",
        "text": "2girls"
      },
      {
        "label": "三人の女の子",
        "text": "3girls"
      },
      {
        "label": "4girls",
        "text": "4girls"
      },
      {
        "label": "5girls",
        "text": "5girls"
      },
      {
        "label": "6+girls",
        "text": "6+girls"
      },
      {
        "label": "一人の男の子",
        "text": "1boy"
      },
      {
        "label": "二人の男の子",
        "text": "2boys"
      },
      {
        "label": "3boys",
        "text": "3boys"
      },
      {
        "label": "4boys",
        "text": "4boys"
      },
      {
        "label": "5boys",
        "text": "5boys"
      },
      {
        "label": "6+boys",
        "text": "6+boys"
      },
      {
        "label": "複数の女の子",
        "text": "multiple_girls"
      },
      {
        "label": "multiple boys",
        "text": "multiple_boys"
      },
      {
        "label": "ソロ",
        "text": "solo"
      },
      {
        "label": "duo",
        "text": "duo"
      },
      {
        "label": "trio",
        "text": "trio"
      },
      {
        "label": "group",
        "text": "group"
      },
      {
        "label": "crowd",
        "text": "crowd"
      }
    ]
  },
  {
    "name": "色調",
    "tags": [
      {
        "label": "monochrome",
        "text": "monochrome"
      },
      {
        "label": "grayscale",
        "text": "grayscale"
      },
      {
        "label": "sepia",
        "text": "sepia"
      },
      {
        "label": "pastel colors",
        "text": "pastel_colors"
      },
      {
        "label": "viブラnt colors",
        "text": "vibrant_colors"
      },
      {
        "label": "muted colors",
        "text": "muted_colors"
      },
      {
        "label": "high contrast",
        "text": "high_contrast"
      },
      {
        "label": "low contrast",
        "text": "low_contrast"
      },
      {
        "label": "color coordination",
        "text": "color_coordination"
      },
      {
        "label": "complementary colors",
        "text": "complementary_colors"
      },
      {
        "label": "analogous colors",
        "text": "analogous_colors"
      },
      {
        "label": "triadic colors",
        "text": "triadic_colors"
      },
      {
        "label": "warm colors",
        "text": "warm_colors"
      },
      {
        "label": "cool colors",
        "text": "cool_colors"
      },
      {
        "label": "primary colors",
        "text": "primary_colors"
      },
      {
        "label": "secondary colors",
        "text": "secondary_colors"
      },
      {
        "label": "rainbow",
        "text": "rainbow"
      },
      {
        "label": "gradient",
        "text": "gradient"
      },
      {
        "label": "duotone",
        "text": "duotone"
      },
      {
        "label": "tritone",
        "text": "tritone"
      }
    ]
  },
  {
    "name": "焦点",
    "tags": [
      {
        "label": "focus on 顔",
        "text": "focus_on_face"
      },
      {
        "label": "focus on 目",
        "text": "focus_on_eyes"
      },
      {
        "label": "focus on 髪",
        "text": "focus_on_hair"
      },
      {
        "label": "focus on 胸",
        "text": "focus_on_breasts"
      },
      {
        "label": "focus on お尻",
        "text": "focus_on_ass"
      },
      {
        "label": "focus on crotch",
        "text": "focus_on_crotch"
      },
      {
        "label": "focus on 足",
        "text": "focus_on_legs"
      },
      {
        "label": "focus on 足",
        "text": "focus_on_feet"
      },
      {
        "label": "focus on 手",
        "text": "focus_on_hands"
      },
      {
        "label": "focus on weapon",
        "text": "focus_on_weapon"
      },
      {
        "label": "focus on background",
        "text": "focus_on_background"
      },
      {
        "label": "shallow focus",
        "text": "shallow_focus"
      },
      {
        "label": "deep focus",
        "text": "deep_focus"
      },
      {
        "label": "bokeh",
        "text": "bokeh"
      },
      {
        "label": "depth of field",
        "text": "depth_of_field"
      }
    ]
  },
  {
    "name": "照明",
    "tags": [
      {
        "label": "backlighting",
        "text": "backlighting"
      },
      {
        "label": "rim lighting",
        "text": "rim_lighting"
      },
      {
        "label": "side lighting",
        "text": "side_lighting"
      },
      {
        "label": "front lighting",
        "text": "front_lighting"
      },
      {
        "label": "underlighting",
        "text": "underlighting"
      },
      {
        "label": "dramatic lighting",
        "text": "dramatic_lighting"
      },
      {
        "label": "soft lighting",
        "text": "soft_lighting"
      },
      {
        "label": "hard lighting",
        "text": "hard_lighting"
      },
      {
        "label": "natural lighting",
        "text": "natural_lighting"
      },
      {
        "label": "artificial lighting",
        "text": "artificial_lighting"
      },
      {
        "label": "candlelight",
        "text": "candlelight"
      },
      {
        "label": "moonlight",
        "text": "moonlight"
      },
      {
        "label": "sunlight",
        "text": "sunlight"
      },
      {
        "label": "neon lighting",
        "text": "neon_lighting"
      },
      {
        "label": "volumetric lighting",
        "text": "volumetric_lighting"
      },
      {
        "label": "light rays",
        "text": "light_rays"
      },
      {
        "label": "lens flare",
        "text": "lens_flare"
      },
      {
        "label": "glow",
        "text": "glow"
      },
      {
        "label": "bloom",
        "text": "bloom"
      },
      {
        "label": "chiaroscuro",
        "text": "chiaroscuro"
      }
    ]
  },
  {
    "name": "画風",
    "tags": [
      {
        "label": "anime style",
        "text": "anime_style"
      },
      {
        "label": "manga style",
        "text": "manga_style"
      },
      {
        "label": "western style",
        "text": "western_style"
      },
      {
        "label": "semi-realistic",
        "text": "semi-realistic"
      },
      {
        "label": "realistic",
        "text": "realistic"
      },
      {
        "label": "chibi",
        "text": "chibi"
      },
      {
        "label": "super deformed",
        "text": "super_deformed"
      },
      {
        "label": "sketch",
        "text": "sketch"
      },
      {
        "label": "lineart",
        "text": "lineart"
      },
      {
        "label": "flat color",
        "text": "flat_color"
      },
      {
        "label": "cel shading",
        "text": "cel_shading"
      },
      {
        "label": "soft shading",
        "text": "soft_shading"
      },
      {
        "label": "painterly",
        "text": "painterly"
      },
      {
        "label": "watercolor",
        "text": "watercolor"
      },
      {
        "label": "oil painting",
        "text": "oil_painting"
      },
      {
        "label": "digital art",
        "text": "digital_art"
      },
      {
        "label": "traditional media",
        "text": "traditional_media"
      },
      {
        "label": "3d",
        "text": "3d"
      },
      {
        "label": "2d",
        "text": "2d"
      }
    ]
  },
  {
    "name": "文字・テキスト",
    "tags": [
      {
        "label": "speech bubble",
        "text": "speech_bubble"
      },
      {
        "label": "thought bubble",
        "text": "thought_bubble"
      },
      {
        "label": "text",
        "text": "text"
      },
      {
        "label": "english text",
        "text": "english_text"
      },
      {
        "label": "japanese text",
        "text": "japanese_text"
      },
      {
        "label": "chinese text",
        "text": "chinese_text"
      },
      {
        "label": "korean text",
        "text": "korean_text"
      },
      {
        "label": "translated",
        "text": "translated"
      },
      {
        "label": "untranslated",
        "text": "untranslated"
      },
      {
        "label": "signature",
        "text": "signature"
      },
      {
        "label": "watermark",
        "text": "watermark"
      },
      {
        "label": "copyright name",
        "text": "copyright_name"
      },
      {
        "label": "artist name",
        "text": "artist_name"
      },
      {
        "label": "character name",
        "text": "character_name"
      },
      {
        "label": "title",
        "text": "title"
      },
      {
        "label": "subtitle",
        "text": "subtitle"
      },
      {
        "label": "caption",
        "text": "caption"
      }
    ]
  },
  {
    "name": "体の部位",
    "tags": [
      {
        "label": "head",
        "text": "head"
      },
      {
        "label": "顔",
        "text": "face"
      },
      {
        "label": "neck",
        "text": "neck"
      },
      {
        "label": "shoulders",
        "text": "shoulders"
      },
      {
        "label": "chest",
        "text": "chest"
      },
      {
        "label": "胸",
        "text": "breasts"
      },
      {
        "label": "torso",
        "text": "torso"
      },
      {
        "label": "stomach",
        "text": "stomach"
      },
      {
        "label": "waist",
        "text": "waist"
      },
      {
        "label": "hips",
        "text": "hips"
      },
      {
        "label": "お尻",
        "text": "ass"
      },
      {
        "label": "crotch",
        "text": "crotch"
      },
      {
        "label": "thighs",
        "text": "thighs"
      },
      {
        "label": "knees",
        "text": "knees"
      },
      {
        "label": "calves",
        "text": "calves"
      },
      {
        "label": "ankles",
        "text": "ankles"
      },
      {
        "label": "足",
        "text": "feet"
      },
      {
        "label": "腕",
        "text": "arms"
      },
      {
        "label": "elbows",
        "text": "elbows"
      },
      {
        "label": "fore腕",
        "text": "forearms"
      },
      {
        "label": "wrists",
        "text": "wrists"
      },
      {
        "label": "手",
        "text": "hands"
      },
      {
        "label": "fingers",
        "text": "fingers"
      },
      {
        "label": "back",
        "text": "back"
      },
      {
        "label": "spine",
        "text": "spine"
      }
    ]
  },
  {
    "name": "お尻",
    "tags": [
      {
        "label": "お尻",
        "text": "ass"
      },
      {
        "label": "お尻 focus",
        "text": "ass_focus"
      },
      {
        "label": "お尻 visible through thighs",
        "text": "ass_visible_through_thighs"
      },
      {
        "label": "お尻 support",
        "text": "ass_support"
      },
      {
        "label": "お尻 grab",
        "text": "ass_grab"
      },
      {
        "label": "お尻 smother",
        "text": "ass_smother"
      },
      {
        "label": "spread お尻",
        "text": "spread_ass"
      },
      {
        "label": "お尻 cutout",
        "text": "ass_cutout"
      },
      {
        "label": "heart-shaped お尻",
        "text": "heart-shaped_ass"
      },
      {
        "label": "plump お尻",
        "text": "plump_ass"
      },
      {
        "label": "flat お尻",
        "text": "flat_ass"
      }
    ]
  },
  {
    "name": "胸",
    "tags": [
      {
        "label": "胸",
        "text": "breasts"
      },
      {
        "label": "small 胸",
        "text": "small_breasts"
      },
      {
        "label": "medium 胸",
        "text": "medium_breasts"
      },
      {
        "label": "large 胸",
        "text": "large_breasts"
      },
      {
        "label": "huge 胸",
        "text": "huge_breasts"
      },
      {
        "label": "gigantic 胸",
        "text": "gigantic_breasts"
      },
      {
        "label": "flat chest",
        "text": "flat_chest"
      },
      {
        "label": "cleavage",
        "text": "cleavage"
      },
      {
        "label": "sideboob",
        "text": "sideboob"
      },
      {
        "label": "underboob",
        "text": "underboob"
      },
      {
        "label": "backboob",
        "text": "backboob"
      },
      {
        "label": "nipple",
        "text": "nipple"
      },
      {
        "label": "areola",
        "text": "areola"
      },
      {
        "label": "breast hold",
        "text": "breast_hold"
      },
      {
        "label": "breast press",
        "text": "breast_press"
      },
      {
        "label": "breast grab",
        "text": "breast_grab"
      },
      {
        "label": "breast sucking",
        "text": "breast_sucking"
      },
      {
        "label": "paizuri",
        "text": "paizuri"
      },
      {
        "label": "breast expansion",
        "text": "breast_expansion"
      },
      {
        "label": "lactation",
        "text": "lactation"
      }
    ]
  },
  {
    "name": "耳",
    "tags": [
      {
        "label": "ears",
        "text": "ears"
      },
      {
        "label": "animal ears",
        "text": "animal_ears"
      },
      {
        "label": "cat ears",
        "text": "cat_ears"
      },
      {
        "label": "fox ears",
        "text": "fox_ears"
      },
      {
        "label": "rabbit ears",
        "text": "rabbit_ears"
      },
      {
        "label": "dog ears",
        "text": "dog_ears"
      },
      {
        "label": "wolf ears",
        "text": "wolf_ears"
      },
      {
        "label": "pointed ears",
        "text": "pointed_ears"
      },
      {
        "label": "elf ears",
        "text": "elf_ears"
      },
      {
        "label": "long ears",
        "text": "long_ears"
      },
      {
        "label": "short ears",
        "text": "short_ears"
      },
      {
        "label": "ear piercing",
        "text": "ear_piercing"
      },
      {
        "label": "earrings",
        "text": "earrings"
      },
      {
        "label": "ear cuffs",
        "text": "ear_cuffs"
      },
      {
        "label": "headphones",
        "text": "headphones"
      }
    ]
  },
  {
    "name": "目",
    "tags": [
      {
        "label": "目",
        "text": "eyes"
      },
      {
        "label": "青い目",
        "text": "blue_eyes"
      },
      {
        "label": "赤い目",
        "text": "red_eyes"
      },
      {
        "label": "緑の目",
        "text": "green_eyes"
      },
      {
        "label": "黄 目",
        "text": "yellow_eyes"
      },
      {
        "label": "紫の目",
        "text": "purple_eyes"
      },
      {
        "label": "茶色の目",
        "text": "brown_eyes"
      },
      {
        "label": "灰 目",
        "text": "grey_eyes"
      },
      {
        "label": "黒 目",
        "text": "black_eyes"
      },
      {
        "label": "白 目",
        "text": "white_eyes"
      },
      {
        "label": "heterochromia",
        "text": "heterochromia"
      },
      {
        "label": "glowing 目",
        "text": "glowing_eyes"
      },
      {
        "label": "slit pupils",
        "text": "slit_pupils"
      },
      {
        "label": "heart-shaped pupils",
        "text": "heart-shaped_pupils"
      },
      {
        "label": "star-shaped pupils",
        "text": "star-shaped_pupils"
      },
      {
        "label": "目を閉じる",
        "text": "closed_eyes"
      },
      {
        "label": "one eye closed",
        "text": "one_eye_closed"
      },
      {
        "label": "half-目を閉じる",
        "text": "half-closed_eyes"
      },
      {
        "label": "wide 目",
        "text": "wide_eyes"
      },
      {
        "label": "見てる",
        "text": "looking_at_viewer"
      },
      {
        "label": "eye contact",
        "text": "eye_contact"
      }
    ]
  },
  {
    "name": "眉毛",
    "tags": [
      {
        "label": "eyebrows",
        "text": "eyebrows"
      },
      {
        "label": "thick eyebrows",
        "text": "thick_eyebrows"
      },
      {
        "label": "thin eyebrows",
        "text": "thin_eyebrows"
      },
      {
        "label": "arched eyebrows",
        "text": "arched_eyebrows"
      },
      {
        "label": "straight eyebrows",
        "text": "straight_eyebrows"
      },
      {
        "label": "furrowed brow",
        "text": "furrowed_brow"
      },
      {
        "label": "raised eyebrows",
        "text": "raised_eyebrows"
      },
      {
        "label": "hikimayu",
        "text": "hikimayu"
      }
    ]
  },
  {
    "name": "鼻",
    "tags": [
      {
        "label": "nose",
        "text": "nose"
      },
      {
        "label": "nosebleed",
        "text": "nosebleed"
      },
      {
        "label": "snout",
        "text": "snout"
      },
      {
        "label": "animal nose",
        "text": "animal_nose"
      }
    ]
  },
  {
    "name": "髪",
    "tags": [
      {
        "label": "髪",
        "text": "hair"
      },
      {
        "label": "長い髪",
        "text": "long_hair"
      },
      {
        "label": "短い髪",
        "text": "short_hair"
      },
      {
        "label": "medium 髪",
        "text": "medium_hair"
      },
      {
        "label": "very 長い髪",
        "text": "very_long_hair"
      },
      {
        "label": "ツインテール",
        "text": "twin_tails"
      },
      {
        "label": "ポニーテール",
        "text": "ponytail"
      },
      {
        "label": "三つ編みs",
        "text": "braids"
      },
      {
        "label": "bun",
        "text": "bun"
      },
      {
        "label": "drill 髪",
        "text": "drill_hair"
      },
      {
        "label": "ahoge",
        "text": "ahoge"
      },
      {
        "label": "bangs",
        "text": "bangs"
      },
      {
        "label": "sidelocks",
        "text": "sidelocks"
      },
      {
        "label": "髪 over one eye",
        "text": "hair_over_one_eye"
      },
      {
        "label": "髪 between 目",
        "text": "hair_between_eyes"
      },
      {
        "label": "髪 ornament",
        "text": "hair_ornament"
      },
      {
        "label": "髪 リボン",
        "text": "hair_ribbon"
      },
      {
        "label": "髪 bow",
        "text": "hair_bow"
      },
      {
        "label": "髪 flower",
        "text": "hair_flower"
      },
      {
        "label": "髪 clip",
        "text": "hair_clip"
      }
    ]
  },
  {
    "name": "髪の色",
    "tags": [
      {
        "label": "金髪",
        "text": "blonde_hair"
      },
      {
        "label": "茶髪",
        "text": "brown_hair"
      },
      {
        "label": "黒髪",
        "text": "black_hair"
      },
      {
        "label": "白髪",
        "text": "white_hair"
      },
      {
        "label": "灰 髪",
        "text": "grey_hair"
      },
      {
        "label": "赤 髪",
        "text": "red_hair"
      },
      {
        "label": "ピンク 髪",
        "text": "pink_hair"
      },
      {
        "label": "青 髪",
        "text": "blue_hair"
      },
      {
        "label": "緑 髪",
        "text": "green_hair"
      },
      {
        "label": "紫 髪",
        "text": "purple_hair"
      },
      {
        "label": "橙 髪",
        "text": "orange_hair"
      },
      {
        "label": "multicolo赤 髪",
        "text": "multicolored_hair"
      },
      {
        "label": "gradient 髪",
        "text": "gradient_hair"
      },
      {
        "label": "streaked 髪",
        "text": "streaked_hair"
      }
    ]
  },
  {
    "name": "髪型",
    "tags": [
      {
        "label": "straight 髪",
        "text": "straight_hair"
      },
      {
        "label": "wavy 髪",
        "text": "wavy_hair"
      },
      {
        "label": "curly 髪",
        "text": "curly_hair"
      },
      {
        "label": "messy 髪",
        "text": "messy_hair"
      },
      {
        "label": "ツインテール",
        "text": "twin_tails"
      },
      {
        "label": "side ポニーテール",
        "text": "side_ponytail"
      },
      {
        "label": "high ポニーテール",
        "text": "high_ponytail"
      },
      {
        "label": "low ポニーテール",
        "text": "low_ponytail"
      },
      {
        "label": "twin 三つ編みs",
        "text": "twin_braids"
      },
      {
        "label": "single 三つ編み",
        "text": "single_braid"
      },
      {
        "label": "french 三つ編み",
        "text": "french_braid"
      },
      {
        "label": "bun",
        "text": "bun"
      },
      {
        "label": "twin buns",
        "text": "twin_buns"
      },
      {
        "label": "髪 bun",
        "text": "hair_bun"
      },
      {
        "label": "drill 髪",
        "text": "drill_hair"
      },
      {
        "label": "twin drills",
        "text": "twin_drills"
      },
      {
        "label": "ahoge",
        "text": "ahoge"
      },
      {
        "label": "antenna 髪",
        "text": "antenna_hair"
      },
      {
        "label": "bangs",
        "text": "bangs"
      },
      {
        "label": "blunt bangs",
        "text": "blunt_bangs"
      },
      {
        "label": "parted bangs",
        "text": "parted_bangs"
      },
      {
        "label": "髪 over shoulder",
        "text": "hair_over_shoulder"
      },
      {
        "label": "髪 flaps",
        "text": "hair_flaps"
      }
    ]
  },
  {
    "name": "手",
    "tags": [
      {
        "label": "手",
        "text": "hands"
      },
      {
        "label": "open 手",
        "text": "open_hands"
      },
      {
        "label": "clenched 手",
        "text": "clenched_hands"
      },
      {
        "label": "interlocked fingers",
        "text": "interlocked_fingers"
      },
      {
        "label": "hand on hip",
        "text": "hand_on_hip"
      },
      {
        "label": "hand on own chest",
        "text": "hand_on_own_chest"
      },
      {
        "label": "hand on own 顔",
        "text": "hand_on_own_face"
      },
      {
        "label": "hand between 足",
        "text": "hand_between_legs"
      },
      {
        "label": "v",
        "text": "v"
      },
      {
        "label": "peace sign",
        "text": "peace_sign"
      },
      {
        "label": "pointing",
        "text": "pointing"
      },
      {
        "label": "thumbs up",
        "text": "thumbs_up"
      },
      {
        "label": "middle finger",
        "text": "middle_finger"
      },
      {
        "label": "heart 手",
        "text": "heart_hands"
      },
      {
        "label": "finger gun",
        "text": "finger_gun"
      },
      {
        "label": "holding 手",
        "text": "holding_hands"
      }
    ]
  },
  {
    "name": "ジェスチャー",
    "tags": [
      {
        "label": "air quotes",
        "text": "air_quotes"
      },
      {
        "label": "victory pose",
        "text": "victory_pose"
      },
      {
        "label": "double peace",
        "text": "double_peace"
      },
      {
        "label": "peace sign",
        "text": "peace_sign"
      },
      {
        "label": "thumbs up",
        "text": "thumbs_up"
      },
      {
        "label": "middle finger",
        "text": "middle_finger"
      },
      {
        "label": "pointing",
        "text": "pointing"
      },
      {
        "label": "beckoning",
        "text": "beckoning"
      },
      {
        "label": "waving",
        "text": "waving"
      },
      {
        "label": "saluting",
        "text": "saluting"
      },
      {
        "label": "heart 手",
        "text": "heart_hands"
      },
      {
        "label": "finger to mouth",
        "text": "finger_to_mouth"
      },
      {
        "label": "shushing",
        "text": "shushing"
      },
      {
        "label": "thinking",
        "text": "thinking"
      },
      {
        "label": "hand on chin",
        "text": "hand_on_chin"
      },
      {
        "label": "腕 crossed",
        "text": "arms_crossed"
      },
      {
        "label": "手 on hips",
        "text": "hands_on_hips"
      }
    ]
  },
  {
    "name": "足",
    "tags": [
      {
        "label": "足",
        "text": "feet"
      },
      {
        "label": "barefoot",
        "text": "barefoot"
      },
      {
        "label": "toes",
        "text": "toes"
      },
      {
        "label": "foot focus",
        "text": "foot_focus"
      },
      {
        "label": "soles",
        "text": "soles"
      },
      {
        "label": "soles focus",
        "text": "soles_focus"
      },
      {
        "label": "foot up",
        "text": "foot_up"
      },
      {
        "label": "crossed 足",
        "text": "crossed_legs"
      },
      {
        "label": "足 together",
        "text": "legs_together"
      },
      {
        "label": "spread 足",
        "text": "spread_legs"
      },
      {
        "label": "one leg up",
        "text": "one_leg_up"
      },
      {
        "label": "both 足 up",
        "text": "both_legs_up"
      }
    ]
  },
  {
    "name": "首・首飾り",
    "tags": [
      {
        "label": "neck",
        "text": "neck"
      },
      {
        "label": "collar",
        "text": "collar"
      },
      {
        "label": "チョーカー",
        "base": "choker",
        "clothing": true
      },
      {
        "label": "ネクタイ",
        "base": "necktie",
        "clothing": true
      },
      {
        "label": "bowtie",
        "text": "bowtie"
      },
      {
        "label": "スカーフ",
        "base": "scarf",
        "clothing": true
      },
      {
        "label": "neck リボン",
        "text": "neck_ribbon"
      },
      {
        "label": "necklace",
        "text": "necklace"
      },
      {
        "label": "dog tags",
        "text": "dog_tags"
      },
      {
        "label": "ascot",
        "text": "ascot"
      },
      {
        "label": "cravat",
        "text": "cravat"
      },
      {
        "label": "neckerchief",
        "text": "neckerchief"
      }
    ]
  },
  {
    "name": "上にいる",
    "tags": [
      {
        "label": "ベッドの上",
        "text": "on_bed"
      },
      {
        "label": "on c髪",
        "text": "on_chair"
      },
      {
        "label": "on floor",
        "text": "on_floor"
      },
      {
        "label": "on table",
        "text": "on_table"
      },
      {
        "label": "on desk",
        "text": "on_desk"
      },
      {
        "label": "on sofa",
        "text": "on_sofa"
      },
      {
        "label": "on couch",
        "text": "on_couch"
      },
      {
        "label": "on ground",
        "text": "on_ground"
      },
      {
        "label": "on grお尻",
        "text": "on_grass"
      },
      {
        "label": "on beach",
        "text": "on_beach"
      },
      {
        "label": "on roof",
        "text": "on_roof"
      },
      {
        "label": "on wall",
        "text": "on_wall"
      },
      {
        "label": "against wall",
        "text": "against_wall"
      },
      {
        "label": "座っている on",
        "text": "sitting_on"
      },
      {
        "label": "寝ている on",
        "text": "lying_on"
      },
      {
        "label": "立っている on",
        "text": "standing_on"
      }
    ]
  },
  {
    "name": "姿勢",
    "tags": [
      {
        "label": "立っている",
        "text": "standing"
      },
      {
        "label": "座っている",
        "text": "sitting"
      },
      {
        "label": "寝ている",
        "text": "lying"
      },
      {
        "label": "膝立ち",
        "text": "kneeling"
      },
      {
        "label": "crouching",
        "text": "crouching"
      },
      {
        "label": "squatting",
        "text": "squatting"
      },
      {
        "label": "leaning",
        "text": "leaning"
      },
      {
        "label": "reclining",
        "text": "reclining"
      },
      {
        "label": "on all fours",
        "text": "on_all_fours"
      },
      {
        "label": "arched back",
        "text": "arched_back"
      },
      {
        "label": "前かがみ",
        "text": "bent_over"
      },
      {
        "label": "手 on knees",
        "text": "hands_on_knees"
      },
      {
        "label": "腕 behind back",
        "text": "arms_behind_back"
      },
      {
        "label": "腕 up",
        "text": "arms_up"
      },
      {
        "label": "腕 behind head",
        "text": "arms_behind_head"
      },
      {
        "label": "足 crossed",
        "text": "legs_crossed"
      },
      {
        "label": "足 apart",
        "text": "legs_apart"
      }
    ]
  },
  {
    "name": "局部",
    "tags": [
      {
        "label": "pussy",
        "text": "pussy"
      },
      {
        "label": "pussy focus",
        "text": "pussy_focus"
      },
      {
        "label": "spread pussy",
        "text": "spread_pussy"
      },
      {
        "label": "presenting pussy",
        "text": "presenting_pussy"
      },
      {
        "label": "pussy juice",
        "text": "pussy_juice"
      },
      {
        "label": "wet pussy",
        "text": "wet_pussy"
      },
      {
        "label": "shaved pussy",
        "text": "shaved_pussy"
      },
      {
        "label": "陰毛",
        "text": "pubic_hair"
      },
      {
        "label": "clitoris",
        "text": "clitoris"
      },
      {
        "label": "labia",
        "text": "labia"
      },
      {
        "label": "vaginal",
        "text": "vaginal"
      },
      {
        "label": "masturbation",
        "text": "masturbation"
      },
      {
        "label": "fingering",
        "text": "fingering"
      }
    ]
  },
  {
    "name": "肩",
    "tags": [
      {
        "label": "shoulders",
        "text": "shoulders"
      },
      {
        "label": "bare shoulders",
        "text": "bare_shoulders"
      },
      {
        "label": "off shoulder",
        "text": "off_shoulder"
      },
      {
        "label": "shoulder cutout",
        "text": "shoulder_cutout"
      },
      {
        "label": "shoulder armor",
        "text": "shoulder_armor"
      },
      {
        "label": "epaulettes",
        "text": "epaulettes"
      }
    ]
  },
  {
    "name": "肌の色",
    "tags": [
      {
        "label": "pale skin",
        "text": "pale_skin"
      },
      {
        "label": "fair skin",
        "text": "fair_skin"
      },
      {
        "label": "tan",
        "text": "tan"
      },
      {
        "label": "dark skin",
        "text": "dark_skin"
      },
      {
        "label": "very dark skin",
        "text": "very_dark_skin"
      },
      {
        "label": "tanlines",
        "text": "tanlines"
      },
      {
        "label": "照れ",
        "text": "blush"
      },
      {
        "label": "sweat",
        "text": "sweat"
      },
      {
        "label": "wet",
        "text": "wet"
      },
      {
        "label": "shiny skin",
        "text": "shiny_skin"
      },
      {
        "label": "oiled skin",
        "text": "oiled_skin"
      }
    ]
  },
  {
    "name": "アクセサリー",
    "tags": [
      {
        "label": "bandana",
        "text": "bandana"
      },
      {
        "label": "bindi",
        "text": "bindi"
      },
      {
        "label": "bonnet",
        "text": "bonnet"
      },
      {
        "label": "circlet",
        "text": "circlet"
      },
      {
        "label": "crown",
        "text": "crown"
      },
      {
        "label": "ear cuffs",
        "text": "ear_cuffs"
      },
      {
        "label": "earmuffs",
        "text": "earmuffs"
      },
      {
        "label": "ear ornament",
        "text": "ear_ornament"
      },
      {
        "label": "fake animal ears",
        "text": "fake_animal_ears"
      },
      {
        "label": "fascinator",
        "text": "fascinator"
      },
      {
        "label": "goggles",
        "text": "goggles"
      },
      {
        "label": "glお尻es",
        "text": "glasses"
      },
      {
        "label": "髪band",
        "text": "hairband"
      },
      {
        "label": "髪 ornament",
        "text": "hair_ornament"
      },
      {
        "label": "髪 beads",
        "text": "hair_beads"
      },
      {
        "label": "髪 bobbles",
        "text": "hair_bobbles"
      },
      {
        "label": "髪 bow",
        "text": "hair_bow"
      },
      {
        "label": "髪clip",
        "text": "hairclip"
      },
      {
        "label": "髪 flower",
        "text": "hair_flower"
      },
      {
        "label": "髪 リボン",
        "text": "hair_ribbon"
      },
      {
        "label": "tress リボン",
        "text": "tress_ribbon"
      },
      {
        "label": "髪 scrunchie",
        "text": "hair_scrunchie"
      },
      {
        "label": "髪 stick",
        "text": "hair_stick"
      },
      {
        "label": "髪 tubes",
        "text": "hair_tubes"
      },
      {
        "label": "kanzashi",
        "text": "kanzashi"
      },
      {
        "label": "帽子",
        "base": "hat",
        "clothing": true
      },
      {
        "label": "headband",
        "text": "headband"
      },
      {
        "label": "head chain",
        "text": "head_chain"
      },
      {
        "label": "headpiece",
        "text": "headpiece"
      },
      {
        "label": "headphones",
        "text": "headphones"
      },
      {
        "label": "earphones",
        "text": "earphones"
      },
      {
        "label": "earpiece",
        "text": "earpiece"
      },
      {
        "label": "headset",
        "text": "headset"
      },
      {
        "label": "headスカーフ",
        "text": "headscarf"
      },
      {
        "label": "hijab",
        "text": "hijab"
      },
      {
        "label": "head wreath",
        "text": "head_wreath"
      },
      {
        "label": "vinok",
        "text": "vinok"
      },
      {
        "label": "horn ornament",
        "text": "horn_ornament"
      },
      {
        "label": "lappet",
        "text": "lappet"
      },
      {
        "label": "laurel crown",
        "text": "laurel_crown"
      },
      {
        "label": "safety glお尻es",
        "text": "safety_glasses"
      },
      {
        "label": "sunglお尻es",
        "text": "sunglasses"
      },
      {
        "label": "tiara",
        "text": "tiara"
      },
      {
        "label": "triangular headpiece",
        "text": "triangular_headpiece"
      },
      {
        "label": "veil",
        "text": "veil"
      },
      {
        "label": "wig",
        "text": "wig"
      },
      {
        "label": "ascot",
        "text": "ascot"
      },
      {
        "label": "bowtie",
        "text": "bowtie"
      },
      {
        "label": "traditional bowtie",
        "text": "traditional_bowtie"
      },
      {
        "label": "changmingsuo",
        "text": "changmingsuo"
      },
      {
        "label": "chinstrap",
        "text": "chinstrap"
      },
      {
        "label": "チョーカー",
        "base": "choker",
        "clothing": true
      },
      {
        "label": "collar",
        "text": "collar"
      },
      {
        "label": "collar chain (jewelry)",
        "text": "collar_chain_(jewelry)"
      },
      {
        "label": "collar tips (jewelry)",
        "text": "collar_tips_(jewelry)"
      },
      {
        "label": "cross tie",
        "text": "cross_tie"
      },
      {
        "label": "dog tags",
        "text": "dog_tags"
      },
      {
        "label": "feather boa",
        "text": "feather_boa"
      },
      {
        "label": "guimpe",
        "text": "guimpe"
      },
      {
        "label": "lapel pin",
        "text": "lapel_pin"
      },
      {
        "label": "lei",
        "text": "lei"
      },
      {
        "label": "neck ruff",
        "text": "neck_ruff"
      },
      {
        "label": "neckerchief",
        "text": "neckerchief"
      },
      {
        "label": "necklace",
        "text": "necklace"
      },
      {
        "label": "neck リボン",
        "text": "neck_ribbon"
      },
      {
        "label": "neck ring",
        "text": "neck_ring"
      },
      {
        "label": "ネクタイ",
        "base": "necktie",
        "clothing": true
      },
      {
        "label": "tie clip",
        "text": "tie_clip"
      },
      {
        "label": "スカーフ",
        "base": "scarf",
        "clothing": true
      },
      {
        "label": "スカーフ チョーカー",
        "text": "scarf_choker"
      },
      {
        "label": "shawl",
        "text": "shawl"
      },
      {
        "label": "stole",
        "text": "stole"
      },
      {
        "label": "usekh collar",
        "text": "usekh_collar"
      },
      {
        "label": "armband",
        "text": "armband"
      },
      {
        "label": "arm belt",
        "text": "arm_belt"
      },
      {
        "label": "arm garter",
        "text": "arm_garter"
      },
      {
        "label": "armlet",
        "text": "armlet"
      },
      {
        "label": "arm リボン",
        "text": "arm_ribbon"
      },
      {
        "label": "arm warmers",
        "text": "arm_warmers"
      },
      {
        "label": "ブラcelet",
        "text": "bracelet"
      },
      {
        "label": "ブラcer",
        "text": "bracer"
      },
      {
        "label": "bridal gauntlets",
        "text": "bridal_gauntlets"
      },
      {
        "label": "cuff links",
        "text": "cuff_links"
      },
      {
        "label": "detached sleeves",
        "text": "detached_sleeves"
      },
      {
        "label": "elbow sleeve",
        "text": "elbow_sleeve"
      },
      {
        "label": "epaulettes",
        "text": "epaulettes"
      },
      {
        "label": "finger cots",
        "text": "finger_cots"
      },
      {
        "label": "手袋",
        "base": "gloves",
        "clothing": true
      },
      {
        "label": "hand chains",
        "text": "hand_chains"
      },
      {
        "label": "hand jewel",
        "text": "hand_jewel"
      },
      {
        "label": "mittens",
        "text": "mittens"
      },
      {
        "label": "shoulder necklace",
        "text": "shoulder_necklace"
      },
      {
        "label": "wristband",
        "text": "wristband"
      },
      {
        "label": "wrist cuffs",
        "text": "wrist_cuffs"
      },
      {
        "label": "wrist flower",
        "text": "wrist_flower"
      },
      {
        "label": "wrist ruff",
        "text": "wrist_ruff"
      },
      {
        "label": "wrist scrunchie",
        "text": "wrist_scrunchie"
      },
      {
        "label": "wristwatch",
        "text": "wristwatch"
      },
      {
        "label": "ankle garter",
        "text": "ankle_garter"
      },
      {
        "label": "ankle strap",
        "text": "ankle_strap"
      },
      {
        "label": "anklet",
        "text": "anklet"
      },
      {
        "label": "barefoot sandals (jewelry)",
        "text": "barefoot_sandals_(jewelry)"
      },
      {
        "label": "calflet",
        "text": "calflet"
      },
      {
        "label": "garter straps",
        "text": "garter_straps"
      },
      {
        "label": "knee strap",
        "text": "knee_strap"
      },
      {
        "label": "leg belt",
        "text": "leg_belt"
      },
      {
        "label": "leg リボン",
        "text": "leg_ribbon"
      },
      {
        "label": "thigh リボン",
        "text": "thigh_ribbon"
      },
      {
        "label": "leg warmers",
        "text": "leg_warmers"
      },
      {
        "label": "legwear garter",
        "text": "legwear_garter"
      },
      {
        "label": "loose ソックス",
        "text": "loose_socks"
      },
      {
        "label": "shin strap",
        "text": "shin_strap"
      },
      {
        "label": "spats (footwear)",
        "text": "spats_(footwear)"
      },
      {
        "label": "thighlet",
        "text": "thighlet"
      },
      {
        "label": "thigh strap",
        "text": "thigh_strap"
      },
      {
        "label": "aiguillette",
        "text": "aiguillette"
      },
      {
        "label": "bandolier",
        "text": "bandolier"
      },
      {
        "label": "belly chain",
        "text": "belly_chain"
      },
      {
        "label": "belt",
        "text": "belt"
      },
      {
        "label": "belt charm",
        "text": "belt_charm"
      },
      {
        "label": "wallet chain",
        "text": "wallet_chain"
      },
      {
        "label": "boutonniere",
        "text": "boutonniere"
      },
      {
        "label": "bustle",
        "text": "bustle"
      },
      {
        "label": "ケープ",
        "base": "cape",
        "clothing": true
      },
      {
        "label": "ケープlet",
        "base": "capelet",
        "clothing": true
      },
      {
        "label": "corsage",
        "text": "corsage"
      },
      {
        "label": "corset",
        "base": "corset",
        "clothing": true
      },
      {
        "label": "crinoline",
        "text": "crinoline"
      },
      {
        "label": "fake tail",
        "text": "fake_tail"
      },
      {
        "label": "fanny pack",
        "text": "fanny_pack"
      },
      {
        "label": "garter belt",
        "text": "garter_belt"
      },
      {
        "label": "harness",
        "text": "harness"
      },
      {
        "label": "chest harness",
        "text": "chest_harness"
      },
      {
        "label": "haori himo",
        "text": "haori_himo"
      },
      {
        "label": "obi",
        "text": "obi"
      },
      {
        "label": "inrou",
        "text": "inrou"
      },
      {
        "label": "obiage",
        "text": "obiage"
      },
      {
        "label": "obidome",
        "text": "obidome"
      },
      {
        "label": "obijime",
        "text": "obijime"
      },
      {
        "label": "pocket square",
        "text": "pocket_square"
      },
      {
        "label": "sarong",
        "text": "sarong"
      },
      {
        "label": "sash",
        "text": "sash"
      },
      {
        "label": "cummerbund",
        "text": "cummerbund"
      },
      {
        "label": "shimenawa",
        "text": "shimenawa"
      },
      {
        "label": "シャツ stay",
        "text": "shirt_stay"
      },
      {
        "label": "suspenders",
        "text": "suspenders"
      },
      {
        "label": "セーター guard",
        "text": "sweater_guard"
      },
      {
        "label": "underbust",
        "text": "underbust"
      },
      {
        "label": "waist ケープ",
        "text": "waist_cape"
      },
      {
        "label": "yaopei",
        "text": "yaopei"
      },
      {
        "label": "bling",
        "text": "bling"
      },
      {
        "label": "体 jewelry",
        "text": "body_jewelry"
      },
      {
        "label": "brooch",
        "text": "brooch"
      },
      {
        "label": "cameo (jewelry)",
        "text": "cameo_(jewelry)"
      },
      {
        "label": "c帽子elaine",
        "text": "chatelaine"
      },
      {
        "label": "grills",
        "text": "grills"
      },
      {
        "label": "medallion",
        "text": "medallion"
      },
      {
        "label": "norigae",
        "text": "norigae"
      },
      {
        "label": "ring",
        "text": "ring"
      },
      {
        "label": "badge",
        "text": "badge"
      },
      {
        "label": "bandages",
        "text": "bandages"
      },
      {
        "label": "bandaid",
        "text": "bandaid"
      },
      {
        "label": "beads",
        "text": "beads"
      },
      {
        "label": "magatama",
        "text": "magatama"
      },
      {
        "label": "bell",
        "text": "bell"
      },
      {
        "label": "jingle bell",
        "text": "jingle_bell"
      },
      {
        "label": "bow",
        "text": "bow"
      },
      {
        "label": "buckle",
        "text": "buckle"
      },
      {
        "label": "buttons",
        "text": "buttons"
      },
      {
        "label": "button badge",
        "text": "button_badge"
      },
      {
        "label": "charm (object)",
        "text": "charm_(object)"
      },
      {
        "label": "chinese knot",
        "text": "chinese_knot"
      },
      {
        "label": "decoden",
        "text": "decoden"
      },
      {
        "label": "frills",
        "text": "frills"
      },
      {
        "label": "fur trim",
        "text": "fur_trim"
      },
      {
        "label": "gem",
        "text": "gem"
      },
      {
        "label": "rhinestone",
        "text": "rhinestone"
      },
      {
        "label": "lace",
        "text": "lace"
      },
      {
        "label": "nail art",
        "text": "nail_art"
      },
      {
        "label": "nail ornament",
        "text": "nail_ornament"
      },
      {
        "label": "o-ring",
        "text": "o-ring"
      },
      {
        "label": "pocket",
        "text": "pocket"
      },
      {
        "label": "pom pom (clothes)",
        "text": "pom_pom_(clothes)"
      },
      {
        "label": "リボン",
        "base": "ribbon",
        "clothing": true
      },
      {
        "label": "spikes",
        "text": "spikes"
      },
      {
        "label": "sticker",
        "text": "sticker"
      },
      {
        "label": "studs",
        "text": "studs"
      },
      {
        "label": "tお尻el",
        "text": "tassel"
      },
      {
        "label": "zipper",
        "text": "zipper"
      },
      {
        "label": "zipper pull tab",
        "text": "zipper_pull_tab"
      },
      {
        "label": "cane",
        "text": "cane"
      },
      {
        "label": "cellphone strap",
        "text": "cellphone_strap"
      },
      {
        "label": "cigarette holder",
        "text": "cigarette_holder"
      },
      {
        "label": "mp3 player",
        "text": "mp3_player"
      },
      {
        "label": "dust plug",
        "text": "dust_plug"
      },
      {
        "label": "hand fan",
        "text": "hand_fan"
      },
      {
        "label": "handkerchief",
        "text": "handkerchief"
      },
      {
        "label": "muff",
        "text": "muff"
      },
      {
        "label": "pencil case",
        "text": "pencil_case"
      },
      {
        "label": "pocket watch",
        "text": "pocket_watch"
      },
      {
        "label": "pop socket",
        "text": "pop_socket"
      },
      {
        "label": "tail ornament",
        "text": "tail_ornament"
      },
      {
        "label": "umbrella",
        "text": "umbrella"
      },
      {
        "label": "virtual pet (toy)",
        "text": "virtual_pet_(toy)"
      },
      {
        "label": "wallet",
        "text": "wallet"
      },
      {
        "label": "wing ornament",
        "text": "wing_ornament"
      }
    ]
  },
  {
    "name": "服装",
    "tags": [
      {
        "label": "balaclava",
        "text": "balaclava"
      },
      {
        "label": "coif",
        "text": "coif"
      },
      {
        "label": "crown",
        "text": "crown"
      },
      {
        "label": "髪 bow",
        "text": "hair_bow"
      },
      {
        "label": "髪 リボン",
        "text": "hair_ribbon"
      },
      {
        "label": "髪 tie",
        "text": "hair_tie"
      },
      {
        "label": "髪band",
        "text": "hairband"
      },
      {
        "label": "帽子",
        "base": "hat",
        "clothing": true
      },
      {
        "label": "headband",
        "text": "headband"
      },
      {
        "label": "headドレス",
        "text": "headdress"
      },
      {
        "label": "headスカーフ",
        "text": "headscarf"
      },
      {
        "label": "tiara",
        "text": "tiara"
      },
      {
        "label": "veil",
        "text": "veil"
      },
      {
        "label": "wimple",
        "text": "wimple"
      },
      {
        "label": "ブラウス",
        "base": "blouse",
        "clothing": true
      },
      {
        "label": "bustier",
        "text": "bustier"
      },
      {
        "label": "crop top",
        "text": "crop_top"
      },
      {
        "label": "camisole",
        "text": "camisole"
      },
      {
        "label": "cardigan",
        "base": "cardigan",
        "clothing": true
      },
      {
        "label": "コート",
        "base": "coat",
        "clothing": true
      },
      {
        "label": "compression シャツ",
        "text": "compression_shirt"
      },
      {
        "label": "corset",
        "base": "corset",
        "clothing": true
      },
      {
        "label": "deel",
        "text": "deel"
      },
      {
        "label": "ドレス",
        "base": "dress",
        "clothing": true
      },
      {
        "label": "halterneck",
        "text": "halterneck"
      },
      {
        "label": "パーカー",
        "base": "hoodie",
        "clothing": true
      },
      {
        "label": "ジャケット",
        "base": "jacket",
        "clothing": true
      },
      {
        "label": "nightgown",
        "text": "nightgown"
      },
      {
        "label": "muneate",
        "text": "muneate"
      },
      {
        "label": "poncho",
        "text": "poncho"
      },
      {
        "label": "raglan sleeves",
        "text": "raglan_sleeves"
      },
      {
        "label": "robe",
        "base": "robe",
        "clothing": true
      },
      {
        "label": "sash",
        "text": "sash"
      },
      {
        "label": "scapular",
        "text": "scapular"
      },
      {
        "label": "シャツ",
        "base": "shirt",
        "clothing": true
      },
      {
        "label": "shrug (clothing)",
        "text": "shrug_(clothing)"
      },
      {
        "label": "surコート",
        "text": "surcoat"
      },
      {
        "label": "セーター",
        "base": "sweater",
        "clothing": true
      },
      {
        "label": "tabard",
        "text": "tabard"
      },
      {
        "label": "tailコート",
        "text": "tailcoat"
      },
      {
        "label": "タンクトップ",
        "base": "tank_top",
        "clothing": true
      },
      {
        "label": "tube top",
        "base": "tube_top",
        "clothing": true
      },
      {
        "label": "underbust",
        "text": "underbust"
      },
      {
        "label": "vest",
        "base": "vest",
        "clothing": true
      },
      {
        "label": "bloomers",
        "text": "bloomers"
      },
      {
        "label": "buruma",
        "text": "buruma"
      },
      {
        "label": "chaps",
        "text": "chaps"
      },
      {
        "label": "kilt",
        "text": "kilt"
      },
      {
        "label": "パンツ",
        "base": "pants",
        "clothing": true
      },
      {
        "label": "pelvic curtain",
        "text": "pelvic_curtain"
      },
      {
        "label": "pettiコート",
        "text": "petticoat"
      },
      {
        "label": "sarong",
        "text": "sarong"
      },
      {
        "label": "ショートパンツ",
        "base": "shorts",
        "clothing": true
      },
      {
        "label": "スカート",
        "base": "skirt",
        "clothing": true
      },
      {
        "label": "ニーソックス",
        "base": "kneehighs",
        "clothing": true
      },
      {
        "label": "レギンス",
        "base": "leggings",
        "clothing": true
      },
      {
        "label": "leg warmers",
        "text": "leg_warmers"
      },
      {
        "label": "over-ニーソックス",
        "text": "over-kneehighs"
      },
      {
        "label": "pantyhose",
        "text": "pantyhose"
      },
      {
        "label": "ソックス",
        "base": "socks",
        "clothing": true
      },
      {
        "label": "サイハイソックス",
        "base": "thighhighs",
        "clothing": true
      },
      {
        "label": "靴",
        "base": "shoes",
        "clothing": true
      },
      {
        "label": "ブーツ",
        "base": "boots",
        "clothing": true
      },
      {
        "label": "ドレス 靴",
        "text": "dress_shoes"
      },
      {
        "label": "flats",
        "text": "flats"
      },
      {
        "label": "clogs",
        "text": "clogs"
      },
      {
        "label": "footwear リボン",
        "text": "footwear_ribbon"
      },
      {
        "label": "ハイヒール",
        "base": "high_heels",
        "clothing": true
      },
      {
        "label": "mary janes",
        "text": "mary_janes"
      },
      {
        "label": "pointy ブーツ",
        "text": "pointy_boots"
      },
      {
        "label": "pointy 靴",
        "text": "pointy_shoes"
      },
      {
        "label": "sandals",
        "text": "sandals"
      },
      {
        "label": "monk 靴",
        "text": "monk_shoes"
      },
      {
        "label": "open-toe ブーツ",
        "text": "open-toe_boots"
      },
      {
        "label": "open-toe 靴",
        "text": "open-toe_shoes"
      },
      {
        "label": "slippers",
        "text": "slippers"
      },
      {
        "label": "spats (footwear)",
        "text": "spats_(footwear)"
      },
      {
        "label": "uwabaki",
        "text": "uwabaki"
      },
      {
        "label": "エプロン",
        "base": "apron",
        "clothing": true
      },
      {
        "label": "armor",
        "base": "armor",
        "clothing": true
      },
      {
        "label": "band uniform",
        "text": "band_uniform"
      },
      {
        "label": "ケープ",
        "base": "cape",
        "clothing": true
      },
      {
        "label": "cお尻ock",
        "text": "cassock"
      },
      {
        "label": "cheerleader",
        "text": "cheerleader"
      },
      {
        "label": "diving suit",
        "text": "diving_suit"
      },
      {
        "label": "formal clothes",
        "text": "formal_clothes"
      },
      {
        "label": "g-suit",
        "text": "g-suit"
      },
      {
        "label": "gym uniform",
        "text": "gym_uniform"
      },
      {
        "label": "harem outfit",
        "text": "harem_outfit"
      },
      {
        "label": "loincloth",
        "text": "loincloth"
      },
      {
        "label": "hazmat suit",
        "text": "hazmat_suit"
      },
      {
        "label": "kigurumi",
        "text": "kigurumi"
      },
      {
        "label": "maid",
        "base": "maid",
        "clothing": true
      },
      {
        "label": "mecha pilot suit",
        "text": "mecha_pilot_suit"
      },
      {
        "label": "miko",
        "base": "miko",
        "clothing": true
      },
      {
        "label": "military uniform",
        "text": "military_uniform"
      },
      {
        "label": "nun",
        "text": "nun"
      },
      {
        "label": "overalls",
        "text": "overalls"
      },
      {
        "label": "pajamas",
        "text": "pajamas"
      },
      {
        "label": "priest",
        "text": "priest"
      },
      {
        "label": "sailor",
        "text": "sailor"
      },
      {
        "label": "santa costume",
        "text": "santa_costume"
      },
      {
        "label": "学校 uniform",
        "base": "school_uniform",
        "clothing": true
      },
      {
        "label": "shosei",
        "text": "shosei"
      },
      {
        "label": "superhero costume",
        "text": "superhero_costume"
      },
      {
        "label": "track suit",
        "text": "track_suit"
      },
      {
        "label": "tutu",
        "text": "tutu"
      },
      {
        "label": "waitress",
        "text": "waitress"
      },
      {
        "label": "cowboy western",
        "text": "cowboy_western"
      },
      {
        "label": "bikesuit",
        "text": "bikesuit"
      },
      {
        "label": "体stocking",
        "text": "bodystocking"
      },
      {
        "label": "体suit",
        "base": "bodysuit",
        "clothing": true
      },
      {
        "label": "jumpsuit",
        "base": "jumpsuit",
        "clothing": true
      },
      {
        "label": "leotard",
        "base": "leotard",
        "clothing": true
      },
      {
        "label": "水着",
        "base": "swimsuit",
        "clothing": true
      },
      {
        "label": "rash guard",
        "text": "rash_guard"
      },
      {
        "label": "kesa",
        "text": "kesa"
      },
      {
        "label": "romper",
        "text": "romper"
      },
      {
        "label": "unitard",
        "text": "unitard"
      },
      {
        "label": "chinese clothes",
        "text": "chinese_clothes"
      },
      {
        "label": "dirndl",
        "text": "dirndl"
      },
      {
        "label": "japanese clothes",
        "text": "japanese_clothes"
      },
      {
        "label": "tasuki",
        "text": "tasuki"
      },
      {
        "label": "korean clothes",
        "text": "korean_clothes"
      },
      {
        "label": "vietnamese clothes",
        "text": "vietnamese_clothes"
      },
      {
        "label": "mongolian clothes",
        "text": "mongolian_clothes"
      },
      {
        "label": "slavic clothes",
        "text": "slavic_clothes"
      },
      {
        "label": "german clothes",
        "text": "german_clothes"
      },
      {
        "label": "french clothes",
        "text": "french_clothes"
      },
      {
        "label": "scottish clothes",
        "text": "scottish_clothes"
      },
      {
        "label": "greco-roman clothes",
        "text": "greco-roman_clothes"
      },
      {
        "label": "ancient egyptian clothes",
        "text": "ancient_egyptian_clothes"
      },
      {
        "label": "iranian clothes",
        "text": "iranian_clothes"
      },
      {
        "label": "arabian clothes",
        "text": "arabian_clothes"
      },
      {
        "label": "asian indian clothes",
        "text": "asian_indian_clothes"
      },
      {
        "label": "bangladeshi clothes",
        "text": "bangladeshi_clothes"
      },
      {
        "label": "pakistani clothes",
        "text": "pakistani_clothes"
      },
      {
        "label": "punjabi clothes",
        "text": "punjabi_clothes"
      },
      {
        "label": "native american clothes",
        "text": "native_american_clothes"
      },
      {
        "label": "argyle",
        "text": "argyle"
      },
      {
        "label": "camouflage",
        "text": "camouflage"
      },
      {
        "label": "checke赤",
        "text": "checkered"
      },
      {
        "label": "floral print",
        "text": "floral_print"
      },
      {
        "label": "gingham",
        "text": "gingham"
      },
      {
        "label": "houndstooth",
        "text": "houndstooth"
      },
      {
        "label": "pinstripe pattern",
        "text": "pinstripe_pattern"
      },
      {
        "label": "plaid",
        "text": "plaid"
      },
      {
        "label": "polka dot",
        "text": "polka_dot"
      },
      {
        "label": "striped",
        "text": "striped"
      },
      {
        "label": "animal print",
        "text": "animal_print"
      },
      {
        "label": "clover print",
        "text": "clover_print"
      },
      {
        "label": "crescent print",
        "text": "crescent_print"
      },
      {
        "label": "fruit pattern",
        "text": "fruit_pattern"
      },
      {
        "label": "musical note print",
        "text": "musical_note_print"
      },
      {
        "label": "petal print",
        "text": "petal_print"
      },
      {
        "label": "piano print",
        "text": "piano_print"
      },
      {
        "label": "sparkle print",
        "text": "sparkle_print"
      },
      {
        "label": "triangle print",
        "text": "triangle_print"
      },
      {
        "label": "space print",
        "text": "space_print"
      },
      {
        "label": "xiangyun print",
        "text": "xiangyun_print"
      },
      {
        "label": "constellation print",
        "text": "constellation_print"
      },
      {
        "label": "buckle",
        "text": "buckle"
      },
      {
        "label": "chinese knot",
        "text": "chinese_knot"
      },
      {
        "label": "criss-cross straps",
        "text": "criss-cross_straps"
      },
      {
        "label": "clothing cutout",
        "text": "clothing_cutout"
      },
      {
        "label": "ドレス flower",
        "text": "dress_flower"
      },
      {
        "label": "flower trim",
        "text": "flower_trim"
      },
      {
        "label": "frills",
        "text": "frills"
      },
      {
        "label": "fur trim",
        "text": "fur_trim"
      },
      {
        "label": "gathers",
        "text": "gathers"
      },
      {
        "label": "金 trim",
        "text": "gold_trim"
      },
      {
        "label": "lace trim",
        "text": "lace_trim"
      },
      {
        "label": "pom pom (clothes)",
        "text": "pom_pom_(clothes)"
      },
      {
        "label": "リボン trim",
        "text": "ribbon_trim"
      },
      {
        "label": "see-through clothes",
        "text": "see-through_clothes"
      },
      {
        "label": "銀 trim",
        "text": "silver_trim"
      },
      {
        "label": "taut シャツ",
        "text": "taut_shirt"
      },
      {
        "label": "torn clothes",
        "text": "torn_clothes"
      },
      {
        "label": "白 trim",
        "text": "white_trim"
      },
      {
        "label": "casual",
        "text": "casual"
      },
      {
        "label": "cosplay",
        "text": "cosplay"
      },
      {
        "label": "fashion",
        "text": "fashion"
      }
    ]
  },
  {
    "name": "手の装具",
    "tags": [
      {
        "label": "elbow 手袋",
        "text": "elbow_gloves"
      },
      {
        "label": "fingerless 手袋",
        "text": "fingerless_gloves"
      },
      {
        "label": "partially fingerless 手袋",
        "text": "partially_fingerless_gloves"
      },
      {
        "label": "fold-over 手袋",
        "text": "fold-over_gloves"
      },
      {
        "label": "glove cuffs",
        "text": "glove_cuffs"
      },
      {
        "label": "half 手袋",
        "text": "half_gloves"
      },
      {
        "label": "paw 手袋",
        "text": "paw_gloves"
      },
      {
        "label": "cat paws",
        "text": "cat_paws"
      },
      {
        "label": "torn 手袋",
        "text": "torn_gloves"
      },
      {
        "label": "laye赤 手袋",
        "text": "layered_gloves"
      },
      {
        "label": "cross-laced 手袋",
        "text": "cross-laced_gloves"
      },
      {
        "label": "glove cutout",
        "text": "glove_cutout"
      },
      {
        "label": "single glove",
        "text": "single_glove"
      },
      {
        "label": "mismatched 手袋",
        "text": "mismatched_gloves"
      },
      {
        "label": "single elbow glove",
        "text": "single_elbow_glove"
      },
      {
        "label": "single fingerless glove",
        "text": "single_fingerless_glove"
      },
      {
        "label": "uneven 手袋",
        "text": "uneven_gloves"
      },
      {
        "label": "yugake",
        "text": "yugake"
      },
      {
        "label": "unworn 手袋",
        "text": "unworn_gloves"
      },
      {
        "label": "archery shooting glove",
        "text": "archery_shooting_glove"
      },
      {
        "label": "artist glove",
        "text": "artist_glove"
      },
      {
        "label": "falconry glove",
        "text": "falconry_glove"
      },
      {
        "label": "アクア 手袋",
        "text": "aqua_gloves"
      },
      {
        "label": "黒 手袋",
        "text": "black_gloves"
      },
      {
        "label": "青 手袋",
        "text": "blue_gloves"
      },
      {
        "label": "茶 手袋",
        "text": "brown_gloves"
      },
      {
        "label": "緑 手袋",
        "text": "green_gloves"
      },
      {
        "label": "灰 手袋",
        "text": "grey_gloves"
      },
      {
        "label": "multicolo赤 手袋",
        "text": "multicolored_gloves"
      },
      {
        "label": "橙 手袋",
        "text": "orange_gloves"
      },
      {
        "label": "ピンク 手袋",
        "text": "pink_gloves"
      },
      {
        "label": "紫 手袋",
        "text": "purple_gloves"
      },
      {
        "label": "赤 手袋",
        "text": "red_gloves"
      },
      {
        "label": "白 手袋",
        "text": "white_gloves"
      },
      {
        "label": "黄 手袋",
        "text": "yellow_gloves"
      },
      {
        "label": "mechanical 手",
        "text": "mechanical_hands"
      },
      {
        "label": "baseball mitt",
        "text": "baseball_mitt"
      },
      {
        "label": "boxing 手袋",
        "text": "boxing_gloves"
      },
      {
        "label": "bridal gauntlets",
        "text": "bridal_gauntlets"
      },
      {
        "label": "finger cots",
        "text": "finger_cots"
      },
      {
        "label": "gauntlets",
        "text": "gauntlets"
      },
      {
        "label": "kote",
        "text": "kote"
      },
      {
        "label": "kurokote",
        "text": "kurokote"
      },
      {
        "label": "mittens",
        "text": "mittens"
      },
      {
        "label": "oven mitts",
        "text": "oven_mitts"
      },
      {
        "label": "hand puppets",
        "text": "hand_puppets"
      },
      {
        "label": "bandaged hand",
        "text": "bandaged_hand"
      },
      {
        "label": "bandaid on hand",
        "text": "bandaid_on_hand"
      },
      {
        "label": "claw ring",
        "text": "claw_ring"
      },
      {
        "label": "finger puppet",
        "text": "finger_puppet"
      },
      {
        "label": "hand chains",
        "text": "hand_chains"
      },
      {
        "label": "string around finger",
        "text": "string_around_finger"
      },
      {
        "label": "thimble",
        "text": "thimble"
      },
      {
        "label": "finger tattoo",
        "text": "finger_tattoo"
      },
      {
        "label": "hand eye",
        "text": "hand_eye"
      },
      {
        "label": "hand jewel",
        "text": "hand_jewel"
      },
      {
        "label": "hand mouth",
        "text": "hand_mouth"
      },
      {
        "label": "hand tattoo",
        "text": "hand_tattoo"
      }
    ]
  },
  {
    "name": "頭の装具",
    "tags": [
      {
        "label": "アクア 帽子",
        "text": "aqua_hat"
      },
      {
        "label": "黒 帽子",
        "text": "black_hat"
      },
      {
        "label": "青 帽子",
        "text": "blue_hat"
      },
      {
        "label": "茶 帽子",
        "text": "brown_hat"
      },
      {
        "label": "緑 帽子",
        "text": "green_hat"
      },
      {
        "label": "灰 帽子",
        "text": "grey_hat"
      },
      {
        "label": "橙 帽子",
        "text": "orange_hat"
      },
      {
        "label": "ピンク 帽子",
        "text": "pink_hat"
      },
      {
        "label": "紫 帽子",
        "text": "purple_hat"
      },
      {
        "label": "赤 帽子",
        "text": "red_hat"
      },
      {
        "label": "白 帽子",
        "text": "white_hat"
      },
      {
        "label": "黄 帽子",
        "text": "yellow_hat"
      },
      {
        "label": "baseball cap",
        "text": "baseball_cap"
      },
      {
        "label": "budenovka",
        "text": "budenovka"
      },
      {
        "label": "deerstalker",
        "text": "deerstalker"
      },
      {
        "label": "dianzi",
        "text": "dianzi"
      },
      {
        "label": "field cap",
        "text": "field_cap"
      },
      {
        "label": "kepi",
        "text": "kepi"
      },
      {
        "label": "m43 field cap",
        "text": "m43_field_cap"
      },
      {
        "label": "mao cap",
        "text": "mao_cap"
      },
      {
        "label": "newsboy cap",
        "text": "newsboy_cap"
      },
      {
        "label": "peaked cap",
        "text": "peaked_cap"
      },
      {
        "label": "rogatywka",
        "text": "rogatywka"
      },
      {
        "label": "shako cap",
        "text": "shako_cap"
      },
      {
        "label": "bicorne",
        "text": "bicorne"
      },
      {
        "label": "boater 帽子",
        "text": "boater_hat"
      },
      {
        "label": "boonie 帽子",
        "text": "boonie_hat"
      },
      {
        "label": "bowler 帽子",
        "text": "bowler_hat"
      },
      {
        "label": "bucket 帽子",
        "text": "bucket_hat"
      },
      {
        "label": "campaign 帽子",
        "text": "campaign_hat"
      },
      {
        "label": "cavalier 帽子",
        "text": "cavalier_hat"
      },
      {
        "label": "cloche 帽子",
        "text": "cloche_hat"
      },
      {
        "label": "cowboy 帽子",
        "text": "cowboy_hat"
      },
      {
        "label": "straw 帽子",
        "text": "straw_hat"
      },
      {
        "label": "fascinator",
        "text": "fascinator"
      },
      {
        "label": "fedora",
        "text": "fedora"
      },
      {
        "label": "female service cap",
        "text": "female_service_cap"
      },
      {
        "label": "flat cap",
        "text": "flat_cap"
      },
      {
        "label": "gat (帽子)",
        "text": "gat_(hat)"
      },
      {
        "label": "jingasa",
        "text": "jingasa"
      },
      {
        "label": "mob cap",
        "text": "mob_cap"
      },
      {
        "label": "picture 帽子",
        "text": "picture_hat"
      },
      {
        "label": "pirate 帽子",
        "text": "pirate_hat"
      },
      {
        "label": "pith helmet",
        "text": "pith_helmet"
      },
      {
        "label": "porkpie 帽子",
        "text": "porkpie_hat"
      },
      {
        "label": "shampoo 帽子",
        "text": "shampoo_hat"
      },
      {
        "label": "sombrero",
        "text": "sombrero"
      },
      {
        "label": "sun 帽子",
        "text": "sun_hat"
      },
      {
        "label": "top 帽子",
        "text": "top_hat"
      },
      {
        "label": "tricorne",
        "text": "tricorne"
      },
      {
        "label": "trilby",
        "text": "trilby"
      },
      {
        "label": "tulip 帽子",
        "text": "tulip_hat"
      },
      {
        "label": "witch 帽子",
        "text": "witch_hat"
      },
      {
        "label": "wizard 帽子",
        "text": "wizard_hat"
      },
      {
        "label": "ayam 帽子",
        "text": "ayam_hat"
      },
      {
        "label": "bashlik",
        "text": "bashlik"
      },
      {
        "label": "beanie",
        "text": "beanie"
      },
      {
        "label": "beret",
        "text": "beret"
      },
      {
        "label": "chef 帽子",
        "text": "chef_hat"
      },
      {
        "label": "coif",
        "text": "coif"
      },
      {
        "label": "dixie cup 帽子",
        "text": "dixie_cup_hat"
      },
      {
        "label": "donald duck sailor 帽子",
        "text": "donald_duck_sailor_hat"
      },
      {
        "label": "dunce cap",
        "text": "dunce_cap"
      },
      {
        "label": "fez 帽子",
        "text": "fez_hat"
      },
      {
        "label": "flight attendant 帽子",
        "text": "flight_attendant_hat"
      },
      {
        "label": "fur 帽子",
        "text": "fur_hat"
      },
      {
        "label": "garrison cap",
        "text": "garrison_cap"
      },
      {
        "label": "hennin",
        "text": "hennin"
      },
      {
        "label": "kippah",
        "text": "kippah"
      },
      {
        "label": "mian guan",
        "text": "mian_guan"
      },
      {
        "label": "mitre",
        "text": "mitre"
      },
      {
        "label": "mortarboard",
        "text": "mortarboard"
      },
      {
        "label": "nightcap",
        "text": "nightcap"
      },
      {
        "label": "nurse cap",
        "text": "nurse_cap"
      },
      {
        "label": "party 帽子",
        "text": "party_hat"
      },
      {
        "label": "papakha",
        "text": "papakha"
      },
      {
        "label": "pillbox 帽子",
        "text": "pillbox_hat"
      },
      {
        "label": "qingdai guanmao",
        "text": "qingdai_guanmao"
      },
      {
        "label": "guapi mao",
        "text": "guapi_mao"
      },
      {
        "label": "sailor 帽子",
        "text": "sailor_hat"
      },
      {
        "label": "sajkaca",
        "text": "sajkaca"
      },
      {
        "label": "santa 帽子",
        "text": "santa_hat"
      },
      {
        "label": "songkok",
        "text": "songkok"
      },
      {
        "label": "tam o' shanter",
        "text": "tam_o'_shanter"
      },
      {
        "label": "tate eboshi",
        "text": "tate_eboshi"
      },
      {
        "label": "tengai (帽子)",
        "text": "tengai_(hat)"
      },
      {
        "label": "tokin 帽子",
        "text": "tokin_hat"
      },
      {
        "label": "tsunokakushi",
        "text": "tsunokakushi"
      },
      {
        "label": "xiezhi guan",
        "text": "xiezhi_guan"
      },
      {
        "label": "adrian helmet",
        "text": "adrian_helmet"
      },
      {
        "label": "altyn helmet",
        "text": "altyn_helmet"
      },
      {
        "label": "american football helmet",
        "text": "american_football_helmet"
      },
      {
        "label": "animal ear helmet",
        "text": "animal_ear_helmet"
      },
      {
        "label": "baseball helmet",
        "text": "baseball_helmet"
      },
      {
        "label": "bicycle helmet",
        "text": "bicycle_helmet"
      },
      {
        "label": "brodie helmet",
        "text": "brodie_helmet"
      },
      {
        "label": "diving helmet",
        "text": "diving_helmet"
      },
      {
        "label": "dragoon helmet",
        "text": "dragoon_helmet"
      },
      {
        "label": "fishbowl helmet",
        "text": "fishbowl_helmet"
      },
      {
        "label": "hard 帽子",
        "text": "hard_hat"
      },
      {
        "label": "headlamp",
        "text": "headlamp"
      },
      {
        "label": "helm",
        "text": "helm"
      },
      {
        "label": "horned helmet",
        "text": "horned_helmet"
      },
      {
        "label": "kabuto (helmet)",
        "text": "kabuto_(helmet)"
      },
      {
        "label": "kettle helm",
        "text": "kettle_helm"
      },
      {
        "label": "m1 helmet",
        "text": "m1_helmet"
      },
      {
        "label": "motorcycle helmet",
        "text": "motorcycle_helmet"
      },
      {
        "label": "pickelhaube",
        "text": "pickelhaube"
      },
      {
        "label": "pilot helmet",
        "text": "pilot_helmet"
      },
      {
        "label": "pith helmet",
        "text": "pith_helmet"
      },
      {
        "label": "sallet",
        "text": "sallet"
      },
      {
        "label": "space helmet",
        "text": "space_helmet"
      },
      {
        "label": "stahlhelm",
        "text": "stahlhelm"
      },
      {
        "label": "tank helmet",
        "text": "tank_helmet"
      },
      {
        "label": "winged helmet",
        "text": "winged_helmet"
      },
      {
        "label": "aviator cap",
        "text": "aviator_cap"
      },
      {
        "label": "balaclava",
        "text": "balaclava"
      },
      {
        "label": "bandana",
        "text": "bandana"
      },
      {
        "label": "bonnet",
        "text": "bonnet"
      },
      {
        "label": "dalachi (headドレス)",
        "text": "dalachi_(headdress)"
      },
      {
        "label": "futou",
        "text": "futou"
      },
      {
        "label": "headスカーフ",
        "text": "headscarf"
      },
      {
        "label": "hijab",
        "text": "hijab"
      },
      {
        "label": "jester cap",
        "text": "jester_cap"
      },
      {
        "label": "jin (headwear)",
        "text": "jin_(headwear)"
      },
      {
        "label": "keffiyeh",
        "text": "keffiyeh"
      },
      {
        "label": "object on head",
        "text": "object_on_head"
      },
      {
        "label": "okosozukin",
        "text": "okosozukin"
      },
      {
        "label": "shower cap",
        "text": "shower_cap"
      },
      {
        "label": "shufa guan",
        "text": "shufa_guan"
      },
      {
        "label": "tenugui",
        "text": "tenugui"
      },
      {
        "label": "turban",
        "text": "turban"
      },
      {
        "label": "visor cap",
        "text": "visor_cap"
      },
      {
        "label": "veil",
        "text": "veil"
      },
      {
        "label": "zhuang 帽子",
        "text": "zhuang_hat"
      },
      {
        "label": "animal 帽子",
        "text": "animal_hat"
      },
      {
        "label": "eggshell 帽子",
        "text": "eggshell_hat"
      },
      {
        "label": "pumpkin 帽子",
        "text": "pumpkin_hat"
      },
      {
        "label": "adjusting headwear",
        "text": "adjusting_headwear"
      },
      {
        "label": "backwards 帽子",
        "text": "backwards_hat"
      },
      {
        "label": "hand on headwear",
        "text": "hand_on_headwear"
      },
      {
        "label": "帽子 basket",
        "text": "hat_basket"
      },
      {
        "label": "帽子 loss",
        "text": "hat_loss"
      },
      {
        "label": "帽子 on chest",
        "text": "hat_on_chest"
      },
      {
        "label": "帽子 over 目",
        "text": "hat_over_eyes"
      },
      {
        "label": "帽子 over one eye",
        "text": "hat_over_one_eye"
      },
      {
        "label": "帽子 tip",
        "text": "hat_tip"
      },
      {
        "label": "holding unworn 帽子",
        "text": "holding_unworn_hat"
      },
      {
        "label": "holding unworn helmet",
        "text": "holding_unworn_helmet"
      },
      {
        "label": "missing headwear",
        "text": "missing_headwear"
      },
      {
        "label": "putting on headwear",
        "text": "putting_on_headwear"
      },
      {
        "label": "removing helmet",
        "text": "removing_helmet"
      },
      {
        "label": "tilted headwear",
        "text": "tilted_headwear"
      },
      {
        "label": "torn 帽子",
        "text": "torn_hat"
      },
      {
        "label": "unworn 帽子",
        "text": "unworn_hat"
      },
      {
        "label": "unworn headwear",
        "text": "unworn_headwear"
      },
      {
        "label": "unworn helmet",
        "text": "unworn_helmet"
      },
      {
        "label": "chinstrap",
        "text": "chinstrap"
      },
      {
        "label": "帽子 bow",
        "text": "hat_bow"
      },
      {
        "label": "帽子 feather",
        "text": "hat_feather"
      },
      {
        "label": "帽子 flower",
        "text": "hat_flower"
      },
      {
        "label": "帽子 ornament",
        "text": "hat_ornament"
      },
      {
        "label": "帽子 リボン",
        "text": "hat_ribbon"
      },
      {
        "label": "帽子 with ears",
        "text": "hat_with_ears"
      },
      {
        "label": "lappet",
        "text": "lappet"
      },
      {
        "label": "plume",
        "text": "plume"
      }
    ]
  },
  {
    "name": "足の装具",
    "tags": [
      {
        "label": "ソックス",
        "base": "socks",
        "clothing": true
      },
      {
        "label": "ニーソックス",
        "base": "kneehighs",
        "clothing": true
      },
      {
        "label": "over-ニーソックス",
        "text": "over-kneehighs"
      },
      {
        "label": "サイハイソックス",
        "base": "thighhighs",
        "clothing": true
      },
      {
        "label": "hiphighs",
        "text": "hiphighs"
      },
      {
        "label": "pantyhose",
        "text": "pantyhose"
      },
      {
        "label": "レギンス",
        "base": "leggings",
        "clothing": true
      },
      {
        "label": "gradient legwear",
        "text": "gradient_legwear"
      },
      {
        "label": "multicolo赤 legwear",
        "text": "multicolored legwear"
      },
      {
        "label": "two-tone legwear",
        "text": "two-tone_legwear"
      },
      {
        "label": "american flag legwear",
        "text": "american_flag_legwear"
      },
      {
        "label": "camouflage legwear",
        "text": "camouflage_legwear"
      },
      {
        "label": "checke赤 legwear",
        "text": "checkered_legwear"
      },
      {
        "label": "diagonal-striped legwear",
        "text": "diagonal-striped_legwear"
      },
      {
        "label": "gingham legwear",
        "text": "gingham_legwear"
      },
      {
        "label": "polka dot legwear",
        "text": "polka_dot_legwear"
      },
      {
        "label": "rainbow legwear",
        "text": "rainbow_legwear"
      },
      {
        "label": "aran legwear",
        "text": "aran_legwear"
      },
      {
        "label": "armo赤 legwear",
        "text": "armored_legwear"
      },
      {
        "label": "bow legwear",
        "text": "bow_legwear"
      },
      {
        "label": "cross-laced legwear",
        "text": "cross-laced_legwear"
      },
      {
        "label": "fishnet legwear",
        "text": "fishnet_legwear"
      },
      {
        "label": "fluffy legwear",
        "text": "fluffy_legwear"
      },
      {
        "label": "knit legwear",
        "text": "knit_legwear"
      },
      {
        "label": "lace legwear",
        "text": "lace_legwear"
      },
      {
        "label": "lace-up legwear",
        "text": "lace-up_legwear"
      },
      {
        "label": "lace-trimmed legwear",
        "text": "lace-trimmed_legwear"
      },
      {
        "label": "latex legwear",
        "text": "latex_legwear"
      },
      {
        "label": "legwear bell",
        "text": "legwear_bell"
      },
      {
        "label": "o-ring legwear",
        "text": "o-ring_legwear"
      },
      {
        "label": "ribbed legwear",
        "text": "ribbed_legwear"
      },
      {
        "label": "seamed legwear",
        "text": "seamed_legwear"
      },
      {
        "label": "see-through legwear",
        "text": "see-through_legwear"
      },
      {
        "label": "shiny legwear",
        "text": "shiny_legwear"
      },
      {
        "label": "side-tie legwear",
        "text": "side-tie_legwear"
      },
      {
        "label": "spiked legwear",
        "text": "spiked_legwear"
      },
      {
        "label": "studded legwear",
        "text": "studded_legwear"
      },
      {
        "label": "toeless legwear",
        "text": "toeless_legwear"
      },
      {
        "label": "zipper legwear",
        "text": "zipper_legwear"
      },
      {
        "label": "adjusting legwear",
        "text": "adjusting_legwear"
      },
      {
        "label": "holding legwear",
        "text": "holding_legwear"
      },
      {
        "label": "pulling off legwear",
        "text": "pulling_off_legwear"
      },
      {
        "label": "putting on legwear",
        "text": "putting_on_legwear"
      },
      {
        "label": "removing legwear",
        "text": "removing_legwear"
      },
      {
        "label": "alternate legwear",
        "text": "alternate_legwear"
      },
      {
        "label": "uneven legwear",
        "text": "uneven_legwear"
      },
      {
        "label": "dirty legwear",
        "text": "dirty_legwear"
      },
      {
        "label": "in legwear",
        "text": "in_legwear"
      },
      {
        "label": "laye赤 legwear",
        "text": "layered_legwear"
      },
      {
        "label": "pantyhose under ショートパンツ",
        "text": "pantyhose_under_shorts"
      },
      {
        "label": "mismatched legwear",
        "text": "mismatched_legwear"
      },
      {
        "label": "missing legwear",
        "text": "missing_legwear"
      },
      {
        "label": "torn legwear",
        "text": "torn_legwear"
      }
    ]
  },
  {
    "name": "マスク",
    "tags": [
      {
        "label": "beauty mask",
        "text": "beauty_mask"
      },
      {
        "label": "bondage mask",
        "text": "bondage_mask"
      },
      {
        "label": "catcher's mask",
        "text": "catcher's_mask"
      },
      {
        "label": "carnival mask",
        "text": "carnival_mask"
      },
      {
        "label": "character mask",
        "text": "character_mask"
      },
      {
        "label": "clown mask",
        "text": "clown_mask"
      },
      {
        "label": "gas mask",
        "text": "gas_mask"
      },
      {
        "label": "ghost mask",
        "text": "ghost_mask"
      },
      {
        "label": "guy fawkes mask",
        "text": "guy_fawkes_mask"
      },
      {
        "label": "hockey mask",
        "text": "hockey_mask"
      },
      {
        "label": "hollow mask",
        "text": "hollow_mask"
      },
      {
        "label": "horned mask",
        "text": "horned_mask"
      },
      {
        "label": "hyottoko mask",
        "text": "hyottoko_mask"
      },
      {
        "label": "kendo mask",
        "text": "kendo_mask"
      },
      {
        "label": "luchador mask",
        "text": "luchador_mask"
      },
      {
        "label": "masquerade mask",
        "text": "masquerade_mask"
      },
      {
        "label": "noh mask",
        "text": "noh_mask"
      },
      {
        "label": "oxygen mask",
        "text": "oxygen_mask"
      },
      {
        "label": "plague doctor mask",
        "text": "plague_doctor_mask"
      },
      {
        "label": "pointed mask",
        "text": "pointed_mask"
      },
      {
        "label": "pumpkin mask",
        "text": "pumpkin_mask"
      },
      {
        "label": "respirator",
        "text": "respirator"
      },
      {
        "label": "santa mask",
        "text": "santa_mask"
      },
      {
        "label": "skull mask",
        "text": "skull_mask"
      },
      {
        "label": "sleep mask",
        "text": "sleep_mask"
      },
      {
        "label": "spiked mask",
        "text": "spiked_mask"
      },
      {
        "label": "studded mask",
        "text": "studded_mask"
      },
      {
        "label": "welding mask",
        "text": "welding_mask"
      },
      {
        "label": "wrestling mask",
        "text": "wrestling_mask"
      },
      {
        "label": "alligator mask",
        "text": "alligator_mask"
      },
      {
        "label": "bat mask",
        "text": "bat_mask"
      },
      {
        "label": "bear mask",
        "text": "bear_mask"
      },
      {
        "label": "bird mask",
        "text": "bird_mask"
      },
      {
        "label": "boar mask",
        "text": "boar_mask"
      },
      {
        "label": "butterfly mask",
        "text": "butterfly_mask"
      },
      {
        "label": "cat mask",
        "text": "cat_mask"
      },
      {
        "label": "cow mask",
        "text": "cow_mask"
      },
      {
        "label": "dog mask",
        "text": "dog_mask"
      },
      {
        "label": "fish mask",
        "text": "fish_mask"
      },
      {
        "label": "fox mask",
        "text": "fox_mask"
      },
      {
        "label": "frog mask",
        "text": "frog_mask"
      },
      {
        "label": "giraffe mask",
        "text": "giraffe_mask"
      },
      {
        "label": "gorilla mask",
        "text": "gorilla_mask"
      },
      {
        "label": "horse mask",
        "text": "horse_mask"
      },
      {
        "label": "lion mask",
        "text": "lion_mask"
      },
      {
        "label": "monkey mask",
        "text": "monkey_mask"
      },
      {
        "label": "mouse mask",
        "text": "mouse_mask"
      },
      {
        "label": "panda mask",
        "text": "panda_mask"
      },
      {
        "label": "pig mask",
        "text": "pig_mask"
      },
      {
        "label": "rabbit mask",
        "text": "rabbit_mask"
      },
      {
        "label": "raccoon mask",
        "text": "raccoon_mask"
      },
      {
        "label": "snake mask",
        "text": "snake_mask"
      },
      {
        "label": "weasel mask",
        "text": "weasel_mask"
      },
      {
        "label": "wolf mask",
        "text": "wolf_mask"
      },
      {
        "label": "zeブラ mask",
        "text": "zebra_mask"
      },
      {
        "label": "adjusting mask",
        "text": "adjusting_mask"
      },
      {
        "label": "blood on mask",
        "text": "blood_on_mask"
      },
      {
        "label": "cum on mask",
        "text": "cum_on_mask"
      },
      {
        "label": "eyebrows visible through mask",
        "text": "eyebrows_visible_through_mask"
      },
      {
        "label": "facial 髪 through mask",
        "text": "facial_hair_through_mask"
      },
      {
        "label": "fellatio under mask",
        "text": "fellatio_under_mask"
      },
      {
        "label": "gag under mask",
        "text": "gag_under_mask"
      },
      {
        "label": "hand on mask",
        "text": "hand_on_mask"
      },
      {
        "label": "holding mask",
        "text": "holding_mask"
      },
      {
        "label": "kissing through mask",
        "text": "kissing_through_mask"
      },
      {
        "label": "masked",
        "text": "masked"
      },
      {
        "label": "mask ビキニ",
        "text": "mask_bikini"
      },
      {
        "label": "mask around neck",
        "text": "mask_around_neck"
      },
      {
        "label": "mask around one ear",
        "text": "mask_around_one_ear"
      },
      {
        "label": "mask on crotch",
        "text": "mask_on_crotch"
      },
      {
        "label": "mask on belt",
        "text": "mask_on_belt"
      },
      {
        "label": "mask on 帽子",
        "text": "mask_on_hat"
      },
      {
        "label": "mask on head",
        "text": "mask_on_head"
      },
      {
        "label": "mask on shoulder",
        "text": "mask_on_shoulder"
      },
      {
        "label": "mask over one eye",
        "text": "mask_over_one_eye"
      },
      {
        "label": "mask lift",
        "text": "mask_lift"
      },
      {
        "label": "mask pull",
        "text": "mask_pull"
      },
      {
        "label": "penis under mask",
        "text": "penis_under_mask"
      },
      {
        "label": "putting on mask",
        "text": "putting_on_mask"
      },
      {
        "label": "removing mask",
        "text": "removing_mask"
      },
      {
        "label": "unmasking",
        "text": "unmasking"
      },
      {
        "label": "unworn mask",
        "text": "unworn_mask"
      },
      {
        "label": "アクア mask",
        "text": "aqua_mask"
      },
      {
        "label": "黒 mask",
        "text": "black_mask"
      },
      {
        "label": "青 mask",
        "text": "blue_mask"
      },
      {
        "label": "茶 mask",
        "text": "brown_mask"
      },
      {
        "label": "緑 mask",
        "text": "green_mask"
      },
      {
        "label": "灰 mask",
        "text": "grey_mask"
      },
      {
        "label": "橙 mask",
        "text": "orange_mask"
      },
      {
        "label": "ピンク mask",
        "text": "pink_mask"
      },
      {
        "label": "紫 mask",
        "text": "purple_mask"
      },
      {
        "label": "赤 mask",
        "text": "red_mask"
      },
      {
        "label": "白 mask",
        "text": "white_mask"
      },
      {
        "label": "黄 mask",
        "text": "yellow_mask"
      },
      {
        "label": "alternate mask",
        "text": "alternate_mask"
      },
      {
        "label": "asymmetrical mask",
        "text": "asymmetrical_mask"
      },
      {
        "label": "broken mask",
        "text": "broken_mask"
      },
      {
        "label": "dirty mask",
        "text": "dirty_mask"
      },
      {
        "label": "glowing mask",
        "text": "glowing_mask"
      },
      {
        "label": "no mask",
        "text": "no_mask"
      },
      {
        "label": "see-through mask",
        "text": "see-through_mask"
      },
      {
        "label": "torn mask",
        "text": "torn_mask"
      },
      {
        "label": "mouth mask",
        "text": "mouth_mask"
      }
    ]
  },
  {
    "name": "性的服装",
    "tags": [
      {
        "label": "lingerie",
        "text": "lingerie"
      },
      {
        "label": "male underwear",
        "text": "male_underwear"
      },
      {
        "label": "armbinder",
        "text": "armbinder"
      },
      {
        "label": "blindfold",
        "text": "blindfold"
      },
      {
        "label": "bitchsuit",
        "text": "bitchsuit"
      },
      {
        "label": "体suit",
        "base": "bodysuit",
        "clothing": true
      },
      {
        "label": "bondage mittens",
        "text": "bondage_mittens"
      },
      {
        "label": "bondage outfit",
        "text": "bondage_outfit"
      },
      {
        "label": "chastity belt",
        "text": "chastity_belt"
      },
      {
        "label": "chastity cage",
        "text": "chastity_cage"
      },
      {
        "label": "collar",
        "text": "collar"
      },
      {
        "label": "cuffs",
        "text": "cuffs"
      },
      {
        "label": "gag",
        "text": "gag"
      },
      {
        "label": "gimp mask",
        "text": "gimp_mask"
      },
      {
        "label": "gimp suit",
        "text": "gimp_suit"
      },
      {
        "label": "latex",
        "text": "latex"
      },
      {
        "label": "nose hook",
        "text": "nose_hook"
      },
      {
        "label": "お尻 cutout",
        "text": "ass_cutout"
      },
      {
        "label": "breast cutouts",
        "text": "breast_cutouts"
      },
      {
        "label": "crotchless",
        "text": "crotchless"
      },
      {
        "label": "revealing clothes",
        "text": "revealing_clothes"
      },
      {
        "label": "reverse outfit",
        "text": "reverse_outfit"
      }
    ]
  },
  {
    "name": "袖",
    "tags": [
      {
        "label": "アクア sleeves",
        "text": "aqua_sleeves"
      },
      {
        "label": "黒 sleeves",
        "text": "black_sleeves"
      },
      {
        "label": "青 sleeves",
        "text": "blue_sleeves"
      },
      {
        "label": "茶 sleeves",
        "text": "brown_sleeves"
      },
      {
        "label": "緑 sleeves",
        "text": "green_sleeves"
      },
      {
        "label": "灰 sleeves",
        "text": "grey_sleeves"
      },
      {
        "label": "橙 sleeves",
        "text": "orange_sleeves"
      },
      {
        "label": "ピンク sleeves",
        "text": "pink_sleeves"
      },
      {
        "label": "紫 sleeves",
        "text": "purple_sleeves"
      },
      {
        "label": "赤 sleeves",
        "text": "red_sleeves"
      },
      {
        "label": "白 sleeves",
        "text": "white_sleeves"
      },
      {
        "label": "黄 sleeves",
        "text": "yellow_sleeves"
      },
      {
        "label": "short sleeves",
        "text": "short_sleeves"
      },
      {
        "label": "short over long sleeves",
        "text": "short_over_long_sleeves"
      },
      {
        "label": "three-quarter sleeves",
        "text": "three-quarter_sleeves"
      },
      {
        "label": "long sleeves",
        "text": "long_sleeves"
      },
      {
        "label": "uneven sleeves",
        "text": "uneven_sleeves"
      },
      {
        "label": "bell sleeves",
        "text": "bell_sleeves"
      },
      {
        "label": "compression sleeve",
        "text": "compression_sleeve"
      },
      {
        "label": "cross-laced sleeves",
        "text": "cross-laced_sleeves"
      },
      {
        "label": "elbow sleeve",
        "text": "elbow_sleeve"
      },
      {
        "label": "fishnet sleeves",
        "text": "fishnet_sleeves"
      },
      {
        "label": "furisode sleeves",
        "text": "furisode_sleeves"
      },
      {
        "label": "juliet sleeves",
        "text": "juliet_sleeves"
      },
      {
        "label": "laye赤 sleeves",
        "text": "layered_sleeves"
      },
      {
        "label": "mismatched sleeves",
        "text": "mismatched_sleeves"
      },
      {
        "label": "paw sleeves",
        "text": "paw_sleeves"
      },
      {
        "label": "puff and slash sleeves",
        "text": "puff_and_slash_sleeves"
      },
      {
        "label": "puffy sleeves",
        "text": "puffy_sleeves"
      },
      {
        "label": "raglan sleeves",
        "text": "raglan_sleeves"
      },
      {
        "label": "thumb hole sleeves",
        "text": "thumb_hole_sleeves"
      },
      {
        "label": "torn sleeves",
        "text": "torn_sleeves"
      },
      {
        "label": "wide sleeves",
        "text": "wide_sleeves"
      },
      {
        "label": "arm out of sleeve",
        "text": "arm_out_of_sleeve"
      },
      {
        "label": "手 in opposite sleeves",
        "text": "hands_in_opposite_sleeves"
      },
      {
        "label": "pinching sleeves",
        "text": "pinching_sleeves"
      },
      {
        "label": "rolling sleeves up",
        "text": "rolling_sleeves_up"
      },
      {
        "label": "grabbing another's sleeve",
        "text": "grabbing_another's_sleeve"
      },
      {
        "label": "sleeveless ドレス",
        "text": "sleeveless_dress"
      },
      {
        "label": "sleeveless duster",
        "text": "sleeveless_duster"
      },
      {
        "label": "sleeveless パーカー",
        "text": "sleeveless_hoodie"
      },
      {
        "label": "sleeveless ジャケット",
        "text": "sleeveless_jacket"
      },
      {
        "label": "sleeveless kimono",
        "text": "sleeveless_kimono"
      },
      {
        "label": "sleeveless シャツ",
        "text": "sleeveless_shirt"
      },
      {
        "label": "sleeveless セーター",
        "text": "sleeveless_sweater"
      },
      {
        "label": "sleeveless turtleneck",
        "text": "sleeveless_turtleneck"
      },
      {
        "label": "vest",
        "base": "vest",
        "clothing": true
      },
      {
        "label": "sleeved leotard",
        "text": "sleeved_leotard"
      }
    ]
  },
  {
    "name": "水着",
    "tags": [
      {
        "label": "ビキニ",
        "base": "bikini",
        "clothing": true
      },
      {
        "label": "rash guard",
        "text": "rash_guard"
      },
      {
        "label": "old-fashioned 水着",
        "text": "old-fashioned_swimsuit"
      },
      {
        "label": "ワンピース水着",
        "base": "one-piece_swimsuit",
        "clothing": true
      },
      {
        "label": "slingshot 水着",
        "text": "slingshot_swimsuit"
      },
      {
        "label": "bow 水着",
        "text": "bow_swimsuit"
      },
      {
        "label": "frilled ワンピース水着",
        "text": "frilled_one-piece_swimsuit"
      },
      {
        "label": "frilled ビキニ",
        "text": "frilled_bikini"
      },
      {
        "label": "highleg ワンピース水着",
        "text": "highleg_one-piece_swimsuit"
      },
      {
        "label": "highleg ビキニ",
        "text": "highleg_bikini"
      },
      {
        "label": "polka dot 水着",
        "text": "polka_dot_swimsuit"
      },
      {
        "label": "polka dot ビキニ",
        "text": "polka_dot_bikini"
      },
      {
        "label": "striped ワンピース水着",
        "text": "striped_one-piece_swimsuit"
      },
      {
        "label": "striped ビキニ",
        "text": "striped_bikini"
      },
      {
        "label": "g-string",
        "text": "g-string"
      },
      {
        "label": "thong",
        "text": "thong"
      },
      {
        "label": "jammers",
        "text": "jammers"
      },
      {
        "label": "足kin",
        "text": "legskin"
      },
      {
        "label": "swim briefs",
        "text": "swim_briefs"
      },
      {
        "label": "swim trunks",
        "text": "swim_trunks"
      },
      {
        "label": "loincloth",
        "text": "loincloth"
      },
      {
        "label": "fundoshi",
        "text": "fundoshi"
      },
      {
        "label": "adjusting 水着",
        "text": "adjusting_swimsuit"
      },
      {
        "label": "ビキニ top lift",
        "text": "bikini_top_lift"
      },
      {
        "label": "ビキニ bottom only",
        "text": "bikini_bottom_only"
      },
      {
        "label": "ビキニ top only",
        "text": "bikini_top_only"
      },
      {
        "label": "hand under 水着",
        "text": "hand_under_swimsuit"
      },
      {
        "label": "impossible 水着",
        "text": "impossible_swimsuit"
      },
      {
        "label": "swim cap",
        "text": "swim_cap"
      },
      {
        "label": "水着 aside",
        "text": "swimsuit_aside"
      },
      {
        "label": "水着 costume",
        "text": "swimsuit_costume"
      },
      {
        "label": "ワンピース水着 pull",
        "text": "one-piece_swimsuit_pull"
      },
      {
        "label": "ビキニ bottom pull",
        "text": "bikini_bottom_pull"
      },
      {
        "label": "ビキニ top pull",
        "text": "bikini_top_pull"
      },
      {
        "label": "水着 under clothes",
        "text": "swimsuit_under_clothes"
      },
      {
        "label": "torn 水着",
        "text": "torn_swimsuit"
      },
      {
        "label": "アクア ワンピース水着",
        "text": "aqua_one-piece_swimsuit"
      },
      {
        "label": "黒 ワンピース水着",
        "text": "black_one-piece_swimsuit"
      },
      {
        "label": "青 ワンピース水着",
        "text": "blue_one-piece_swimsuit"
      },
      {
        "label": "茶 ワンピース水着",
        "text": "brown_one-piece_swimsuit"
      },
      {
        "label": "緑 ワンピース水着",
        "text": "green_one-piece_swimsuit"
      },
      {
        "label": "灰 ワンピース水着",
        "text": "grey_one-piece_swimsuit"
      },
      {
        "label": "橙 ワンピース水着",
        "text": "orange_one-piece_swimsuit"
      },
      {
        "label": "ピンク ワンピース水着",
        "text": "pink_one-piece_swimsuit"
      },
      {
        "label": "赤 ワンピース水着",
        "text": "red_one-piece_swimsuit"
      },
      {
        "label": "紫 ワンピース水着",
        "text": "purple_one-piece_swimsuit"
      },
      {
        "label": "白 ワンピース水着",
        "text": "white_one-piece_swimsuit"
      },
      {
        "label": "黄 ワンピース水着",
        "text": "yellow_one-piece_swimsuit"
      },
      {
        "label": "金 ワンピース水着",
        "text": "gold_one-piece_swimsuit"
      },
      {
        "label": "銀 ワンピース水着",
        "text": "silver_one-piece_swimsuit"
      }
    ]
  },
  {
    "name": "眼鏡・アイウェア",
    "tags": [
      {
        "label": "アクア-framed eyewear",
        "text": "aqua-framed_eyewear"
      },
      {
        "label": "黒-framed eyewear",
        "text": "black-framed_eyewear"
      },
      {
        "label": "青-framed eyewear",
        "text": "blue-framed_eyewear"
      },
      {
        "label": "茶-framed eyewear",
        "text": "brown-framed_eyewear"
      },
      {
        "label": "緑-framed eyewear",
        "text": "green-framed_eyewear"
      },
      {
        "label": "灰-framed eyewear",
        "text": "grey-framed_eyewear"
      },
      {
        "label": "橙-framed eyewear",
        "text": "orange-framed_eyewear"
      },
      {
        "label": "ピンク-framed eyewear",
        "text": "pink-framed_eyewear"
      },
      {
        "label": "紫-framed eyewear",
        "text": "purple-framed_eyewear"
      },
      {
        "label": "赤-framed eyewear",
        "text": "red-framed_eyewear"
      },
      {
        "label": "白-framed eyewear",
        "text": "white-framed_eyewear"
      },
      {
        "label": "two-tone eyewear",
        "text": "two-tone_eyewear"
      },
      {
        "label": "黄-framed eyewear",
        "text": "yellow-framed_eyewear"
      },
      {
        "label": "アクア-tinted eyewear",
        "text": "aqua-tinted_eyewear"
      },
      {
        "label": "青-tinted eyewear",
        "text": "blue-tinted_eyewear"
      },
      {
        "label": "茶-tinted eyewear",
        "text": "brown-tinted_eyewear"
      },
      {
        "label": "gradient-tinted eyewear",
        "text": "gradient-tinted_eyewear"
      },
      {
        "label": "緑-tinted eyewear",
        "text": "green-tinted_eyewear"
      },
      {
        "label": "灰-tinted eyewear",
        "text": "grey-tinted_eyewear"
      },
      {
        "label": "multicolor-tinted eyewear",
        "text": "multicolor-tinted_eyewear"
      },
      {
        "label": "橙-tinted eyewear",
        "text": "orange-tinted_eyewear"
      },
      {
        "label": "ピンク-tinted eyewear",
        "text": "pink-tinted_eyewear"
      },
      {
        "label": "紫-tinted eyewear",
        "text": "purple-tinted_eyewear"
      },
      {
        "label": "赤-tinted eyewear",
        "text": "red-tinted_eyewear"
      },
      {
        "label": "黄-tinted eyewear",
        "text": "yellow-tinted_eyewear"
      },
      {
        "label": "animal-themed eyewear",
        "text": "animal-themed_eyewear"
      },
      {
        "label": "cat eye-framed eyewear",
        "text": "cat_eye-framed_eyewear"
      },
      {
        "label": "food-themed eyewear",
        "text": "food-themed_eyewear"
      },
      {
        "label": "heart-shaped eyewear",
        "text": "heart-shaped_eyewear"
      },
      {
        "label": "rectangular eyewear",
        "text": "rectangular_eyewear"
      },
      {
        "label": "rimless eyewear",
        "text": "rimless_eyewear"
      },
      {
        "label": "round eyewear",
        "text": "round_eyewear"
      },
      {
        "label": "semi-circular eyewear",
        "text": "semi-circular_eyewear"
      },
      {
        "label": "semi-rimless eyewear",
        "text": "semi-rimless_eyewear"
      },
      {
        "label": "teardrop-framed glお尻es",
        "text": "teardrop-framed_glasses"
      },
      {
        "label": "triangular eyewear",
        "text": "triangular_eyewear"
      },
      {
        "label": "tortoiseshell-framed eyewear",
        "text": "tortoiseshell-framed_eyewear"
      },
      {
        "label": "alternate eyewear",
        "text": "alternate_eyewear"
      },
      {
        "label": "adjusting eyewear",
        "text": "adjusting_eyewear"
      },
      {
        "label": "bespectacled",
        "text": "bespectacled"
      },
      {
        "label": "broken eyewear",
        "text": "broken_eyewear"
      },
      {
        "label": "cleaning eyewear",
        "text": "cleaning_eyewear"
      },
      {
        "label": "crooked eyewear",
        "text": "crooked_eyewear"
      },
      {
        "label": "cum on eyewear",
        "text": "cum_on_eyewear"
      },
      {
        "label": "eyewear around neck",
        "text": "eyewear_around_neck"
      },
      {
        "label": "eyewear around wrist",
        "text": "eyewear_around_wrist"
      },
      {
        "label": "eyewear on head",
        "text": "eyewear_on_head"
      },
      {
        "label": "eyewear on headwear",
        "text": "eyewear_on_headwear"
      },
      {
        "label": "eyewear strap",
        "text": "eyewear_strap"
      },
      {
        "label": "eyewear switch",
        "text": "eyewear_switch"
      },
      {
        "label": "eyewear view",
        "text": "eyewear_view"
      },
      {
        "label": "finger on eyewear",
        "text": "finger_on_eyewear"
      },
      {
        "label": "fogged glお尻es",
        "text": "fogged_glasses"
      },
      {
        "label": "hand on eyewear",
        "text": "hand_on_eyewear"
      },
      {
        "label": "looking over eyewear",
        "text": "looking_over_eyewear"
      },
      {
        "label": "no eyewear",
        "text": "no_eyewear"
      },
      {
        "label": "removing eyewear",
        "text": "removing_eyewear"
      },
      {
        "label": "unworn eyewear",
        "text": "unworn_eyewear"
      },
      {
        "label": "3d glお尻es",
        "text": "3d_glasses"
      },
      {
        "label": "aviator glお尻es",
        "text": "aviator_glasses"
      },
      {
        "label": "coke-bottle glお尻es",
        "text": "coke-bottle_glasses"
      },
      {
        "label": "diving mask",
        "text": "diving_mask"
      },
      {
        "label": "novelty glお尻es",
        "text": "novelty_glasses"
      },
      {
        "label": "aviator goggles",
        "text": "aviator_goggles"
      },
      {
        "label": "groucho glお尻es",
        "text": "groucho_glasses"
      },
      {
        "label": "lorgnette",
        "text": "lorgnette"
      },
      {
        "label": "opaque glお尻es",
        "text": "opaque_glasses"
      },
      {
        "label": "opera glお尻es",
        "text": "opera_glasses"
      },
      {
        "label": "pince-nez",
        "text": "pince-nez"
      },
      {
        "label": "safety glお尻es",
        "text": "safety_glasses"
      },
      {
        "label": "scouter",
        "text": "scouter"
      },
      {
        "label": "ski goggles",
        "text": "ski_goggles"
      },
      {
        "label": "x-ray glお尻es",
        "text": "x-ray_glasses"
      },
      {
        "label": "aviator sunglお尻es",
        "text": "aviator_sunglasses"
      },
      {
        "label": "kamina shades",
        "text": "kamina_shades"
      },
      {
        "label": "shutter shades",
        "text": "shutter_shades"
      },
      {
        "label": "simon shades",
        "text": "simon_shades"
      },
      {
        "label": "pixel sunglお尻es",
        "text": "pixel_sunglasses"
      }
    ]
  },
  {
    "name": "ファッションスタイル",
    "tags": [
      {
        "label": "ballet clお尻 clothes",
        "text": "ballet_class_clothes"
      },
      {
        "label": "biker clothes",
        "text": "biker_clothes"
      },
      {
        "label": "casual",
        "text": "casual"
      },
      {
        "label": "contemporary traditional clothes",
        "text": "contemporary_traditional_clothes"
      },
      {
        "label": "formal clothes",
        "text": "formal_clothes"
      },
      {
        "label": "preppy fashion",
        "text": "preppy_fashion"
      },
      {
        "label": "runway fashion",
        "text": "runway_fashion"
      },
      {
        "label": "sportswear",
        "text": "sportswear"
      },
      {
        "label": "winter clothes",
        "text": "winter_clothes"
      },
      {
        "label": "1910s fashion",
        "text": "1910s_fashion"
      },
      {
        "label": "1920s fashion",
        "text": "1920s_fashion"
      },
      {
        "label": "1930s fashion",
        "text": "1930s_fashion"
      },
      {
        "label": "1940s fashion",
        "text": "1940s_fashion"
      },
      {
        "label": "1950s fashion",
        "text": "1950s_fashion"
      },
      {
        "label": "1960s fashion",
        "text": "1960s_fashion"
      },
      {
        "label": "1970s fashion",
        "text": "1970s_fashion"
      },
      {
        "label": "1980s fashion",
        "text": "1980s_fashion"
      },
      {
        "label": "1990s fashion",
        "text": "1990s_fashion"
      },
      {
        "label": "y2k fashion",
        "text": "y2k_fashion"
      },
      {
        "label": "bousouzoku",
        "text": "bousouzoku"
      },
      {
        "label": "choco girl",
        "text": "choco_girl"
      },
      {
        "label": "cyber fashion",
        "text": "cyber_fashion"
      },
      {
        "label": "decora",
        "text": "decora"
      },
      {
        "label": "fairy kei",
        "text": "fairy_kei"
      },
      {
        "label": "french girly",
        "text": "french_girly"
      },
      {
        "label": "gothic punk",
        "text": "gothic_punk"
      },
      {
        "label": "gurokawa",
        "text": "gurokawa"
      },
      {
        "label": "hadeko",
        "text": "hadeko"
      },
      {
        "label": "heisei retro",
        "text": "heisei_retro"
      },
      {
        "label": "himekaji",
        "text": "himekaji"
      },
      {
        "label": "jersey maid",
        "text": "jersey_maid"
      },
      {
        "label": "jirai kei",
        "text": "jirai_kei"
      },
      {
        "label": "mori kei",
        "text": "mori_kei"
      },
      {
        "label": "ouji fashion",
        "text": "ouji_fashion"
      },
      {
        "label": "shinora",
        "text": "shinora"
      },
      {
        "label": "subcul jirai",
        "text": "subcul_jirai"
      },
      {
        "label": "tenshi kaiwai",
        "text": "tenshi_kaiwai"
      },
      {
        "label": "uchuu kei",
        "text": "uchuu_kei"
      },
      {
        "label": "visual kei",
        "text": "visual_kei"
      },
      {
        "label": "yami kawaii",
        "text": "yami_kawaii"
      },
      {
        "label": "yume kawaii",
        "text": "yume_kawaii"
      },
      {
        "label": "agejo gyaru",
        "text": "agejo_gyaru"
      },
      {
        "label": "amekaji gyaru",
        "text": "amekaji_gyaru"
      },
      {
        "label": "amesuku gyaru",
        "text": "amesuku_gyaru"
      },
      {
        "label": "ganguro",
        "text": "ganguro"
      },
      {
        "label": "gyaruo",
        "text": "gyaruo"
      },
      {
        "label": "hime gyaru",
        "text": "hime_gyaru"
      },
      {
        "label": "kogal",
        "text": "kogal"
      },
      {
        "label": "manba gyaru",
        "text": "manba_gyaru"
      },
      {
        "label": "onee gyaru",
        "text": "onee_gyaru"
      },
      {
        "label": "rokku gyaru",
        "text": "rokku_gyaru"
      },
      {
        "label": "tsuyome gyaru",
        "text": "tsuyome_gyaru"
      },
      {
        "label": "accurate lolita coord",
        "text": "accurate_lolita_coord"
      },
      {
        "label": "clお尻ic lolita",
        "text": "classic_lolita"
      },
      {
        "label": "country lolita",
        "text": "country_lolita"
      },
      {
        "label": "gothic lolita",
        "text": "gothic_lolita"
      },
      {
        "label": "hime lolita",
        "text": "hime_lolita"
      },
      {
        "label": "jo lolita",
        "text": "jo_lolita"
      },
      {
        "label": "military lolita",
        "text": "military_lolita"
      },
      {
        "label": "punk lolita",
        "text": "punk_lolita"
      },
      {
        "label": "qi lolita",
        "text": "qi_lolita"
      },
      {
        "label": "sweet lolita",
        "text": "sweet_lolita"
      },
      {
        "label": "viet lolita",
        "text": "viet_lolita"
      },
      {
        "label": "wa lolita",
        "text": "wa_lolita"
      },
      {
        "label": "goth fashion",
        "text": "goth_fashion"
      },
      {
        "label": "cybergoth",
        "text": "cybergoth"
      },
      {
        "label": "e-kid fashion",
        "text": "e-kid_fashion"
      },
      {
        "label": "emo fashion",
        "text": "emo_fashion"
      },
      {
        "label": "grunge (fashion)",
        "text": "grunge_(fashion)"
      },
      {
        "label": "military goth",
        "text": "military_goth"
      },
      {
        "label": "pastel goth",
        "text": "pastel_goth"
      },
      {
        "label": "perky goth",
        "text": "perky_goth"
      },
      {
        "label": "punk",
        "text": "punk"
      },
      {
        "label": "scene fashion",
        "text": "scene_fashion"
      },
      {
        "label": "trad goth",
        "text": "trad_goth"
      },
      {
        "label": "balletcore",
        "text": "balletcore"
      },
      {
        "label": "beatnik",
        "text": "beatnik"
      },
      {
        "label": "boho-chic",
        "text": "boho-chic"
      },
      {
        "label": "burlesque",
        "text": "burlesque"
      },
      {
        "label": "flapper girl",
        "text": "flapper_girl"
      },
      {
        "label": "greaser fashion",
        "text": "greaser_fashion"
      },
      {
        "label": "hip hop",
        "text": "hip_hop"
      },
      {
        "label": "hippie",
        "text": "hippie"
      },
      {
        "label": "hipster",
        "text": "hipster"
      },
      {
        "label": "mcbling",
        "text": "mcbling"
      },
      {
        "label": "mod fashion",
        "text": "mod_fashion"
      },
      {
        "label": "office siren",
        "text": "office_siren"
      },
      {
        "label": "raver",
        "text": "raver"
      },
      {
        "label": "rockabilly",
        "text": "rockabilly"
      },
      {
        "label": "steampunk",
        "text": "steampunk"
      },
      {
        "label": "街中wear",
        "text": "streetwear"
      },
      {
        "label": "techwear",
        "text": "techwear"
      },
      {
        "label": "twee fashion",
        "text": "twee_fashion"
      },
      {
        "label": "whimsy twee",
        "text": "whimsy_twee"
      },
      {
        "label": "aristocratic clothes",
        "text": "aristocratic_clothes"
      },
      {
        "label": "edwardian",
        "text": "edwardian"
      },
      {
        "label": "elizabethan",
        "text": "elizabethan"
      },
      {
        "label": "georgian era",
        "text": "georgian_era"
      },
      {
        "label": "neo-clお尻ical clothes",
        "text": "neo-classical_clothes"
      },
      {
        "label": "regency era",
        "text": "regency_era"
      },
      {
        "label": "renaissance clothes",
        "text": "renaissance_clothes"
      },
      {
        "label": "rococo movement",
        "text": "rococo_movement"
      },
      {
        "label": "romantic period",
        "text": "romantic_period"
      },
      {
        "label": "tudor",
        "text": "tudor"
      },
      {
        "label": "victorian",
        "text": "victorian"
      },
      {
        "label": "ancient egyptian clothes",
        "text": "ancient_egyptian_clothes"
      },
      {
        "label": "aztec clothes",
        "text": "aztec_clothes"
      },
      {
        "label": "dunhuang style",
        "text": "dunhuang_style"
      },
      {
        "label": "incan clothes",
        "text": "incan_clothes"
      },
      {
        "label": "jurchen clothes",
        "text": "jurchen_clothes"
      },
      {
        "label": "mayan clothes",
        "text": "mayan_clothes"
      },
      {
        "label": "sumerian clothes",
        "text": "sumerian_clothes"
      }
    ]
  },
  {
    "name": "メイク",
    "tags": [
      {
        "label": "lipstick",
        "text": "lipstick"
      },
      {
        "label": "lipgloss",
        "text": "lipgloss"
      },
      {
        "label": "rouge (makeup)",
        "text": "rouge_(makeup)"
      },
      {
        "label": "eyeliner",
        "text": "eyeliner"
      },
      {
        "label": "目hadow",
        "text": "eyeshadow"
      },
      {
        "label": "目hadow under eye",
        "text": "eyeshadow_under_eye"
      },
      {
        "label": "smokey 目hadow",
        "text": "smokey_eyeshadow"
      },
      {
        "label": "mascara",
        "text": "mascara"
      },
      {
        "label": "highlighter (makeup)",
        "text": "highlighter_(makeup)"
      },
      {
        "label": "bronzer",
        "text": "bronzer"
      },
      {
        "label": "glitter makeup",
        "text": "glitter_makeup"
      },
      {
        "label": "gyaru makeup",
        "text": "gyaru_makeup"
      },
      {
        "label": "app寝ている own makeup",
        "text": "applying_own_makeup"
      },
      {
        "label": "app寝ている another's makeup",
        "text": "applying_another's_makeup"
      },
      {
        "label": "lesbians doing makeup (meme)",
        "text": "lesbians_doing_makeup_(meme)"
      },
      {
        "label": "app寝ている lipstick",
        "text": "applying_lipstick"
      },
      {
        "label": "app寝ている rouge",
        "text": "applying_rouge"
      },
      {
        "label": "app寝ている lipgloss",
        "text": "applying_lipgloss"
      },
      {
        "label": "app寝ている eyeliner",
        "text": "applying_eyeliner"
      },
      {
        "label": "app寝ている 目hadow",
        "text": "applying_eyeshadow"
      },
      {
        "label": "app寝ている mascara",
        "text": "applying_mascara"
      },
      {
        "label": "lipstick mark on 髪",
        "text": "lipstick_mark_on_hair"
      },
      {
        "label": "lipstick mark on forehead",
        "text": "lipstick_mark_on_forehead"
      },
      {
        "label": "lipstick mark on 顔",
        "text": "lipstick_mark_on_face"
      },
      {
        "label": "lipstick mark on ear",
        "text": "lipstick_mark_on_ear"
      },
      {
        "label": "lipstick mark on another's lips",
        "text": "lipstick_mark_on_another's_lips"
      },
      {
        "label": "lipstick mark on lips",
        "text": "lipstick_mark_on_lips"
      },
      {
        "label": "lipstick mark on mouth",
        "text": "lipstick_mark_on_mouth"
      },
      {
        "label": "lipstick mark on neck",
        "text": "lipstick_mark_on_neck"
      },
      {
        "label": "lipstick mark on shoulder",
        "text": "lipstick_mark_on_shoulder"
      },
      {
        "label": "lipstick mark on armpit",
        "text": "lipstick_mark_on_armpit"
      },
      {
        "label": "lipstick mark on arm",
        "text": "lipstick_mark_on_arm"
      },
      {
        "label": "lipstick mark on hand",
        "text": "lipstick_mark_on_hand"
      },
      {
        "label": "lipstick mark on breast",
        "text": "lipstick_mark_on_breast"
      },
      {
        "label": "lipstick mark on chest",
        "text": "lipstick_mark_on_chest"
      },
      {
        "label": "lipstick mark on back",
        "text": "lipstick_mark_on_back"
      },
      {
        "label": "lipstick mark on stomach",
        "text": "lipstick_mark_on_stomach"
      },
      {
        "label": "lipstick mark on penis",
        "text": "lipstick_mark_on_penis"
      },
      {
        "label": "lipstick mark on testicles",
        "text": "lipstick_mark_on_testicles"
      },
      {
        "label": "lipstick mark on pussy",
        "text": "lipstick_mark_on_pussy"
      },
      {
        "label": "lipstick mark on anus",
        "text": "lipstick_mark_on_anus"
      },
      {
        "label": "lipstick mark on お尻",
        "text": "lipstick_mark_on_ass"
      },
      {
        "label": "lipstick mark on leg",
        "text": "lipstick_mark_on_leg"
      },
      {
        "label": "lipstick mark on foot",
        "text": "lipstick_mark_on_foot"
      },
      {
        "label": "lipstick mark on photo",
        "text": "lipstick_mark_on_photo"
      },
      {
        "label": "lipstick mark on clothes",
        "text": "lipstick_mark_on_clothes"
      },
      {
        "label": "lipstick mark on cup",
        "text": "lipstick_mark_on_cup"
      },
      {
        "label": "lipstick mark on cat",
        "text": "lipstick_mark_on_cat"
      },
      {
        "label": "lipstick mark on condom",
        "text": "lipstick_mark_on_condom"
      },
      {
        "label": "lipstick mark on dildo",
        "text": "lipstick_mark_on_dildo"
      },
      {
        "label": "lipstick mark on collarbone",
        "text": "lipstick_mark_on_collarbone"
      },
      {
        "label": "lipstick mark on phone",
        "text": "lipstick_mark_on_phone"
      },
      {
        "label": "lipstick mark on cigarette",
        "text": "lipstick_mark_on_cigarette"
      },
      {
        "label": "lipstick mark on background",
        "text": "lipstick_mark_on_background"
      },
      {
        "label": "lipstick tube",
        "text": "lipstick_tube"
      },
      {
        "label": "doe-foot applicator",
        "text": "doe-foot_applicator"
      },
      {
        "label": "makeup brush",
        "text": "makeup_brush"
      },
      {
        "label": "makeup sponge",
        "text": "makeup_sponge"
      },
      {
        "label": "powder puff",
        "text": "powder_puff"
      },
      {
        "label": "mascara wand",
        "text": "mascara_wand"
      },
      {
        "label": "eyelash curler",
        "text": "eyelash_curler"
      },
      {
        "label": "compact (cosmetics)",
        "text": "compact_(cosmetics)"
      },
      {
        "label": "hand mirror",
        "text": "hand_mirror"
      },
      {
        "label": "makeup palette",
        "text": "makeup_palette"
      },
      {
        "label": "vanity table",
        "text": "vanity_table"
      },
      {
        "label": "ドレスing room",
        "text": "dressing_room"
      },
      {
        "label": "marquee lights",
        "text": "marquee_lights"
      },
      {
        "label": "exploded cosmetics",
        "text": "exploded_cosmetics"
      },
      {
        "label": "赤 lips",
        "text": "red_lips"
      },
      {
        "label": "橙 lips",
        "text": "orange_lips"
      },
      {
        "label": "黄 lips",
        "text": "yellow_lips"
      },
      {
        "label": "緑 lips",
        "text": "green_lips"
      },
      {
        "label": "アクア lips",
        "text": "aqua_lips"
      },
      {
        "label": "青 lips",
        "text": "blue_lips"
      },
      {
        "label": "紫 lips",
        "text": "purple_lips"
      },
      {
        "label": "ピンク lips",
        "text": "pink_lips"
      },
      {
        "label": "白 lips",
        "text": "white_lips"
      },
      {
        "label": "灰 lips",
        "text": "grey_lips"
      },
      {
        "label": "黒 lips",
        "text": "black_lips"
      },
      {
        "label": "multicolo赤 lips",
        "text": "multicolored_lips"
      },
      {
        "label": "赤い目hadow",
        "text": "red_eyeshadow"
      },
      {
        "label": "橙 目hadow",
        "text": "orange_eyeshadow"
      },
      {
        "label": "黄 目hadow",
        "text": "yellow_eyeshadow"
      },
      {
        "label": "緑の目hadow",
        "text": "green_eyeshadow"
      },
      {
        "label": "アクア 目hadow",
        "text": "aqua_eyeshadow"
      },
      {
        "label": "青い目hadow",
        "text": "blue_eyeshadow"
      },
      {
        "label": "紫の目hadow",
        "text": "purple_eyeshadow"
      },
      {
        "label": "ピンク 目hadow",
        "text": "pink_eyeshadow"
      },
      {
        "label": "白 目hadow",
        "text": "white_eyeshadow"
      },
      {
        "label": "灰 目hadow",
        "text": "grey_eyeshadow"
      },
      {
        "label": "黒 目hadow",
        "text": "black_eyeshadow"
      },
      {
        "label": "multicolo赤い目hadow",
        "text": "multicolored_eyeshadow"
      },
      {
        "label": "colo赤 eyelashes",
        "text": "colored_eyelashes"
      },
      {
        "label": "lip balm",
        "text": "lip_balm"
      },
      {
        "label": "sticker on 顔",
        "text": "sticker_on_face"
      },
      {
        "label": "aegyo sal",
        "text": "aegyo_sal"
      },
      {
        "label": "hikimayu",
        "text": "hikimayu"
      },
      {
        "label": "髪 rollers",
        "text": "hair_rollers"
      },
      {
        "label": "nail polish",
        "text": "nail_polish"
      },
      {
        "label": "toenail polish",
        "text": "toenail_polish"
      },
      {
        "label": "顔paint",
        "text": "facepaint"
      },
      {
        "label": "顔 jewel",
        "text": "face_jewel"
      },
      {
        "label": "cosmetics",
        "text": "cosmetics"
      }
    ]
  },
  {
    "name": "隠す",
    "tags": [
      {
        "label": "clothes in front",
        "text": "clothes_in_front"
      },
      {
        "label": "covering privates",
        "text": "covering_privates"
      }
    ]
  },
  {
    "name": "裸体・露出",
    "tags": [
      {
        "label": "clothed female nude female",
        "text": "clothed_female_nude_female"
      },
      {
        "label": "clothed female nude male",
        "text": "clothed_female_nude_male"
      },
      {
        "label": "clothed male nude female",
        "text": "clothed_male_nude_female"
      },
      {
        "label": "clothed male nude male",
        "text": "clothed_male_nude_male"
      },
      {
        "label": "clothing aside",
        "text": "clothing_aside"
      },
      {
        "label": "clothes down",
        "text": "clothes_down"
      },
      {
        "label": "open clothes",
        "text": "open_clothes"
      },
      {
        "label": "revealing clothes",
        "text": "revealing_clothes"
      },
      {
        "label": "see-through clothes",
        "text": "see-through_clothes"
      },
      {
        "label": "unbuttoned",
        "text": "unbuttoned"
      },
      {
        "label": "unドレスing",
        "text": "undressing"
      },
      {
        "label": "untying",
        "text": "untying"
      },
      {
        "label": "unzipped",
        "text": "unzipped"
      },
      {
        "label": "unzipping",
        "text": "unzipping"
      },
      {
        "label": "ビキニ bottom aside",
        "text": "bikini_bottom_aside"
      },
      {
        "label": "ビキニ pull",
        "text": "bikini_pull"
      },
      {
        "label": "ケープ lift",
        "text": "cape_lift"
      },
      {
        "label": "lifting covers",
        "text": "lifting_covers"
      },
      {
        "label": "untied ビキニ bottom",
        "text": "untied_bikini_bottom"
      },
      {
        "label": "untied ビキニ top",
        "text": "untied_bikini_top"
      },
      {
        "label": "open ブラ",
        "text": "open_bra"
      },
      {
        "label": "open kimono",
        "text": "open_kimono"
      },
      {
        "label": "robe slip",
        "text": "robe_slip"
      },
      {
        "label": "strap lift",
        "text": "strap_lift"
      },
      {
        "label": "strap pull",
        "text": "strap_pull"
      },
      {
        "label": "strap slip",
        "text": "strap_slip"
      },
      {
        "label": "水着 aside",
        "text": "swimsuit_aside"
      },
      {
        "label": "ワンピース水着 pull",
        "text": "one-piece_swimsuit_pull"
      },
      {
        "label": "open towel",
        "text": "open_towel"
      },
      {
        "label": "towel slip",
        "text": "towel_slip"
      },
      {
        "label": "male underwear pull",
        "text": "male_underwear_pull"
      },
      {
        "label": "armpits",
        "text": "armpits"
      },
      {
        "label": "bare 腕",
        "text": "bare_arms"
      },
      {
        "label": "bare shoulders",
        "text": "bare_shoulders"
      },
      {
        "label": "off shoulder",
        "text": "off_shoulder"
      },
      {
        "label": "shoulder cutout",
        "text": "shoulder_cutout"
      },
      {
        "label": "sleeves rolled up",
        "text": "sleeves_rolled_up"
      },
      {
        "label": "sleeveless",
        "text": "sleeveless"
      },
      {
        "label": "sleeves pushed up",
        "text": "sleeves_pushed_up"
      },
      {
        "label": "hood down",
        "text": "hood_down"
      },
      {
        "label": "center opening",
        "text": "center_opening"
      },
      {
        "label": "open コート",
        "text": "open_coat"
      },
      {
        "label": "open collar",
        "text": "open_collar"
      },
      {
        "label": "ドレス pull",
        "text": "dress_pull"
      },
      {
        "label": "open パーカー",
        "text": "open_hoodie"
      },
      {
        "label": "open ジャケット",
        "text": "open_jacket"
      },
      {
        "label": "leotard pull",
        "text": "leotard_pull"
      },
      {
        "label": "kimono down",
        "text": "kimono_down"
      },
      {
        "label": "kimono pull",
        "text": "kimono_pull"
      },
      {
        "label": "pajamas pull",
        "text": "pajamas_pull"
      },
      {
        "label": "open robe",
        "text": "open_robe"
      },
      {
        "label": "シャツ aside",
        "text": "shirt_aside"
      },
      {
        "label": "topless male",
        "text": "topless_male"
      },
      {
        "label": "no シャツ",
        "text": "no_shirt"
      },
      {
        "label": "open シャツ",
        "text": "open_shirt"
      },
      {
        "label": "シャツ lift",
        "text": "shirt_lift"
      },
      {
        "label": "シャツ pull",
        "text": "shirt_pull"
      },
      {
        "label": "シャツ slip",
        "text": "shirt_slip"
      },
      {
        "label": "セーター lift",
        "text": "sweater_lift"
      },
      {
        "label": "top pull",
        "text": "top_pull"
      },
      {
        "label": "open vest",
        "text": "open_vest"
      },
      {
        "label": "areola slip",
        "text": "areola_slip"
      },
      {
        "label": "nipple slip",
        "text": "nipple_slip"
      },
      {
        "label": "nipple cutout",
        "text": "nipple_cutout"
      },
      {
        "label": "nipples",
        "text": "nipples"
      },
      {
        "label": "back cutout",
        "text": "back_cutout"
      },
      {
        "label": "backless outfit",
        "text": "backless_outfit"
      },
      {
        "label": "bare back",
        "text": "bare_back"
      },
      {
        "label": "frontless outfit",
        "text": "frontless_outfit"
      },
      {
        "label": "midriff",
        "text": "midriff"
      },
      {
        "label": "navel cutout",
        "text": "navel_cutout"
      },
      {
        "label": "side cutout",
        "text": "side_cutout"
      },
      {
        "label": "sideless outfit",
        "text": "sideless_outfit"
      },
      {
        "label": "stomach cutout",
        "text": "stomach_cutout"
      },
      {
        "label": "barefoot",
        "text": "barefoot"
      },
      {
        "label": "bare 足",
        "text": "bare_legs"
      },
      {
        "label": "ドレス lift",
        "text": "dress_lift"
      },
      {
        "label": "hip vent",
        "text": "hip_vent"
      },
      {
        "label": "leg cutout",
        "text": "leg_cutout"
      },
      {
        "label": "side slit",
        "text": "side_slit"
      },
      {
        "label": "no パンツ",
        "text": "no_pants"
      },
      {
        "label": "shoe pull",
        "text": "shoe_pull"
      },
      {
        "label": "sock pull",
        "text": "sock_pull"
      },
      {
        "label": "zettai ryouiki",
        "text": "zettai_ryouiki"
      },
      {
        "label": "お尻 cutout",
        "text": "ass_cutout"
      },
      {
        "label": "bottomless",
        "text": "bottomless"
      },
      {
        "label": "buruma pull",
        "text": "buruma_pull"
      },
      {
        "label": "buruma aside",
        "text": "buruma_aside"
      },
      {
        "label": "clitoris slip",
        "text": "clitoris_slip"
      },
      {
        "label": "crotch cutout",
        "text": "crotch_cutout"
      },
      {
        "label": "ドレス aside",
        "text": "dress_aside"
      },
      {
        "label": "leotard aside",
        "text": "leotard_aside"
      },
      {
        "label": "hakama pull",
        "text": "hakama_pull"
      },
      {
        "label": "kimono lift",
        "text": "kimono_lift"
      },
      {
        "label": "no パンティ",
        "text": "no_panties"
      },
      {
        "label": "パンティ aside",
        "text": "panties_aside"
      },
      {
        "label": "パンツ pull",
        "text": "pants_pull"
      },
      {
        "label": "open パンツ",
        "text": "open_pants"
      },
      {
        "label": "panty lift",
        "text": "panty_lift"
      },
      {
        "label": "panty pull",
        "text": "panty_pull"
      },
      {
        "label": "penis peek",
        "text": "penis_peek"
      },
      {
        "label": "pussy peek",
        "text": "pussy_peek"
      },
      {
        "label": "pantyhose pull",
        "text": "pantyhose_pull"
      },
      {
        "label": "ショートパンツ aside",
        "text": "shorts_aside"
      },
      {
        "label": "open ショートパンツ",
        "text": "open_shorts"
      },
      {
        "label": "ショートパンツ pull",
        "text": "shorts_pull"
      },
      {
        "label": "スカート around one leg",
        "text": "skirt_around_one_leg"
      },
      {
        "label": "スカート around ankles",
        "text": "skirt_around_ankles"
      },
      {
        "label": "open スカート",
        "text": "open_skirt"
      },
      {
        "label": "スカート pull",
        "text": "skirt_pull"
      },
      {
        "label": "スカート lift",
        "text": "skirt_lift"
      },
      {
        "label": "naked エプロン",
        "text": "naked_apron"
      },
      {
        "label": "naked bandages",
        "text": "naked_bandages"
      },
      {
        "label": "naked ケープ",
        "text": "naked_cape"
      },
      {
        "label": "naked ケープlet",
        "text": "naked_capelet"
      },
      {
        "label": "naked chocolate",
        "text": "naked_chocolate"
      },
      {
        "label": "naked cloak",
        "text": "naked_cloak"
      },
      {
        "label": "naked コート",
        "text": "naked_coat"
      },
      {
        "label": "naked パーカー",
        "text": "naked_hoodie"
      },
      {
        "label": "naked ジャケット",
        "text": "naked_jacket"
      },
      {
        "label": "naked overalls",
        "text": "naked_overalls"
      },
      {
        "label": "naked リボン",
        "text": "naked_ribbon"
      },
      {
        "label": "naked robe",
        "text": "naked_robe"
      },
      {
        "label": "naked スカーフ",
        "text": "naked_scarf"
      },
      {
        "label": "naked sheet",
        "text": "naked_sheet"
      },
      {
        "label": "naked シャツ",
        "text": "naked_shirt"
      },
      {
        "label": "naked suspenders",
        "text": "naked_suspenders"
      },
      {
        "label": "naked tabard",
        "text": "naked_tabard"
      },
      {
        "label": "naked towel",
        "text": "naked_towel"
      },
      {
        "label": "underwear only",
        "text": "underwear_only"
      },
      {
        "label": "covering privates",
        "text": "covering_privates"
      },
      {
        "label": "adjusting clothes",
        "text": "adjusting_clothes"
      },
      {
        "label": "clothes grab",
        "text": "clothes_grab"
      },
      {
        "label": "collar tug",
        "text": "collar_tug"
      },
      {
        "label": "ドレス tug",
        "text": "dress_tug"
      },
      {
        "label": "シャツ tug",
        "text": "shirt_tug"
      },
      {
        "label": "スカート tug",
        "text": "skirt_tug"
      },
      {
        "label": "wringing clothes",
        "text": "wringing_clothes"
      }
    ]
  },
  {
    "name": "性行為",
    "tags": [
      {
        "label": "footjob",
        "text": "footjob"
      },
      {
        "label": "frottage",
        "text": "frottage"
      },
      {
        "label": "groping",
        "text": "groping"
      },
      {
        "label": "髪job",
        "text": "hairjob"
      },
      {
        "label": "handjob",
        "text": "handjob"
      },
      {
        "label": "masturbation",
        "text": "masturbation"
      },
      {
        "label": "oral",
        "text": "oral"
      },
      {
        "label": "group sex",
        "text": "group_sex"
      },
      {
        "label": "sexual animal insertion",
        "text": "sexual_animal_insertion"
      },
      {
        "label": "cervical penetration",
        "text": "cervical_penetration"
      },
      {
        "label": "cove赤 penetration",
        "text": "covered_penetration"
      },
      {
        "label": "deep penetration",
        "text": "deep_penetration"
      },
      {
        "label": "food insertion",
        "text": "food_insertion"
      },
      {
        "label": "inflation",
        "text": "inflation"
      },
      {
        "label": "large insertion",
        "text": "large_insertion"
      },
      {
        "label": "male penetrated",
        "text": "male_penetrated"
      },
      {
        "label": "multiple insertions",
        "text": "multiple_insertions"
      },
      {
        "label": "nipple penetration",
        "text": "nipple_penetration"
      },
      {
        "label": "nosejob",
        "text": "nosejob"
      },
      {
        "label": "object insertion",
        "text": "object_insertion"
      },
      {
        "label": "urethral insertion",
        "text": "urethral_insertion"
      },
      {
        "label": "fingering",
        "text": "fingering"
      },
      {
        "label": "fisting",
        "text": "fisting"
      },
      {
        "label": "sex",
        "text": "sex"
      },
      {
        "label": "yaoi",
        "text": "yaoi"
      },
      {
        "label": "yuri",
        "text": "yuri"
      },
      {
        "label": "muscular",
        "text": "muscular"
      },
      {
        "label": "breast expansion",
        "text": "breast_expansion"
      },
      {
        "label": "breast smother",
        "text": "breast_smother"
      },
      {
        "label": "lactation",
        "text": "lactation"
      },
      {
        "label": "bdsm",
        "text": "bdsm"
      },
      {
        "label": "cum",
        "text": "cum"
      },
      {
        "label": "exhibitionism",
        "text": "exhibitionism"
      },
      {
        "label": "cheating (relationship)",
        "text": "cheating_(relationship)"
      },
      {
        "label": "prostitution",
        "text": "prostitution"
      },
      {
        "label": "public use",
        "text": "public_use"
      },
      {
        "label": "voyeurism",
        "text": "voyeurism"
      },
      {
        "label": "fucked silly",
        "text": "fucked_silly"
      },
      {
        "label": "naughty 顔",
        "text": "naughty_face"
      },
      {
        "label": "crossドレスing",
        "text": "crossdressing"
      },
      {
        "label": "cuntboy",
        "text": "cuntboy"
      },
      {
        "label": "futanari",
        "text": "futanari"
      },
      {
        "label": "rape",
        "text": "rape"
      },
      {
        "label": "imminent rape",
        "text": "imminent_rape"
      },
      {
        "label": "molestation",
        "text": "molestation"
      },
      {
        "label": "smother",
        "text": "smother"
      },
      {
        "label": "josou seme",
        "text": "josou_seme"
      },
      {
        "label": "power bottom",
        "text": "power_bottom"
      },
      {
        "label": "futasub",
        "text": "futasub"
      },
      {
        "label": "anatomy",
        "text": "anatomy"
      },
      {
        "label": "bestiality",
        "text": "bestiality"
      },
      {
        "label": "condom",
        "text": "condom"
      },
      {
        "label": "defloration",
        "text": "defloration"
      },
      {
        "label": "dirty talk",
        "text": "dirty_talk"
      },
      {
        "label": "female ejaculation",
        "text": "female_ejaculation"
      },
      {
        "label": "glory hole",
        "text": "glory_hole"
      },
      {
        "label": "human furniture",
        "text": "human_furniture"
      },
      {
        "label": "mating (animal)",
        "text": "mating_(animal)"
      },
      {
        "label": "mecha on girl",
        "text": "mecha_on_girl"
      },
      {
        "label": "necrophilia",
        "text": "necrophilia"
      },
      {
        "label": "pregnant",
        "text": "pregnant"
      },
      {
        "label": "selfcest",
        "text": "selfcest"
      },
      {
        "label": "smelling",
        "text": "smelling"
      },
      {
        "label": "tentacles",
        "text": "tentacles"
      },
      {
        "label": "versatile slime penetration",
        "text": "versatile_slime_penetration"
      },
      {
        "label": "vore",
        "text": "vore"
      }
    ]
  },
  {
    "name": "疑似性行為",
    "tags": [
      {
        "label": "simulated armpit sex",
        "text": "simulated_armpit_sex"
      },
      {
        "label": "simulated bukkake",
        "text": "simulated_bukkake"
      },
      {
        "label": "simulated cunnilingus",
        "text": "simulated_cunnilingus"
      },
      {
        "label": "simulated facial",
        "text": "simulated_facial"
      },
      {
        "label": "simulated fellatio",
        "text": "simulated_fellatio"
      },
      {
        "label": "simulated fingering",
        "text": "simulated_fingering"
      },
      {
        "label": "simulated footjob",
        "text": "simulated_footjob"
      },
      {
        "label": "simulated handjob",
        "text": "simulated_handjob"
      },
      {
        "label": "simulated masturbation",
        "text": "simulated_masturbation"
      },
      {
        "label": "simulated paizuri",
        "text": "simulated_paizuri"
      },
      {
        "label": "simulated testicle stimulation",
        "text": "simulated_testicle_stimulation"
      },
      {
        "label": "simulated thigh sex",
        "text": "simulated_thigh_sex"
      }
    ]
  },
  {
    "name": "体位",
    "tags": [
      {
        "label": "69",
        "text": "69"
      },
      {
        "label": "sex 後ろから",
        "text": "sex_from_behind"
      },
      {
        "label": "spitroast",
        "text": "spitroast"
      },
      {
        "label": "spooning",
        "text": "spooning"
      },
      {
        "label": "girl on top",
        "text": "girl_on_top"
      },
      {
        "label": "boy on top",
        "text": "boy_on_top"
      },
      {
        "label": "piledriver (sex)",
        "text": "piledriver_(sex)"
      },
      {
        "label": "mounting",
        "text": "mounting"
      },
      {
        "label": "立っている missionary",
        "text": "standing_missionary"
      },
      {
        "label": "belly riding",
        "text": "belly_riding"
      },
      {
        "label": "bound 腕",
        "text": "bound_arms"
      },
      {
        "label": "bound 胸",
        "text": "bound_breasts"
      },
      {
        "label": "bound 足",
        "text": "bound_legs"
      },
      {
        "label": "bound penis",
        "text": "bound_penis"
      },
      {
        "label": "bound tail",
        "text": "bound_tail"
      },
      {
        "label": "bound torso",
        "text": "bound_torso"
      },
      {
        "label": "box tie",
        "text": "box_tie"
      },
      {
        "label": "reverse prayer",
        "text": "reverse_prayer"
      },
      {
        "label": "frogtie",
        "text": "frogtie"
      },
      {
        "label": "hogtie",
        "text": "hogtie"
      },
      {
        "label": "腕 bound apart",
        "text": "arms_bound_apart"
      },
      {
        "label": "足 bound apart",
        "text": "legs_bound_apart"
      },
      {
        "label": "wrists bound apart",
        "text": "wrists_bound_apart"
      },
      {
        "label": "shrimp tie",
        "text": "shrimp_tie"
      },
      {
        "label": "strappado",
        "text": "strappado"
      },
      {
        "label": "suspension",
        "text": "suspension"
      },
      {
        "label": "cuffs-to-collar",
        "text": "cuffs-to-collar"
      }
    ]
  },
  {
    "name": "BDSM・拘束",
    "tags": [
      {
        "label": "ageplay",
        "text": "ageplay"
      },
      {
        "label": "adult baby",
        "text": "adult_baby"
      },
      {
        "label": "体 writing",
        "text": "body_writing"
      },
      {
        "label": "CFNF",
        "text": "CFNF"
      },
      {
        "label": "CFNM",
        "text": "CFNM"
      },
      {
        "label": "CMNF",
        "text": "CMNF"
      },
      {
        "label": "CMNM",
        "text": "CMNM"
      },
      {
        "label": "femdom",
        "text": "femdom"
      },
      {
        "label": "foot worship",
        "text": "foot_worship"
      },
      {
        "label": "human ashtray",
        "text": "human_ashtray"
      },
      {
        "label": "humiliation",
        "text": "humiliation"
      },
      {
        "label": "orgasm denial",
        "text": "orgasm_denial"
      },
      {
        "label": "pet play",
        "text": "pet_play"
      },
      {
        "label": "public use",
        "text": "public_use"
      },
      {
        "label": "slave",
        "text": "slave"
      },
      {
        "label": "sex slave",
        "text": "sex_slave"
      },
      {
        "label": "sensory deprivation",
        "text": "sensory_deprivation"
      },
      {
        "label": "stepped on",
        "text": "stepped_on"
      },
      {
        "label": "fire play",
        "text": "fire_play"
      },
      {
        "label": "ice play",
        "text": "ice_play"
      },
      {
        "label": "wax play",
        "text": "wax_play"
      },
      {
        "label": "cuffs",
        "text": "cuffs"
      },
      {
        "label": "chained",
        "text": "chained"
      },
      {
        "label": "neck violin",
        "text": "neck_violin"
      },
      {
        "label": "pillory",
        "text": "pillory"
      },
      {
        "label": "shackles",
        "text": "shackles"
      },
      {
        "label": "shibari",
        "text": "shibari"
      },
      {
        "label": "spreader bar",
        "text": "spreader_bar"
      },
      {
        "label": "stationary restraints",
        "text": "stationary_restraints"
      },
      {
        "label": "stealth bondage",
        "text": "stealth_bondage"
      },
      {
        "label": "stocks",
        "text": "stocks"
      },
      {
        "label": "yoke (bdsm)",
        "text": "yoke_(bdsm)"
      },
      {
        "label": "breast torture",
        "text": "breast_torture"
      },
      {
        "label": "cbt",
        "text": "cbt"
      },
      {
        "label": "clitoris torture",
        "text": "clitoris_torture"
      },
      {
        "label": "guro",
        "text": "guro"
      },
      {
        "label": "heropin",
        "text": "heropin"
      },
      {
        "label": "imminent torture",
        "text": "imminent_torture"
      },
      {
        "label": "nipple torture",
        "text": "nipple_torture"
      },
      {
        "label": "post orgasm torture",
        "text": "post_orgasm_torture"
      },
      {
        "label": "p赤icament bondage",
        "text": "predicament_bondage"
      },
      {
        "label": "ryona",
        "text": "ryona"
      },
      {
        "label": "tickle torture",
        "text": "tickle_torture"
      },
      {
        "label": "anal hook",
        "text": "anal_hook"
      },
      {
        "label": "ブラzen bull",
        "text": "brazen_bull"
      },
      {
        "label": "cheek retractor",
        "text": "cheek_retractor"
      },
      {
        "label": "eyelid speculum",
        "text": "eyelid_speculum"
      },
      {
        "label": "garrote (torture instrument)",
        "text": "garrote_(torture_instrument)"
      },
      {
        "label": "harmful spikes",
        "text": "harmful_spikes"
      },
      {
        "label": "humbler",
        "text": "humbler"
      },
      {
        "label": "ishidaki",
        "text": "ishidaki"
      },
      {
        "label": "iron maiden",
        "text": "iron_maiden"
      },
      {
        "label": "nose hook",
        "text": "nose_hook"
      },
      {
        "label": "testicle crusher",
        "text": "testicle_crusher"
      },
      {
        "label": "testicle weights",
        "text": "testicle_weights"
      },
      {
        "label": "torture instruments",
        "text": "torture_instruments"
      },
      {
        "label": "trampling table",
        "text": "trampling_table"
      },
      {
        "label": "wooden horse",
        "text": "wooden_horse"
      },
      {
        "label": "x-cross (bdsm)",
        "text": "x-cross_(bdsm)"
      },
      {
        "label": "burnt",
        "text": "burnt"
      },
      {
        "label": "dismemberment",
        "text": "dismemberment"
      },
      {
        "label": "force-feeding",
        "text": "force-feeding"
      },
      {
        "label": "forced to watch",
        "text": "forced_to_watch"
      },
      {
        "label": "frozen",
        "text": "frozen"
      },
      {
        "label": "electrocution",
        "text": "electrocution"
      },
      {
        "label": "goat's tongue",
        "text": "goat's_tongue"
      },
      {
        "label": "impaled",
        "text": "impaled"
      },
      {
        "label": "mutilation",
        "text": "mutilation"
      },
      {
        "label": "spanking",
        "text": "spanking"
      },
      {
        "label": "tooth pulling",
        "text": "tooth_pulling"
      },
      {
        "label": "water torture",
        "text": "water_torture"
      },
      {
        "label": "whipping",
        "text": "whipping"
      }
    ]
  },
  {
    "name": "持っている",
    "tags": [
      {
        "label": "holding unworn clothes",
        "text": "holding_unworn_clothes"
      },
      {
        "label": "holding コート",
        "text": "holding_coat"
      },
      {
        "label": "holding シャツ",
        "text": "holding_shirt"
      },
      {
        "label": "holding ショートパンツ",
        "text": "holding_shorts"
      },
      {
        "label": "holding 水着",
        "text": "holding_swimsuit"
      },
      {
        "label": "holding underwear",
        "text": "holding_underwear"
      },
      {
        "label": "holding unworn ケープ",
        "text": "holding_unworn_cape"
      },
      {
        "label": "holding unworn ドレス",
        "text": "holding_unworn_dress"
      },
      {
        "label": "holding unworn ジャケット",
        "text": "holding_unworn_jacket"
      },
      {
        "label": "holding unworn スカート",
        "text": "holding_unworn_skirt"
      },
      {
        "label": "holding collar",
        "text": "holding_collar"
      },
      {
        "label": "holding mask",
        "text": "holding_mask"
      },
      {
        "label": "holding unworn 帽子",
        "text": "holding_unworn_hat"
      },
      {
        "label": "holding unworn helmet",
        "text": "holding_unworn_helmet"
      },
      {
        "label": "holding unworn ネクタイ",
        "text": "holding_unworn_necktie"
      },
      {
        "label": "holding unworn スカーフ",
        "text": "holding_unworn_scarf"
      },
      {
        "label": "holding 髪 ornament",
        "text": "holding_hair_ornament"
      },
      {
        "label": "holding 髪 tie",
        "text": "holding_hair_tie"
      },
      {
        "label": "holding jewelry",
        "text": "holding_jewelry"
      },
      {
        "label": "holding pocket watch",
        "text": "holding_pocket_watch"
      },
      {
        "label": "holding belt",
        "text": "holding_belt"
      },
      {
        "label": "holding cane",
        "text": "holding_cane"
      },
      {
        "label": "holding clothes hanger",
        "text": "holding_clothes_hanger"
      },
      {
        "label": "holding handkerchief",
        "text": "holding_handkerchief"
      },
      {
        "label": "holding tissue",
        "text": "holding_tissue"
      },
      {
        "label": "holding umbrella",
        "text": "holding_umbrella"
      },
      {
        "label": "holding wig",
        "text": "holding_wig"
      },
      {
        "label": "holding another's ankle",
        "text": "holding_another's_ankle"
      },
      {
        "label": "holding another's arm",
        "text": "holding_another's_arm"
      },
      {
        "label": "holding another's finger",
        "text": "holding_another's_finger"
      },
      {
        "label": "holding another's foot",
        "text": "holding_another's_foot"
      },
      {
        "label": "holding another's 髪",
        "text": "holding_another's_hair"
      },
      {
        "label": "holding another's leg",
        "text": "holding_another's_leg"
      },
      {
        "label": "holding another's tail",
        "text": "holding_another's_tail"
      },
      {
        "label": "grabbing another's tongue",
        "text": "grabbing_another's_tongue"
      },
      {
        "label": "holding another's wrist",
        "text": "holding_another's_wrist"
      },
      {
        "label": "holding 手",
        "text": "holding_hands"
      },
      {
        "label": "holding own ankle",
        "text": "holding_own_ankle"
      },
      {
        "label": "holding own foot",
        "text": "holding_own_foot"
      },
      {
        "label": "holding own 髪",
        "text": "holding_own_hair"
      },
      {
        "label": "holding own leg",
        "text": "holding_own_leg"
      },
      {
        "label": "holding own tail",
        "text": "holding_own_tail"
      },
      {
        "label": "holding own wrist",
        "text": "holding_own_wrist"
      },
      {
        "label": "holding earphones",
        "text": "holding_earphones"
      },
      {
        "label": "holding headphones",
        "text": "holding_headphones"
      },
      {
        "label": "holding megaphone",
        "text": "holding_megaphone"
      },
      {
        "label": "holding microphone stand",
        "text": "holding_microphone_stand"
      },
      {
        "label": "holding microphone",
        "text": "holding_microphone"
      },
      {
        "label": "holding mp3 player",
        "text": "holding_mp3_player"
      },
      {
        "label": "holding phone",
        "text": "holding_phone"
      },
      {
        "label": "holding walkie-talkie",
        "text": "holding_walkie-talkie"
      },
      {
        "label": "holding barcode scanner",
        "text": "holding_barcode_scanner"
      },
      {
        "label": "holding cake",
        "text": "holding_cake"
      },
      {
        "label": "holding candy",
        "text": "holding_candy"
      },
      {
        "label": "holding candy apple",
        "text": "holding_candy_apple"
      },
      {
        "label": "holding chocolate",
        "text": "holding_chocolate"
      },
      {
        "label": "holding cookie",
        "text": "holding_cookie"
      },
      {
        "label": "holding cotton candy",
        "text": "holding_cotton_candy"
      },
      {
        "label": "holding crepe",
        "text": "holding_crepe"
      },
      {
        "label": "holding donut",
        "text": "holding_donut"
      },
      {
        "label": "holding ice cream",
        "text": "holding_ice_cream"
      },
      {
        "label": "holding ice cream cone",
        "text": "holding_ice_cream_cone"
      },
      {
        "label": "holding pocky",
        "text": "holding_pocky"
      },
      {
        "label": "holding popsicle",
        "text": "holding_popsicle"
      },
      {
        "label": "holding bottle",
        "text": "holding_bottle"
      },
      {
        "label": "holding can",
        "text": "holding_can"
      },
      {
        "label": "holding cup",
        "text": "holding_cup"
      },
      {
        "label": "holding drink carton",
        "text": "holding_drink_carton"
      },
      {
        "label": "holding gourd",
        "text": "holding_gourd"
      },
      {
        "label": "holding drinking straw",
        "text": "holding_drinking_straw"
      },
      {
        "label": "holding bamboo steamer",
        "text": "holding_bamboo_steamer"
      },
      {
        "label": "holding coffee pot",
        "text": "holding_coffee_pot"
      },
      {
        "label": "holding cooking pot",
        "text": "holding_cooking_pot"
      },
      {
        "label": "holding frying pan",
        "text": "holding_frying_pan"
      },
      {
        "label": "holding kettle",
        "text": "holding_kettle"
      },
      {
        "label": "holding teapot",
        "text": "holding_teapot"
      },
      {
        "label": "holding bandages",
        "text": "holding_bandages"
      },
      {
        "label": "holding bandaid",
        "text": "holding_bandaid"
      },
      {
        "label": "holding pill",
        "text": "holding_pill"
      },
      {
        "label": "holding pregnancy test",
        "text": "holding_pregnancy_test"
      },
      {
        "label": "holding scalpel",
        "text": "holding_scalpel"
      },
      {
        "label": "holding stethoscope",
        "text": "holding_stethoscope"
      },
      {
        "label": "holding syringe",
        "text": "holding_syringe"
      },
      {
        "label": "holding thermometer",
        "text": "holding_thermometer"
      },
      {
        "label": "holding bow (music)",
        "text": "holding_bow_(music)"
      },
      {
        "label": "holding drumsticks",
        "text": "holding_drumsticks"
      },
      {
        "label": "holding instrument",
        "text": "holding_instrument"
      },
      {
        "label": "holding plectrum",
        "text": "holding_plectrum"
      },
      {
        "label": "holding creature",
        "text": "holding_creature"
      },
      {
        "label": "holding bouquet",
        "text": "holding_bouquet"
      },
      {
        "label": "holding ブラnch",
        "text": "holding_branch"
      },
      {
        "label": "holding clover",
        "text": "holding_clover"
      },
      {
        "label": "holding flower pot",
        "text": "holding_flower_pot"
      },
      {
        "label": "holding flower",
        "text": "holding_flower"
      },
      {
        "label": "holding leaf",
        "text": "holding_leaf"
      },
      {
        "label": "holding mistletoe",
        "text": "holding_mistletoe"
      },
      {
        "label": "holding petal",
        "text": "holding_petal"
      },
      {
        "label": "holding plant",
        "text": "holding_plant"
      },
      {
        "label": "holding stick",
        "text": "holding_stick"
      },
      {
        "label": "holding wreath",
        "text": "holding_wreath"
      },
      {
        "label": "holding animal",
        "text": "holding_animal"
      },
      {
        "label": "holding drawing",
        "text": "holding_drawing"
      },
      {
        "label": "holding drawing tablet",
        "text": "holding_drawing_tablet"
      },
      {
        "label": "holding paint palette",
        "text": "holding_paint_palette"
      },
      {
        "label": "holding paintbrush",
        "text": "holding_paintbrush"
      },
      {
        "label": "holding sketchbook",
        "text": "holding_sketchbook"
      },
      {
        "label": "holding stylus",
        "text": "holding_stylus"
      },
      {
        "label": "holding ball",
        "text": "holding_ball"
      },
      {
        "label": "holding dumbbell",
        "text": "holding_dumbbell"
      },
      {
        "label": "holding golf club",
        "text": "holding_golf_club"
      },
      {
        "label": "holding jump rope",
        "text": "holding_jump_rope"
      },
      {
        "label": "holding racket",
        "text": "holding_racket"
      },
      {
        "label": "holding skateboard",
        "text": "holding_skateboard"
      },
      {
        "label": "holding stopwatch",
        "text": "holding_stopwatch"
      },
      {
        "label": "holding surfboard",
        "text": "holding_surfboard"
      },
      {
        "label": "holding whistle",
        "text": "holding_whistle"
      },
      {
        "label": "holding crowbar",
        "text": "holding_crowbar"
      },
      {
        "label": "holding hammer",
        "text": "holding_hammer"
      },
      {
        "label": "holding mallet",
        "text": "holding_mallet"
      },
      {
        "label": "holding pickaxe",
        "text": "holding_pickaxe"
      },
      {
        "label": "holding power drill",
        "text": "holding_power_drill"
      },
      {
        "label": "holding saw",
        "text": "holding_saw"
      },
      {
        "label": "holding screwdriver",
        "text": "holding_screwdriver"
      },
      {
        "label": "holding shovel",
        "text": "holding_shovel"
      },
      {
        "label": "holding wrench",
        "text": "holding_wrench"
      },
      {
        "label": "holding doll",
        "text": "holding_doll"
      },
      {
        "label": "holding pinwheel",
        "text": "holding_pinwheel"
      },
      {
        "label": "holding rattle",
        "text": "holding_rattle"
      },
      {
        "label": "holding snow globe",
        "text": "holding_snow_globe"
      },
      {
        "label": "holding stuffed toy",
        "text": "holding_stuffed_toy"
      },
      {
        "label": "holding toy gun",
        "text": "holding_toy_gun"
      },
      {
        "label": "holding toy",
        "text": "holding_toy"
      },
      {
        "label": "holding water gun",
        "text": "holding_water_gun"
      },
      {
        "label": "holding weapon",
        "text": "holding_weapon"
      },
      {
        "label": "holding baton (weapon)",
        "text": "holding_baton_(weapon)"
      },
      {
        "label": "holding club",
        "text": "holding_club"
      },
      {
        "label": "holding cleaver",
        "text": "holding_cleaver"
      },
      {
        "label": "holding dagger",
        "text": "holding_dagger"
      },
      {
        "label": "holding flail",
        "text": "holding_flail"
      },
      {
        "label": "holding knife",
        "text": "holding_knife"
      },
      {
        "label": "holding lead pipe",
        "text": "holding_lead_pipe"
      },
      {
        "label": "holding mace",
        "text": "holding_mace"
      },
      {
        "label": "holding machete",
        "text": "holding_machete"
      },
      {
        "label": "holding nunchaku",
        "text": "holding_nunchaku"
      },
      {
        "label": "holding polearm",
        "text": "holding_polearm"
      },
      {
        "label": "holding sword",
        "text": "holding_sword"
      },
      {
        "label": "holding bow (weapon)",
        "text": "holding_bow_(weapon)"
      },
      {
        "label": "holding cannon",
        "text": "holding_cannon"
      },
      {
        "label": "holding crossbow",
        "text": "holding_crossbow"
      },
      {
        "label": "holding energy gun",
        "text": "holding_energy_gun"
      },
      {
        "label": "holding flamethrower",
        "text": "holding_flamethrower"
      },
      {
        "label": "holding gun",
        "text": "holding_gun"
      },
      {
        "label": "holding rocket launcher",
        "text": "holding_rocket_launcher"
      },
      {
        "label": "holding slingshot",
        "text": "holding_slingshot"
      },
      {
        "label": "holding turret",
        "text": "holding_turret"
      },
      {
        "label": "holding paper",
        "text": "holding_paper"
      },
      {
        "label": "holding pointer",
        "text": "holding_pointer"
      }
    ]
  },
  {
    "name": "ドア・門",
    "tags": [
      {
        "label": "wooden door",
        "text": "wooden_door"
      },
      {
        "label": "glお尻 door",
        "text": "glass_door"
      },
      {
        "label": "sliding doors",
        "text": "sliding_doors"
      },
      {
        "label": "automatic door",
        "text": "automatic_door"
      },
      {
        "label": "security shutter",
        "text": "security_shutter"
      },
      {
        "label": "trap door",
        "text": "trap_door"
      },
      {
        "label": "overhead door",
        "text": "overhead_door"
      },
      {
        "label": "revolving door",
        "text": "revolving_door"
      },
      {
        "label": "pet door",
        "text": "pet_door"
      },
      {
        "label": "portcullis",
        "text": "portcullis"
      },
      {
        "label": "fare gate",
        "text": "fare_gate"
      },
      {
        "label": "portal (object)",
        "text": "portal_(object)"
      },
      {
        "label": "opening door",
        "text": "opening_door"
      },
      {
        "label": "closing door",
        "text": "closing_door"
      },
      {
        "label": "against door",
        "text": "against_door"
      },
      {
        "label": "door breaching",
        "text": "door_breaching"
      },
      {
        "label": "knocking",
        "text": "knocking"
      },
      {
        "label": "holding glお尻 door",
        "text": "holding_glass_door"
      },
      {
        "label": "through door",
        "text": "through_door"
      },
      {
        "label": "through portal",
        "text": "through_portal"
      },
      {
        "label": "window",
        "text": "window"
      }
    ]
  },
  {
    "name": "性的道具",
    "tags": [
      {
        "label": "anal beads",
        "text": "anal_beads"
      },
      {
        "label": "onahole",
        "text": "onahole"
      },
      {
        "label": "butt plug",
        "text": "butt_plug"
      },
      {
        "label": "cock ring",
        "text": "cock_ring"
      },
      {
        "label": "dildo",
        "text": "dildo"
      },
      {
        "label": "prostate mお尻ager",
        "text": "prostate_massager"
      },
      {
        "label": "sex doll",
        "text": "sex_doll"
      },
      {
        "label": "sex machine",
        "text": "sex_machine"
      },
      {
        "label": "sex toy",
        "text": "sex_toy"
      },
      {
        "label": "sexual power tool",
        "text": "sexual_power_tool"
      },
      {
        "label": "sounding",
        "text": "sounding"
      },
      {
        "label": "viブラtor",
        "text": "vibrator"
      },
      {
        "label": "wartenberg wheel",
        "text": "wartenberg_wheel"
      },
      {
        "label": "anal hook",
        "text": "anal_hook"
      },
      {
        "label": "blindfold",
        "text": "blindfold"
      },
      {
        "label": "bondage outfit",
        "text": "bondage_outfit"
      },
      {
        "label": "chain",
        "text": "chain"
      },
      {
        "label": "chastity belt",
        "text": "chastity_belt"
      },
      {
        "label": "chastity ブラ",
        "text": "chastity_bra"
      },
      {
        "label": "chastity cage",
        "text": "chastity_cage"
      },
      {
        "label": "collar",
        "text": "collar"
      },
      {
        "label": "cuffs",
        "text": "cuffs"
      },
      {
        "label": "gag",
        "text": "gag"
      },
      {
        "label": "gimp suit",
        "text": "gimp_suit"
      },
      {
        "label": "leash",
        "text": "leash"
      },
      {
        "label": "nose hook",
        "text": "nose_hook"
      },
      {
        "label": "piercing",
        "text": "piercing"
      },
      {
        "label": "pillory",
        "text": "pillory"
      },
      {
        "label": "rope",
        "text": "rope"
      },
      {
        "label": "spreader bar",
        "text": "spreader_bar"
      },
      {
        "label": "trampling table",
        "text": "trampling_table"
      },
      {
        "label": "whip",
        "text": "whip"
      },
      {
        "label": "wooden horse",
        "text": "wooden_horse"
      }
    ]
  },
  {
    "name": "場所",
    "tags": [
      {
        "label": "aisle",
        "text": "aisle"
      },
      {
        "label": "ballroom",
        "text": "ballroom"
      },
      {
        "label": "bathroom",
        "text": "bathroom"
      },
      {
        "label": "寝室",
        "text": "bedroom"
      },
      {
        "label": "boxing ring",
        "text": "boxing_ring"
      },
      {
        "label": "cafeteria",
        "text": "cafeteria"
      },
      {
        "label": "changing room",
        "text": "changing_room"
      },
      {
        "label": "教室",
        "text": "classroom"
      },
      {
        "label": "conservatory",
        "text": "conservatory"
      },
      {
        "label": "courtroom",
        "text": "courtroom"
      },
      {
        "label": "dance studio",
        "text": "dance_studio"
      },
      {
        "label": "dining room",
        "text": "dining_room"
      },
      {
        "label": "ドレスing room",
        "text": "dressing_room"
      },
      {
        "label": "dungeon",
        "text": "dungeon"
      },
      {
        "label": "fitting room",
        "text": "fitting_room"
      },
      {
        "label": "genkan",
        "text": "genkan"
      },
      {
        "label": "hallway",
        "text": "hallway"
      },
      {
        "label": "infirmary",
        "text": "infirmary"
      },
      {
        "label": "kitchen",
        "text": "kitchen"
      },
      {
        "label": "laboratory",
        "text": "laboratory"
      },
      {
        "label": "liブラry",
        "text": "library"
      },
      {
        "label": "living room",
        "text": "living_room"
      },
      {
        "label": "morgue",
        "text": "morgue"
      },
      {
        "label": "office",
        "text": "office"
      },
      {
        "label": "pool",
        "text": "pool"
      },
      {
        "label": "public restroom",
        "text": "public_restroom"
      },
      {
        "label": "sauna",
        "text": "sauna"
      },
      {
        "label": "stage",
        "text": "stage"
      },
      {
        "label": "staff room",
        "text": "staff_room"
      },
      {
        "label": "storage room",
        "text": "storage_room"
      },
      {
        "label": "studio",
        "text": "studio"
      },
      {
        "label": "workshop",
        "text": "workshop"
      },
      {
        "label": "wrestling ring",
        "text": "wrestling_ring"
      },
      {
        "label": "beach",
        "text": "beach"
      },
      {
        "label": "canyon",
        "text": "canyon"
      },
      {
        "label": "cave",
        "text": "cave"
      },
      {
        "label": "cliff",
        "text": "cliff"
      },
      {
        "label": "desert",
        "text": "desert"
      },
      {
        "label": "forest",
        "text": "forest"
      },
      {
        "label": "glacier",
        "text": "glacier"
      },
      {
        "label": "grお尻lands",
        "text": "grasslands"
      },
      {
        "label": "hill",
        "text": "hill"
      },
      {
        "label": "island",
        "text": "island"
      },
      {
        "label": "jungle",
        "text": "jungle"
      },
      {
        "label": "meadow",
        "text": "meadow"
      },
      {
        "label": "mesa",
        "text": "mesa"
      },
      {
        "label": "mountain",
        "text": "mountain"
      },
      {
        "label": "nature",
        "text": "nature"
      },
      {
        "label": "park",
        "text": "park"
      },
      {
        "label": "plain",
        "text": "plain"
      },
      {
        "label": "salt flats",
        "text": "salt_flats"
      },
      {
        "label": "tundra",
        "text": "tundra"
      },
      {
        "label": "wetland",
        "text": "wetland"
      },
      {
        "label": "water",
        "text": "water"
      },
      {
        "label": "wasteland",
        "text": "wasteland"
      },
      {
        "label": "airfield",
        "text": "airfield"
      },
      {
        "label": "amusement park",
        "text": "amusement_park"
      },
      {
        "label": "aqueduct",
        "text": "aqueduct"
      },
      {
        "label": "bridge",
        "text": "bridge"
      },
      {
        "label": "canal",
        "text": "canal"
      },
      {
        "label": "city",
        "text": "city"
      },
      {
        "label": "dam",
        "text": "dam"
      },
      {
        "label": "dock",
        "text": "dock"
      },
      {
        "label": "garden",
        "text": "garden"
      },
      {
        "label": "graveyard",
        "text": "graveyard"
      },
      {
        "label": "horse racing track",
        "text": "horse_racing_track"
      },
      {
        "label": "jetty",
        "text": "jetty"
      },
      {
        "label": "farm",
        "text": "farm"
      },
      {
        "label": "field",
        "text": "field"
      },
      {
        "label": "fountain",
        "text": "fountain"
      },
      {
        "label": "harbor",
        "text": "harbor"
      },
      {
        "label": "junkyard",
        "text": "junkyard"
      },
      {
        "label": "market",
        "text": "market"
      },
      {
        "label": "marina",
        "text": "marina"
      },
      {
        "label": "maritime port",
        "text": "maritime_port"
      },
      {
        "label": "parking garage",
        "text": "parking_garage"
      },
      {
        "label": "parking lot",
        "text": "parking_lot"
      },
      {
        "label": "pier",
        "text": "pier"
      },
      {
        "label": "phone booth",
        "text": "phone_booth"
      },
      {
        "label": "racetrack",
        "text": "racetrack"
      },
      {
        "label": "railroad tracks",
        "text": "railroad_tracks"
      },
      {
        "label": "road",
        "text": "road"
      },
      {
        "label": "running track",
        "text": "running_track"
      },
      {
        "label": "rural",
        "text": "rural"
      },
      {
        "label": "shooting range",
        "text": "shooting_range"
      },
      {
        "label": "soccer field",
        "text": "soccer_field"
      },
      {
        "label": "suburb",
        "text": "suburb"
      },
      {
        "label": "town",
        "text": "town"
      },
      {
        "label": "trench",
        "text": "trench"
      },
      {
        "label": "tunnel",
        "text": "tunnel"
      },
      {
        "label": "village",
        "text": "village"
      },
      {
        "label": "wharf",
        "text": "wharf"
      },
      {
        "label": "well",
        "text": "well"
      },
      {
        "label": "zoo",
        "text": "zoo"
      },
      {
        "label": "airport",
        "text": "airport"
      },
      {
        "label": "apartment",
        "text": "apartment"
      },
      {
        "label": "アクアrium",
        "text": "aquarium"
      },
      {
        "label": "arcade",
        "text": "arcade"
      },
      {
        "label": "archery dojo",
        "text": "archery_dojo"
      },
      {
        "label": "ashiyu",
        "text": "ashiyu"
      },
      {
        "label": "bar (place)",
        "text": "bar_(place)"
      },
      {
        "label": "barn",
        "text": "barn"
      },
      {
        "label": "bunker",
        "text": "bunker"
      },
      {
        "label": "bus stop",
        "text": "bus_stop"
      },
      {
        "label": "bowling 路地",
        "text": "bowling_alley"
      },
      {
        "label": "cafe",
        "text": "cafe"
      },
      {
        "label": "casino",
        "text": "casino"
      },
      {
        "label": "castle",
        "text": "castle"
      },
      {
        "label": "construction site",
        "text": "construction_site"
      },
      {
        "label": "convention",
        "text": "convention"
      },
      {
        "label": "dance studio",
        "text": "dance_studio"
      },
      {
        "label": "garage",
        "text": "garage"
      },
      {
        "label": "gas station",
        "text": "gas_station"
      },
      {
        "label": "gazebo",
        "text": "gazebo"
      },
      {
        "label": "緑house",
        "text": "greenhouse"
      },
      {
        "label": "hospital",
        "text": "hospital"
      },
      {
        "label": "house",
        "text": "house"
      },
      {
        "label": "hotel",
        "text": "hotel"
      },
      {
        "label": "hut",
        "text": "hut"
      },
      {
        "label": "industrial",
        "text": "industrial"
      },
      {
        "label": "liブラry",
        "text": "library"
      },
      {
        "label": "lighthouse",
        "text": "lighthouse"
      },
      {
        "label": "mall",
        "text": "mall"
      },
      {
        "label": "megastructure",
        "text": "megastructure"
      },
      {
        "label": "military base",
        "text": "military_base"
      },
      {
        "label": "museum",
        "text": "museum"
      },
      {
        "label": "nightclub",
        "text": "nightclub"
      },
      {
        "label": "observatory",
        "text": "observatory"
      },
      {
        "label": "office",
        "text": "office"
      },
      {
        "label": "onsen",
        "text": "onsen"
      },
      {
        "label": "planetarium",
        "text": "planetarium"
      },
      {
        "label": "prison",
        "text": "prison"
      },
      {
        "label": "restaurant",
        "text": "restaurant"
      },
      {
        "label": "rooftop",
        "text": "rooftop"
      },
      {
        "label": "ruins",
        "text": "ruins"
      },
      {
        "label": "学校",
        "text": "school"
      },
      {
        "label": "sewer",
        "text": "sewer"
      },
      {
        "label": "skating rink",
        "text": "skating_rink"
      },
      {
        "label": "shack",
        "text": "shack"
      },
      {
        "label": "shed",
        "text": "shed"
      },
      {
        "label": "shop",
        "text": "shop"
      },
      {
        "label": "skyscraper",
        "text": "skyscraper"
      },
      {
        "label": "soapland",
        "text": "soapland"
      },
      {
        "label": "stable",
        "text": "stable"
      },
      {
        "label": "stadium",
        "text": "stadium"
      },
      {
        "label": "stilt house",
        "text": "stilt_house"
      },
      {
        "label": "strip club",
        "text": "strip_club"
      },
      {
        "label": "subway",
        "text": "subway"
      },
      {
        "label": "theater",
        "text": "theater"
      },
      {
        "label": "tomb",
        "text": "tomb"
      },
      {
        "label": "tower",
        "text": "tower"
      },
      {
        "label": "train station",
        "text": "train_station"
      },
      {
        "label": "treehouse",
        "text": "treehouse"
      },
      {
        "label": "windmill",
        "text": "windmill"
      },
      {
        "label": "architecture",
        "text": "architecture"
      },
      {
        "label": "battlefield",
        "text": "battlefield"
      },
      {
        "label": "citysケープ",
        "text": "cityscape"
      },
      {
        "label": "landsケープ",
        "text": "landscape"
      },
      {
        "label": "space",
        "text": "space"
      },
      {
        "label": "underwater",
        "text": "underwater"
      },
      {
        "label": "vehicle interior",
        "text": "vehicle_interior"
      }
    ]
  },
  {
    "name": "動作・動詞",
    "tags": [
      {
        "label": "aiming",
        "text": "aiming"
      },
      {
        "label": "apologizing",
        "text": "apologizing"
      },
      {
        "label": "app寝ている makeup",
        "text": "applying_makeup"
      },
      {
        "label": "balancing",
        "text": "balancing"
      },
      {
        "label": "bathing",
        "text": "bathing"
      },
      {
        "label": "beckoning",
        "text": "beckoning"
      },
      {
        "label": "begging",
        "text": "begging"
      },
      {
        "label": "biting",
        "text": "biting"
      },
      {
        "label": "blinking",
        "text": "blinking"
      },
      {
        "label": "blocking",
        "text": "blocking"
      },
      {
        "label": "bouncing",
        "text": "bouncing"
      },
      {
        "label": "bowing",
        "text": "bowing"
      },
      {
        "label": "breaking",
        "text": "breaking"
      },
      {
        "label": "breastfeeding",
        "text": "breastfeeding"
      },
      {
        "label": "breathing (animated)",
        "text": "breathing_(animated)"
      },
      {
        "label": "blowing bubbles",
        "text": "blowing_bubbles"
      },
      {
        "label": "blowing bubble gum",
        "text": "blowing_bubble_gum"
      },
      {
        "label": "bumping",
        "text": "bumping"
      },
      {
        "label": "carrying",
        "text": "carrying"
      },
      {
        "label": "catching",
        "text": "catching"
      },
      {
        "label": "chasing",
        "text": "chasing"
      },
      {
        "label": "cheering",
        "text": "cheering"
      },
      {
        "label": "stroking own chin",
        "text": "stroking_own_chin"
      },
      {
        "label": "cleaning",
        "text": "cleaning"
      },
      {
        "label": "climbing",
        "text": "climbing"
      },
      {
        "label": "comforting",
        "text": "comforting"
      },
      {
        "label": "concentrating",
        "text": "concentrating"
      },
      {
        "label": "cooking",
        "text": "cooking"
      },
      {
        "label": "coughing",
        "text": "coughing"
      },
      {
        "label": "covering privates",
        "text": "covering_privates"
      },
      {
        "label": "cowering",
        "text": "cowering"
      },
      {
        "label": "crawling",
        "text": "crawling"
      },
      {
        "label": "crushing",
        "text": "crushing"
      },
      {
        "label": "crying",
        "text": "crying"
      },
      {
        "label": "cuddling",
        "text": "cuddling"
      },
      {
        "label": "cupping",
        "text": "cupping"
      },
      {
        "label": "cutting",
        "text": "cutting"
      },
      {
        "label": "dancing",
        "text": "dancing"
      },
      {
        "label": "diaper changing",
        "text": "diaper_changing"
      },
      {
        "label": "digging",
        "text": "digging"
      },
      {
        "label": "diving",
        "text": "diving"
      },
      {
        "label": "dodging",
        "text": "dodging"
      },
      {
        "label": "dragging",
        "text": "dragging"
      },
      {
        "label": "dreaming",
        "text": "dreaming"
      },
      {
        "label": "ドレスing",
        "text": "dressing"
      },
      {
        "label": "drinking",
        "text": "drinking"
      },
      {
        "label": "dripping",
        "text": "dripping"
      },
      {
        "label": "driving",
        "text": "driving"
      },
      {
        "label": "drooling",
        "text": "drooling"
      },
      {
        "label": "dropping",
        "text": "dropping"
      },
      {
        "label": "drying",
        "text": "drying"
      },
      {
        "label": "dual wielding",
        "text": "dual_wielding"
      },
      {
        "label": "dying",
        "text": "dying"
      },
      {
        "label": "ear cleaning",
        "text": "ear_cleaning"
      },
      {
        "label": "eating",
        "text": "eating"
      },
      {
        "label": "eavesdropping",
        "text": "eavesdropping"
      },
      {
        "label": "hitting with elbow",
        "text": "hitting_with_elbow"
      },
      {
        "label": "drawing on another's 顔",
        "text": "drawing_on_another's_face"
      },
      {
        "label": "fainting",
        "text": "fainting"
      },
      {
        "label": "falling",
        "text": "falling"
      },
      {
        "label": "fanning",
        "text": "fanning"
      },
      {
        "label": "feeding",
        "text": "feeding"
      },
      {
        "label": "fidgeting",
        "text": "fidgeting"
      },
      {
        "label": "fighting",
        "text": "fighting"
      },
      {
        "label": "fingering",
        "text": "fingering"
      },
      {
        "label": "firing",
        "text": "firing"
      },
      {
        "label": "fisting",
        "text": "fisting"
      },
      {
        "label": "flailing",
        "text": "flailing"
      },
      {
        "label": "flapping",
        "text": "flapping"
      },
      {
        "label": "flirting",
        "text": "flirting"
      },
      {
        "label": "floating",
        "text": "floating"
      },
      {
        "label": "f寝ている",
        "text": "flying"
      },
      {
        "label": "gardening",
        "text": "gardening"
      },
      {
        "label": "giving",
        "text": "giving"
      },
      {
        "label": "glaring",
        "text": "glaring"
      },
      {
        "label": "glowing",
        "text": "glowing"
      },
      {
        "label": "grabbing",
        "text": "grabbing"
      },
      {
        "label": "pussyjob",
        "text": "pussyjob"
      },
      {
        "label": "groping",
        "text": "groping"
      },
      {
        "label": "髪ドレスing",
        "text": "hairdressing"
      },
      {
        "label": "tucking 髪",
        "text": "tucking_hair"
      },
      {
        "label": "twirling 髪",
        "text": "twirling_hair"
      },
      {
        "label": "hand milking",
        "text": "hand_milking"
      },
      {
        "label": "hanging",
        "text": "hanging"
      },
      {
        "label": "帽子ching",
        "text": "hatching"
      },
      {
        "label": "healing",
        "text": "healing"
      },
      {
        "label": "hiding",
        "text": "hiding"
      },
      {
        "label": "hitting",
        "text": "hitting"
      },
      {
        "label": "holding",
        "text": "holding"
      },
      {
        "label": "humping",
        "text": "humping"
      },
      {
        "label": "imagining",
        "text": "imagining"
      },
      {
        "label": "imitating",
        "text": "imitating"
      },
      {
        "label": "juggling",
        "text": "juggling"
      },
      {
        "label": "jumping",
        "text": "jumping"
      },
      {
        "label": "kicking",
        "text": "kicking"
      },
      {
        "label": "kneeing",
        "text": "kneeing"
      },
      {
        "label": "knocking",
        "text": "knocking"
      },
      {
        "label": "landing",
        "text": "landing"
      },
      {
        "label": "laughing",
        "text": "laughing"
      },
      {
        "label": "launching",
        "text": "launching"
      },
      {
        "label": "leaning",
        "text": "leaning"
      },
      {
        "label": "licking",
        "text": "licking"
      },
      {
        "label": "lifting",
        "text": "lifting"
      },
      {
        "label": "looking",
        "text": "looking"
      },
      {
        "label": "寝ている",
        "text": "lying"
      },
      {
        "label": "measuring",
        "text": "measuring"
      },
      {
        "label": "melting",
        "text": "melting"
      },
      {
        "label": "mind reading",
        "text": "mind_reading"
      },
      {
        "label": "moaning",
        "text": "moaning"
      },
      {
        "label": "multitasking",
        "text": "multitasking"
      },
      {
        "label": "nose picking",
        "text": "nose_picking"
      },
      {
        "label": "opening",
        "text": "opening"
      },
      {
        "label": "パンツing",
        "text": "pantsing"
      },
      {
        "label": "patting",
        "text": "patting"
      },
      {
        "label": "peeing",
        "text": "peeing"
      },
      {
        "label": "peeking",
        "text": "peeking"
      },
      {
        "label": "peeling",
        "text": "peeling"
      },
      {
        "label": "pinching",
        "text": "pinching"
      },
      {
        "label": "pitching",
        "text": "pitching"
      },
      {
        "label": "playing",
        "text": "playing"
      },
      {
        "label": "pointing",
        "text": "pointing"
      },
      {
        "label": "poking",
        "text": "poking"
      },
      {
        "label": "polishing",
        "text": "polishing"
      },
      {
        "label": "pouring",
        "text": "pouring"
      },
      {
        "label": "praying",
        "text": "praying"
      },
      {
        "label": "presenting own 体",
        "text": "presenting_own_body"
      },
      {
        "label": "programming",
        "text": "programming"
      },
      {
        "label": "protecting",
        "text": "protecting"
      },
      {
        "label": "pulling",
        "text": "pulling"
      },
      {
        "label": "punching",
        "text": "punching"
      },
      {
        "label": "pushing",
        "text": "pushing"
      },
      {
        "label": "rappelling",
        "text": "rappelling"
      },
      {
        "label": "reaching",
        "text": "reaching"
      },
      {
        "label": "reading",
        "text": "reading"
      },
      {
        "label": "reloading",
        "text": "reloading"
      },
      {
        "label": "repairing",
        "text": "repairing"
      },
      {
        "label": "resisting",
        "text": "resisting"
      },
      {
        "label": "resting",
        "text": "resting"
      },
      {
        "label": "riding",
        "text": "riding"
      },
      {
        "label": "ripping",
        "text": "ripping"
      },
      {
        "label": "roaring",
        "text": "roaring"
      },
      {
        "label": "rolling",
        "text": "rolling"
      },
      {
        "label": "rubbing",
        "text": "rubbing"
      },
      {
        "label": "running",
        "text": "running"
      },
      {
        "label": "scratching",
        "text": "scratching"
      },
      {
        "label": "screaming",
        "text": "screaming"
      },
      {
        "label": "searching",
        "text": "searching"
      },
      {
        "label": "shading 目",
        "text": "shading_eyes"
      },
      {
        "label": "shaking",
        "text": "shaking"
      },
      {
        "label": "sharing",
        "text": "sharing"
      },
      {
        "label": "shaving",
        "text": "shaving"
      },
      {
        "label": "shopping",
        "text": "shopping"
      },
      {
        "label": "shouting",
        "text": "shouting"
      },
      {
        "label": "shushing",
        "text": "shushing"
      },
      {
        "label": "singing",
        "text": "singing"
      },
      {
        "label": "sinking",
        "text": "sinking"
      },
      {
        "label": "座っている",
        "text": "sitting"
      },
      {
        "label": "sketching",
        "text": "sketching"
      },
      {
        "label": "skipping",
        "text": "skipping"
      },
      {
        "label": "slashing",
        "text": "slashing"
      },
      {
        "label": "sleeping",
        "text": "sleeping"
      },
      {
        "label": "sliding",
        "text": "sliding"
      },
      {
        "label": "slipping",
        "text": "slipping"
      },
      {
        "label": "smelling",
        "text": "smelling"
      },
      {
        "label": "smoking",
        "text": "smoking"
      },
      {
        "label": "sneezing",
        "text": "sneezing"
      },
      {
        "label": "snowing",
        "text": "snowing"
      },
      {
        "label": "spanking",
        "text": "spanking"
      },
      {
        "label": "spilling",
        "text": "spilling"
      },
      {
        "label": "spinning",
        "text": "spinning"
      },
      {
        "label": "spitting",
        "text": "spitting"
      },
      {
        "label": "splashing",
        "text": "splashing"
      },
      {
        "label": "spooning",
        "text": "spooning"
      },
      {
        "label": "spraying",
        "text": "spraying"
      },
      {
        "label": "squeezing",
        "text": "squeezing"
      },
      {
        "label": "squinting",
        "text": "squinting"
      },
      {
        "label": "squirting liquid",
        "text": "squirting_liquid"
      },
      {
        "label": "stacking",
        "text": "stacking"
      },
      {
        "label": "立っている",
        "text": "standing"
      },
      {
        "label": "staring",
        "text": "staring"
      },
      {
        "label": "stepping",
        "text": "stepping"
      },
      {
        "label": "stomping",
        "text": "stomping"
      },
      {
        "label": "strangling",
        "text": "strangling"
      },
      {
        "label": "struggling",
        "text": "struggling"
      },
      {
        "label": "studying",
        "text": "studying"
      },
      {
        "label": "sulking",
        "text": "sulking"
      },
      {
        "label": "summoning",
        "text": "summoning"
      },
      {
        "label": "sunbathing",
        "text": "sunbathing"
      },
      {
        "label": "surfing",
        "text": "surfing"
      },
      {
        "label": "swaying",
        "text": "swaying"
      },
      {
        "label": "tail fondling",
        "text": "tail_fondling"
      },
      {
        "label": "talking",
        "text": "talking"
      },
      {
        "label": "teaching",
        "text": "teaching"
      },
      {
        "label": "text messaging",
        "text": "text_messaging"
      },
      {
        "label": "thinking",
        "text": "thinking"
      },
      {
        "label": "throwing",
        "text": "throwing"
      },
      {
        "label": "tickling",
        "text": "tickling"
      },
      {
        "label": "touching",
        "text": "touching"
      },
      {
        "label": "training",
        "text": "training"
      },
      {
        "label": "trembling",
        "text": "trembling"
      },
      {
        "label": "trolling",
        "text": "trolling"
      },
      {
        "label": "twitching",
        "text": "twitching"
      },
      {
        "label": "tying",
        "text": "tying"
      },
      {
        "label": "typing",
        "text": "typing"
      },
      {
        "label": "unsheathing",
        "text": "unsheathing"
      },
      {
        "label": "unzipping",
        "text": "unzipping"
      },
      {
        "label": "vomiting",
        "text": "vomiting"
      },
      {
        "label": "wading",
        "text": "wading"
      },
      {
        "label": "waiting",
        "text": "waiting"
      },
      {
        "label": "walking",
        "text": "walking"
      },
      {
        "label": "warming",
        "text": "warming"
      },
      {
        "label": "washing",
        "text": "washing"
      },
      {
        "label": "watching",
        "text": "watching"
      },
      {
        "label": "waving",
        "text": "waving"
      },
      {
        "label": "whipping",
        "text": "whipping"
      },
      {
        "label": "whisking",
        "text": "whisking"
      },
      {
        "label": "whispering",
        "text": "whispering"
      },
      {
        "label": "whistling",
        "text": "whistling"
      },
      {
        "label": "working",
        "text": "working"
      },
      {
        "label": "wringing",
        "text": "wringing"
      },
      {
        "label": "zipping",
        "text": "zipping"
      },
      {
        "label": "battle",
        "text": "battle"
      },
      {
        "label": "bleeding",
        "text": "bleeding"
      },
      {
        "label": "blowing",
        "text": "blowing"
      },
      {
        "label": "bowling",
        "text": "bowling"
      },
      {
        "label": "boxing",
        "text": "boxing"
      },
      {
        "label": "mind control",
        "text": "mind_control"
      },
      {
        "label": "breast padding",
        "text": "breast_padding"
      },
      {
        "label": "building",
        "text": "building"
      },
      {
        "label": "bullfighting",
        "text": "bullfighting"
      },
      {
        "label": "burning",
        "text": "burning"
      },
      {
        "label": "camping",
        "text": "camping"
      },
      {
        "label": "carving",
        "text": "carving"
      },
      {
        "label": "cheating (relationship)",
        "text": "cheating_(relationship)"
      },
      {
        "label": "clapping",
        "text": "clapping"
      },
      {
        "label": "cling",
        "text": "cling"
      },
      {
        "label": "crossドレスing",
        "text": "crossdressing"
      },
      {
        "label": "dating",
        "text": "dating"
      },
      {
        "label": "dissolving",
        "text": "dissolving"
      },
      {
        "label": "drawing (action)",
        "text": "drawing_(action)"
      },
      {
        "label": "drowning",
        "text": "drowning"
      },
      {
        "label": "顔 stretching",
        "text": "face_stretching"
      },
      {
        "label": "fading",
        "text": "fading"
      },
      {
        "label": "fencing",
        "text": "fencing"
      },
      {
        "label": "fishing",
        "text": "fishing"
      },
      {
        "label": "flashing",
        "text": "flashing"
      },
      {
        "label": "flexing",
        "text": "flexing"
      },
      {
        "label": "foreshortening",
        "text": "foreshortening"
      },
      {
        "label": "frottage",
        "text": "frottage"
      },
      {
        "label": "金fish scooping",
        "text": "goldfish_scooping"
      },
      {
        "label": "grilling",
        "text": "grilling"
      },
      {
        "label": "hiking",
        "text": "hiking"
      },
      {
        "label": "hitchhiking",
        "text": "hitchhiking"
      },
      {
        "label": "horseback riding",
        "text": "horseback_riding"
      },
      {
        "label": "kidnapping",
        "text": "kidnapping"
      },
      {
        "label": "kiss",
        "text": "kiss"
      },
      {
        "label": "knitting",
        "text": "knitting"
      },
      {
        "label": "marching",
        "text": "marching"
      },
      {
        "label": "masturbation",
        "text": "masturbation"
      },
      {
        "label": "misunder立っている",
        "text": "misunderstanding"
      },
      {
        "label": "mixed-sex bathing",
        "text": "mixed-sex_bathing"
      },
      {
        "label": "mooning",
        "text": "mooning"
      },
      {
        "label": "painting (action)",
        "text": "painting_(action)"
      },
      {
        "label": "panicking",
        "text": "panicking"
      },
      {
        "label": "pose",
        "text": "pose"
      },
      {
        "label": "pout",
        "text": "pout"
      },
      {
        "label": "racing",
        "text": "racing"
      },
      {
        "label": "recording",
        "text": "recording"
      },
      {
        "label": "shipping (fandom)",
        "text": "shipping_(fandom)"
      },
      {
        "label": "rotting",
        "text": "rotting"
      },
      {
        "label": "rowing",
        "text": "rowing"
      },
      {
        "label": "scolding",
        "text": "scolding"
      },
      {
        "label": "sewing",
        "text": "sewing"
      },
      {
        "label": "shoplifting",
        "text": "shoplifting"
      },
      {
        "label": "skating",
        "text": "skating"
      },
      {
        "label": "skiing",
        "text": "skiing"
      }
    ]
  }
];
