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
        "label": "view from above",
        "text": "view_from_above"
      },
      {
        "label": "view from below",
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
        "label": "close-up",
        "text": "close-up"
      },
      {
        "label": "extreme close-up",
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
        "label": "full body",
        "text": "full_body"
      },
      {
        "label": "upper body",
        "text": "upper_body"
      },
      {
        "label": "lower body",
        "text": "lower_body"
      },
      {
        "label": "cowboy shot",
        "text": "cowboy_shot"
      },
      {
        "label": "from behind",
        "text": "from_behind"
      },
      {
        "label": "from side",
        "text": "from_side"
      },
      {
        "label": "from above",
        "text": "from_above"
      },
      {
        "label": "from below",
        "text": "from_below"
      },
      {
        "label": "looking at viewer",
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
        "label": "hair censor",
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
        "label": "black censor",
        "text": "black_censor"
      },
      {
        "label": "white censor",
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
        "label": "1girl",
        "text": "1girl"
      },
      {
        "label": "2girls",
        "text": "2girls"
      },
      {
        "label": "3girls",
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
        "label": "1boy",
        "text": "1boy"
      },
      {
        "label": "2boys",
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
        "label": "multiple girls",
        "text": "multiple_girls"
      },
      {
        "label": "multiple boys",
        "text": "multiple_boys"
      },
      {
        "label": "solo",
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
        "label": "vibrant colors",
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
        "label": "focus on face",
        "text": "focus_on_face"
      },
      {
        "label": "focus on eyes",
        "text": "focus_on_eyes"
      },
      {
        "label": "focus on hair",
        "text": "focus_on_hair"
      },
      {
        "label": "focus on breasts",
        "text": "focus_on_breasts"
      },
      {
        "label": "focus on ass",
        "text": "focus_on_ass"
      },
      {
        "label": "focus on crotch",
        "text": "focus_on_crotch"
      },
      {
        "label": "focus on legs",
        "text": "focus_on_legs"
      },
      {
        "label": "focus on feet",
        "text": "focus_on_feet"
      },
      {
        "label": "focus on hands",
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
        "label": "face",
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
        "label": "breasts",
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
        "label": "ass",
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
        "label": "feet",
        "text": "feet"
      },
      {
        "label": "arms",
        "text": "arms"
      },
      {
        "label": "elbows",
        "text": "elbows"
      },
      {
        "label": "forearms",
        "text": "forearms"
      },
      {
        "label": "wrists",
        "text": "wrists"
      },
      {
        "label": "hands",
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
        "label": "ass",
        "text": "ass"
      },
      {
        "label": "ass focus",
        "text": "ass_focus"
      },
      {
        "label": "ass visible through thighs",
        "text": "ass_visible_through_thighs"
      },
      {
        "label": "ass support",
        "text": "ass_support"
      },
      {
        "label": "ass grab",
        "text": "ass_grab"
      },
      {
        "label": "ass smother",
        "text": "ass_smother"
      },
      {
        "label": "spread ass",
        "text": "spread_ass"
      },
      {
        "label": "ass cutout",
        "text": "ass_cutout"
      },
      {
        "label": "heart-shaped ass",
        "text": "heart-shaped_ass"
      },
      {
        "label": "plump ass",
        "text": "plump_ass"
      },
      {
        "label": "flat ass",
        "text": "flat_ass"
      }
    ]
  },
  {
    "name": "胸",
    "tags": [
      {
        "label": "breasts",
        "text": "breasts"
      },
      {
        "label": "small breasts",
        "text": "small_breasts"
      },
      {
        "label": "medium breasts",
        "text": "medium_breasts"
      },
      {
        "label": "large breasts",
        "text": "large_breasts"
      },
      {
        "label": "huge breasts",
        "text": "huge_breasts"
      },
      {
        "label": "gigantic breasts",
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
        "label": "eyes",
        "text": "eyes"
      },
      {
        "label": "blue eyes",
        "text": "blue_eyes"
      },
      {
        "label": "red eyes",
        "text": "red_eyes"
      },
      {
        "label": "green eyes",
        "text": "green_eyes"
      },
      {
        "label": "yellow eyes",
        "text": "yellow_eyes"
      },
      {
        "label": "purple eyes",
        "text": "purple_eyes"
      },
      {
        "label": "brown eyes",
        "text": "brown_eyes"
      },
      {
        "label": "grey eyes",
        "text": "grey_eyes"
      },
      {
        "label": "black eyes",
        "text": "black_eyes"
      },
      {
        "label": "white eyes",
        "text": "white_eyes"
      },
      {
        "label": "heterochromia",
        "text": "heterochromia"
      },
      {
        "label": "glowing eyes",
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
        "label": "closed eyes",
        "text": "closed_eyes"
      },
      {
        "label": "one eye closed",
        "text": "one_eye_closed"
      },
      {
        "label": "half-closed eyes",
        "text": "half-closed_eyes"
      },
      {
        "label": "wide eyes",
        "text": "wide_eyes"
      },
      {
        "label": "looking at viewer",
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
        "label": "hair",
        "text": "hair"
      },
      {
        "label": "long hair",
        "text": "long_hair"
      },
      {
        "label": "short hair",
        "text": "short_hair"
      },
      {
        "label": "medium hair",
        "text": "medium_hair"
      },
      {
        "label": "very long hair",
        "text": "very_long_hair"
      },
      {
        "label": "twin tails",
        "text": "twin_tails"
      },
      {
        "label": "ponytail",
        "text": "ponytail"
      },
      {
        "label": "braids",
        "text": "braids"
      },
      {
        "label": "bun",
        "text": "bun"
      },
      {
        "label": "drill hair",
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
        "label": "hair over one eye",
        "text": "hair_over_one_eye"
      },
      {
        "label": "hair between eyes",
        "text": "hair_between_eyes"
      },
      {
        "label": "hair ornament",
        "text": "hair_ornament"
      },
      {
        "label": "hair ribbon",
        "text": "hair_ribbon"
      },
      {
        "label": "hair bow",
        "text": "hair_bow"
      },
      {
        "label": "hair flower",
        "text": "hair_flower"
      },
      {
        "label": "hair clip",
        "text": "hair_clip"
      }
    ]
  },
  {
    "name": "髪の色",
    "tags": [
      {
        "label": "blonde hair",
        "text": "blonde_hair"
      },
      {
        "label": "brown hair",
        "text": "brown_hair"
      },
      {
        "label": "black hair",
        "text": "black_hair"
      },
      {
        "label": "white hair",
        "text": "white_hair"
      },
      {
        "label": "grey hair",
        "text": "grey_hair"
      },
      {
        "label": "red hair",
        "text": "red_hair"
      },
      {
        "label": "pink hair",
        "text": "pink_hair"
      },
      {
        "label": "blue hair",
        "text": "blue_hair"
      },
      {
        "label": "green hair",
        "text": "green_hair"
      },
      {
        "label": "purple hair",
        "text": "purple_hair"
      },
      {
        "label": "orange hair",
        "text": "orange_hair"
      },
      {
        "label": "multicolored hair",
        "text": "multicolored_hair"
      },
      {
        "label": "gradient hair",
        "text": "gradient_hair"
      },
      {
        "label": "streaked hair",
        "text": "streaked_hair"
      }
    ]
  },
  {
    "name": "髪型",
    "tags": [
      {
        "label": "straight hair",
        "text": "straight_hair"
      },
      {
        "label": "wavy hair",
        "text": "wavy_hair"
      },
      {
        "label": "curly hair",
        "text": "curly_hair"
      },
      {
        "label": "messy hair",
        "text": "messy_hair"
      },
      {
        "label": "twin tails",
        "text": "twin_tails"
      },
      {
        "label": "side ponytail",
        "text": "side_ponytail"
      },
      {
        "label": "high ponytail",
        "text": "high_ponytail"
      },
      {
        "label": "low ponytail",
        "text": "low_ponytail"
      },
      {
        "label": "twin braids",
        "text": "twin_braids"
      },
      {
        "label": "single braid",
        "text": "single_braid"
      },
      {
        "label": "french braid",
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
        "label": "hair bun",
        "text": "hair_bun"
      },
      {
        "label": "drill hair",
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
        "label": "antenna hair",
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
        "label": "hair over shoulder",
        "text": "hair_over_shoulder"
      },
      {
        "label": "hair flaps",
        "text": "hair_flaps"
      }
    ]
  },
  {
    "name": "手",
    "tags": [
      {
        "label": "hands",
        "text": "hands"
      },
      {
        "label": "open hands",
        "text": "open_hands"
      },
      {
        "label": "clenched hands",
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
        "label": "hand on own face",
        "text": "hand_on_own_face"
      },
      {
        "label": "hand between legs",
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
        "label": "heart hands",
        "text": "heart_hands"
      },
      {
        "label": "finger gun",
        "text": "finger_gun"
      },
      {
        "label": "holding hands",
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
        "label": "heart hands",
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
        "label": "arms crossed",
        "text": "arms_crossed"
      },
      {
        "label": "hands on hips",
        "text": "hands_on_hips"
      }
    ]
  },
  {
    "name": "足",
    "tags": [
      {
        "label": "feet",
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
        "label": "crossed legs",
        "text": "crossed_legs"
      },
      {
        "label": "legs together",
        "text": "legs_together"
      },
      {
        "label": "spread legs",
        "text": "spread_legs"
      },
      {
        "label": "one leg up",
        "text": "one_leg_up"
      },
      {
        "label": "both legs up",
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
        "label": "choker",
        "base": "choker",
        "clothing": true
      },
      {
        "label": "necktie",
        "base": "necktie",
        "clothing": true
      },
      {
        "label": "bowtie",
        "text": "bowtie"
      },
      {
        "label": "scarf",
        "base": "scarf",
        "clothing": true
      },
      {
        "label": "neck ribbon",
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
        "label": "on bed",
        "text": "on_bed"
      },
      {
        "label": "on chair",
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
        "label": "on grass",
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
        "label": "sitting on",
        "text": "sitting_on"
      },
      {
        "label": "lying on",
        "text": "lying_on"
      },
      {
        "label": "standing on",
        "text": "standing_on"
      }
    ]
  },
  {
    "name": "姿勢",
    "tags": [
      {
        "label": "standing",
        "text": "standing"
      },
      {
        "label": "sitting",
        "text": "sitting"
      },
      {
        "label": "lying",
        "text": "lying"
      },
      {
        "label": "kneeling",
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
        "label": "bent over",
        "text": "bent_over"
      },
      {
        "label": "hands on knees",
        "text": "hands_on_knees"
      },
      {
        "label": "arms behind back",
        "text": "arms_behind_back"
      },
      {
        "label": "arms up",
        "text": "arms_up"
      },
      {
        "label": "arms behind head",
        "text": "arms_behind_head"
      },
      {
        "label": "legs crossed",
        "text": "legs_crossed"
      },
      {
        "label": "legs apart",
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
        "label": "pubic hair",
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
        "label": "blush",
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
        "label": "glasses",
        "text": "glasses"
      },
      {
        "label": "hairband",
        "text": "hairband"
      },
      {
        "label": "hair ornament",
        "text": "hair_ornament"
      },
      {
        "label": "hair beads",
        "text": "hair_beads"
      },
      {
        "label": "hair bobbles",
        "text": "hair_bobbles"
      },
      {
        "label": "hair bow",
        "text": "hair_bow"
      },
      {
        "label": "hairclip",
        "text": "hairclip"
      },
      {
        "label": "hair flower",
        "text": "hair_flower"
      },
      {
        "label": "hair ribbon",
        "text": "hair_ribbon"
      },
      {
        "label": "tress ribbon",
        "text": "tress_ribbon"
      },
      {
        "label": "hair scrunchie",
        "text": "hair_scrunchie"
      },
      {
        "label": "hair stick",
        "text": "hair_stick"
      },
      {
        "label": "hair tubes",
        "text": "hair_tubes"
      },
      {
        "label": "kanzashi",
        "text": "kanzashi"
      },
      {
        "label": "hat",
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
        "label": "headscarf",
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
        "label": "safety glasses",
        "text": "safety_glasses"
      },
      {
        "label": "sunglasses",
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
        "label": "choker",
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
        "label": "neck ribbon",
        "text": "neck_ribbon"
      },
      {
        "label": "neck ring",
        "text": "neck_ring"
      },
      {
        "label": "necktie",
        "base": "necktie",
        "clothing": true
      },
      {
        "label": "tie clip",
        "text": "tie_clip"
      },
      {
        "label": "scarf",
        "base": "scarf",
        "clothing": true
      },
      {
        "label": "scarf choker",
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
        "label": "arm ribbon",
        "text": "arm_ribbon"
      },
      {
        "label": "arm warmers",
        "text": "arm_warmers"
      },
      {
        "label": "bracelet",
        "text": "bracelet"
      },
      {
        "label": "bracer",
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
        "label": "gloves",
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
        "label": "leg ribbon",
        "text": "leg_ribbon"
      },
      {
        "label": "thigh ribbon",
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
        "label": "loose socks",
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
        "label": "cape",
        "base": "cape",
        "clothing": true
      },
      {
        "label": "capelet",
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
        "label": "shirt stay",
        "text": "shirt_stay"
      },
      {
        "label": "suspenders",
        "text": "suspenders"
      },
      {
        "label": "sweater guard",
        "text": "sweater_guard"
      },
      {
        "label": "underbust",
        "text": "underbust"
      },
      {
        "label": "waist cape",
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
        "label": "body jewelry",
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
        "label": "chatelaine",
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
        "label": "ribbon",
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
        "label": "tassel",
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
        "label": "hair bow",
        "text": "hair_bow"
      },
      {
        "label": "hair ribbon",
        "text": "hair_ribbon"
      },
      {
        "label": "hair tie",
        "text": "hair_tie"
      },
      {
        "label": "hairband",
        "text": "hairband"
      },
      {
        "label": "hat",
        "base": "hat",
        "clothing": true
      },
      {
        "label": "headband",
        "text": "headband"
      },
      {
        "label": "headdress",
        "text": "headdress"
      },
      {
        "label": "headscarf",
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
        "label": "blouse",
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
        "label": "coat",
        "base": "coat",
        "clothing": true
      },
      {
        "label": "compression shirt",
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
        "label": "dress",
        "base": "dress",
        "clothing": true
      },
      {
        "label": "halterneck",
        "text": "halterneck"
      },
      {
        "label": "hoodie",
        "base": "hoodie",
        "clothing": true
      },
      {
        "label": "jacket",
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
        "label": "shirt",
        "base": "shirt",
        "clothing": true
      },
      {
        "label": "shrug (clothing)",
        "text": "shrug_(clothing)"
      },
      {
        "label": "surcoat",
        "text": "surcoat"
      },
      {
        "label": "sweater",
        "base": "sweater",
        "clothing": true
      },
      {
        "label": "tabard",
        "text": "tabard"
      },
      {
        "label": "tailcoat",
        "text": "tailcoat"
      },
      {
        "label": "tank top",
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
        "label": "pants",
        "base": "pants",
        "clothing": true
      },
      {
        "label": "pelvic curtain",
        "text": "pelvic_curtain"
      },
      {
        "label": "petticoat",
        "text": "petticoat"
      },
      {
        "label": "sarong",
        "text": "sarong"
      },
      {
        "label": "shorts",
        "base": "shorts",
        "clothing": true
      },
      {
        "label": "skirt",
        "base": "skirt",
        "clothing": true
      },
      {
        "label": "kneehighs",
        "base": "kneehighs",
        "clothing": true
      },
      {
        "label": "leggings",
        "base": "leggings",
        "clothing": true
      },
      {
        "label": "leg warmers",
        "text": "leg_warmers"
      },
      {
        "label": "over-kneehighs",
        "text": "over-kneehighs"
      },
      {
        "label": "pantyhose",
        "text": "pantyhose"
      },
      {
        "label": "socks",
        "base": "socks",
        "clothing": true
      },
      {
        "label": "thighhighs",
        "base": "thighhighs",
        "clothing": true
      },
      {
        "label": "shoes",
        "base": "shoes",
        "clothing": true
      },
      {
        "label": "boots",
        "base": "boots",
        "clothing": true
      },
      {
        "label": "dress shoes",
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
        "label": "footwear ribbon",
        "text": "footwear_ribbon"
      },
      {
        "label": "high heels",
        "base": "high_heels",
        "clothing": true
      },
      {
        "label": "mary janes",
        "text": "mary_janes"
      },
      {
        "label": "pointy boots",
        "text": "pointy_boots"
      },
      {
        "label": "pointy shoes",
        "text": "pointy_shoes"
      },
      {
        "label": "sandals",
        "text": "sandals"
      },
      {
        "label": "monk shoes",
        "text": "monk_shoes"
      },
      {
        "label": "open-toe boots",
        "text": "open-toe_boots"
      },
      {
        "label": "open-toe shoes",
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
        "label": "apron",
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
        "label": "cape",
        "base": "cape",
        "clothing": true
      },
      {
        "label": "cassock",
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
        "label": "school uniform",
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
        "label": "bodystocking",
        "text": "bodystocking"
      },
      {
        "label": "bodysuit",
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
        "label": "swimsuit",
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
        "label": "checkered",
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
        "label": "dress flower",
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
        "label": "gold trim",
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
        "label": "ribbon trim",
        "text": "ribbon_trim"
      },
      {
        "label": "see-through clothes",
        "text": "see-through_clothes"
      },
      {
        "label": "silver trim",
        "text": "silver_trim"
      },
      {
        "label": "taut shirt",
        "text": "taut_shirt"
      },
      {
        "label": "torn clothes",
        "text": "torn_clothes"
      },
      {
        "label": "white trim",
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
        "label": "elbow gloves",
        "text": "elbow_gloves"
      },
      {
        "label": "fingerless gloves",
        "text": "fingerless_gloves"
      },
      {
        "label": "partially fingerless gloves",
        "text": "partially_fingerless_gloves"
      },
      {
        "label": "fold-over gloves",
        "text": "fold-over_gloves"
      },
      {
        "label": "glove cuffs",
        "text": "glove_cuffs"
      },
      {
        "label": "half gloves",
        "text": "half_gloves"
      },
      {
        "label": "paw gloves",
        "text": "paw_gloves"
      },
      {
        "label": "cat paws",
        "text": "cat_paws"
      },
      {
        "label": "torn gloves",
        "text": "torn_gloves"
      },
      {
        "label": "layered gloves",
        "text": "layered_gloves"
      },
      {
        "label": "cross-laced gloves",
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
        "label": "mismatched gloves",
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
        "label": "uneven gloves",
        "text": "uneven_gloves"
      },
      {
        "label": "yugake",
        "text": "yugake"
      },
      {
        "label": "unworn gloves",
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
        "label": "aqua gloves",
        "text": "aqua_gloves"
      },
      {
        "label": "black gloves",
        "text": "black_gloves"
      },
      {
        "label": "blue gloves",
        "text": "blue_gloves"
      },
      {
        "label": "brown gloves",
        "text": "brown_gloves"
      },
      {
        "label": "green gloves",
        "text": "green_gloves"
      },
      {
        "label": "grey gloves",
        "text": "grey_gloves"
      },
      {
        "label": "multicolored gloves",
        "text": "multicolored_gloves"
      },
      {
        "label": "orange gloves",
        "text": "orange_gloves"
      },
      {
        "label": "pink gloves",
        "text": "pink_gloves"
      },
      {
        "label": "purple gloves",
        "text": "purple_gloves"
      },
      {
        "label": "red gloves",
        "text": "red_gloves"
      },
      {
        "label": "white gloves",
        "text": "white_gloves"
      },
      {
        "label": "yellow gloves",
        "text": "yellow_gloves"
      },
      {
        "label": "mechanical hands",
        "text": "mechanical_hands"
      },
      {
        "label": "baseball mitt",
        "text": "baseball_mitt"
      },
      {
        "label": "boxing gloves",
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
        "label": "aqua hat",
        "text": "aqua_hat"
      },
      {
        "label": "black hat",
        "text": "black_hat"
      },
      {
        "label": "blue hat",
        "text": "blue_hat"
      },
      {
        "label": "brown hat",
        "text": "brown_hat"
      },
      {
        "label": "green hat",
        "text": "green_hat"
      },
      {
        "label": "grey hat",
        "text": "grey_hat"
      },
      {
        "label": "orange hat",
        "text": "orange_hat"
      },
      {
        "label": "pink hat",
        "text": "pink_hat"
      },
      {
        "label": "purple hat",
        "text": "purple_hat"
      },
      {
        "label": "red hat",
        "text": "red_hat"
      },
      {
        "label": "white hat",
        "text": "white_hat"
      },
      {
        "label": "yellow hat",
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
        "label": "boater hat",
        "text": "boater_hat"
      },
      {
        "label": "boonie hat",
        "text": "boonie_hat"
      },
      {
        "label": "bowler hat",
        "text": "bowler_hat"
      },
      {
        "label": "bucket hat",
        "text": "bucket_hat"
      },
      {
        "label": "campaign hat",
        "text": "campaign_hat"
      },
      {
        "label": "cavalier hat",
        "text": "cavalier_hat"
      },
      {
        "label": "cloche hat",
        "text": "cloche_hat"
      },
      {
        "label": "cowboy hat",
        "text": "cowboy_hat"
      },
      {
        "label": "straw hat",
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
        "label": "gat (hat)",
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
        "label": "picture hat",
        "text": "picture_hat"
      },
      {
        "label": "pirate hat",
        "text": "pirate_hat"
      },
      {
        "label": "pith helmet",
        "text": "pith_helmet"
      },
      {
        "label": "porkpie hat",
        "text": "porkpie_hat"
      },
      {
        "label": "shampoo hat",
        "text": "shampoo_hat"
      },
      {
        "label": "sombrero",
        "text": "sombrero"
      },
      {
        "label": "sun hat",
        "text": "sun_hat"
      },
      {
        "label": "top hat",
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
        "label": "tulip hat",
        "text": "tulip_hat"
      },
      {
        "label": "witch hat",
        "text": "witch_hat"
      },
      {
        "label": "wizard hat",
        "text": "wizard_hat"
      },
      {
        "label": "ayam hat",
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
        "label": "chef hat",
        "text": "chef_hat"
      },
      {
        "label": "coif",
        "text": "coif"
      },
      {
        "label": "dixie cup hat",
        "text": "dixie_cup_hat"
      },
      {
        "label": "donald duck sailor hat",
        "text": "donald_duck_sailor_hat"
      },
      {
        "label": "dunce cap",
        "text": "dunce_cap"
      },
      {
        "label": "fez hat",
        "text": "fez_hat"
      },
      {
        "label": "flight attendant hat",
        "text": "flight_attendant_hat"
      },
      {
        "label": "fur hat",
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
        "label": "party hat",
        "text": "party_hat"
      },
      {
        "label": "papakha",
        "text": "papakha"
      },
      {
        "label": "pillbox hat",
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
        "label": "sailor hat",
        "text": "sailor_hat"
      },
      {
        "label": "sajkaca",
        "text": "sajkaca"
      },
      {
        "label": "santa hat",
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
        "label": "tengai (hat)",
        "text": "tengai_(hat)"
      },
      {
        "label": "tokin hat",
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
        "label": "hard hat",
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
        "label": "dalachi (headdress)",
        "text": "dalachi_(headdress)"
      },
      {
        "label": "futou",
        "text": "futou"
      },
      {
        "label": "headscarf",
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
        "label": "zhuang hat",
        "text": "zhuang_hat"
      },
      {
        "label": "animal hat",
        "text": "animal_hat"
      },
      {
        "label": "eggshell hat",
        "text": "eggshell_hat"
      },
      {
        "label": "pumpkin hat",
        "text": "pumpkin_hat"
      },
      {
        "label": "adjusting headwear",
        "text": "adjusting_headwear"
      },
      {
        "label": "backwards hat",
        "text": "backwards_hat"
      },
      {
        "label": "hand on headwear",
        "text": "hand_on_headwear"
      },
      {
        "label": "hat basket",
        "text": "hat_basket"
      },
      {
        "label": "hat loss",
        "text": "hat_loss"
      },
      {
        "label": "hat on chest",
        "text": "hat_on_chest"
      },
      {
        "label": "hat over eyes",
        "text": "hat_over_eyes"
      },
      {
        "label": "hat over one eye",
        "text": "hat_over_one_eye"
      },
      {
        "label": "hat tip",
        "text": "hat_tip"
      },
      {
        "label": "holding unworn hat",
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
        "label": "torn hat",
        "text": "torn_hat"
      },
      {
        "label": "unworn hat",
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
        "label": "hat bow",
        "text": "hat_bow"
      },
      {
        "label": "hat feather",
        "text": "hat_feather"
      },
      {
        "label": "hat flower",
        "text": "hat_flower"
      },
      {
        "label": "hat ornament",
        "text": "hat_ornament"
      },
      {
        "label": "hat ribbon",
        "text": "hat_ribbon"
      },
      {
        "label": "hat with ears",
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
        "label": "socks",
        "base": "socks",
        "clothing": true
      },
      {
        "label": "kneehighs",
        "base": "kneehighs",
        "clothing": true
      },
      {
        "label": "over-kneehighs",
        "text": "over-kneehighs"
      },
      {
        "label": "thighhighs",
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
        "label": "leggings",
        "base": "leggings",
        "clothing": true
      },
      {
        "label": "gradient legwear",
        "text": "gradient_legwear"
      },
      {
        "label": "multicolored legwear",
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
        "label": "checkered legwear",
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
        "label": "armored legwear",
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
        "label": "layered legwear",
        "text": "layered_legwear"
      },
      {
        "label": "pantyhose under shorts",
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
        "label": "zebra mask",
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
        "label": "facial hair through mask",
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
        "label": "mask bikini",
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
        "label": "mask on hat",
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
        "label": "aqua mask",
        "text": "aqua_mask"
      },
      {
        "label": "black mask",
        "text": "black_mask"
      },
      {
        "label": "blue mask",
        "text": "blue_mask"
      },
      {
        "label": "brown mask",
        "text": "brown_mask"
      },
      {
        "label": "green mask",
        "text": "green_mask"
      },
      {
        "label": "grey mask",
        "text": "grey_mask"
      },
      {
        "label": "orange mask",
        "text": "orange_mask"
      },
      {
        "label": "pink mask",
        "text": "pink_mask"
      },
      {
        "label": "purple mask",
        "text": "purple_mask"
      },
      {
        "label": "red mask",
        "text": "red_mask"
      },
      {
        "label": "white mask",
        "text": "white_mask"
      },
      {
        "label": "yellow mask",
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
        "label": "bodysuit",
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
        "label": "ass cutout",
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
        "label": "aqua sleeves",
        "text": "aqua_sleeves"
      },
      {
        "label": "black sleeves",
        "text": "black_sleeves"
      },
      {
        "label": "blue sleeves",
        "text": "blue_sleeves"
      },
      {
        "label": "brown sleeves",
        "text": "brown_sleeves"
      },
      {
        "label": "green sleeves",
        "text": "green_sleeves"
      },
      {
        "label": "grey sleeves",
        "text": "grey_sleeves"
      },
      {
        "label": "orange sleeves",
        "text": "orange_sleeves"
      },
      {
        "label": "pink sleeves",
        "text": "pink_sleeves"
      },
      {
        "label": "purple sleeves",
        "text": "purple_sleeves"
      },
      {
        "label": "red sleeves",
        "text": "red_sleeves"
      },
      {
        "label": "white sleeves",
        "text": "white_sleeves"
      },
      {
        "label": "yellow sleeves",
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
        "label": "layered sleeves",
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
        "label": "hands in opposite sleeves",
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
        "label": "sleeveless dress",
        "text": "sleeveless_dress"
      },
      {
        "label": "sleeveless duster",
        "text": "sleeveless_duster"
      },
      {
        "label": "sleeveless hoodie",
        "text": "sleeveless_hoodie"
      },
      {
        "label": "sleeveless jacket",
        "text": "sleeveless_jacket"
      },
      {
        "label": "sleeveless kimono",
        "text": "sleeveless_kimono"
      },
      {
        "label": "sleeveless shirt",
        "text": "sleeveless_shirt"
      },
      {
        "label": "sleeveless sweater",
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
        "label": "bikini",
        "base": "bikini",
        "clothing": true
      },
      {
        "label": "rash guard",
        "text": "rash_guard"
      },
      {
        "label": "old-fashioned swimsuit",
        "text": "old-fashioned_swimsuit"
      },
      {
        "label": "one-piece swimsuit",
        "base": "one-piece_swimsuit",
        "clothing": true
      },
      {
        "label": "slingshot swimsuit",
        "text": "slingshot_swimsuit"
      },
      {
        "label": "bow swimsuit",
        "text": "bow_swimsuit"
      },
      {
        "label": "frilled one-piece swimsuit",
        "text": "frilled_one-piece_swimsuit"
      },
      {
        "label": "frilled bikini",
        "text": "frilled_bikini"
      },
      {
        "label": "highleg one-piece swimsuit",
        "text": "highleg_one-piece_swimsuit"
      },
      {
        "label": "highleg bikini",
        "text": "highleg_bikini"
      },
      {
        "label": "polka dot swimsuit",
        "text": "polka_dot_swimsuit"
      },
      {
        "label": "polka dot bikini",
        "text": "polka_dot_bikini"
      },
      {
        "label": "striped one-piece swimsuit",
        "text": "striped_one-piece_swimsuit"
      },
      {
        "label": "striped bikini",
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
        "label": "legskin",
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
        "label": "adjusting swimsuit",
        "text": "adjusting_swimsuit"
      },
      {
        "label": "bikini top lift",
        "text": "bikini_top_lift"
      },
      {
        "label": "bikini bottom only",
        "text": "bikini_bottom_only"
      },
      {
        "label": "bikini top only",
        "text": "bikini_top_only"
      },
      {
        "label": "hand under swimsuit",
        "text": "hand_under_swimsuit"
      },
      {
        "label": "impossible swimsuit",
        "text": "impossible_swimsuit"
      },
      {
        "label": "swim cap",
        "text": "swim_cap"
      },
      {
        "label": "swimsuit aside",
        "text": "swimsuit_aside"
      },
      {
        "label": "swimsuit costume",
        "text": "swimsuit_costume"
      },
      {
        "label": "one-piece swimsuit pull",
        "text": "one-piece_swimsuit_pull"
      },
      {
        "label": "bikini bottom pull",
        "text": "bikini_bottom_pull"
      },
      {
        "label": "bikini top pull",
        "text": "bikini_top_pull"
      },
      {
        "label": "swimsuit under clothes",
        "text": "swimsuit_under_clothes"
      },
      {
        "label": "torn swimsuit",
        "text": "torn_swimsuit"
      },
      {
        "label": "aqua one-piece swimsuit",
        "text": "aqua_one-piece_swimsuit"
      },
      {
        "label": "black one-piece swimsuit",
        "text": "black_one-piece_swimsuit"
      },
      {
        "label": "blue one-piece swimsuit",
        "text": "blue_one-piece_swimsuit"
      },
      {
        "label": "brown one-piece swimsuit",
        "text": "brown_one-piece_swimsuit"
      },
      {
        "label": "green one-piece swimsuit",
        "text": "green_one-piece_swimsuit"
      },
      {
        "label": "grey one-piece swimsuit",
        "text": "grey_one-piece_swimsuit"
      },
      {
        "label": "orange one-piece swimsuit",
        "text": "orange_one-piece_swimsuit"
      },
      {
        "label": "pink one-piece swimsuit",
        "text": "pink_one-piece_swimsuit"
      },
      {
        "label": "red one-piece swimsuit",
        "text": "red_one-piece_swimsuit"
      },
      {
        "label": "purple one-piece swimsuit",
        "text": "purple_one-piece_swimsuit"
      },
      {
        "label": "white one-piece swimsuit",
        "text": "white_one-piece_swimsuit"
      },
      {
        "label": "yellow one-piece swimsuit",
        "text": "yellow_one-piece_swimsuit"
      },
      {
        "label": "gold one-piece swimsuit",
        "text": "gold_one-piece_swimsuit"
      },
      {
        "label": "silver one-piece swimsuit",
        "text": "silver_one-piece_swimsuit"
      }
    ]
  },
  {
    "name": "眼鏡・アイウェア",
    "tags": [
      {
        "label": "aqua-framed eyewear",
        "text": "aqua-framed_eyewear"
      },
      {
        "label": "black-framed eyewear",
        "text": "black-framed_eyewear"
      },
      {
        "label": "blue-framed eyewear",
        "text": "blue-framed_eyewear"
      },
      {
        "label": "brown-framed eyewear",
        "text": "brown-framed_eyewear"
      },
      {
        "label": "green-framed eyewear",
        "text": "green-framed_eyewear"
      },
      {
        "label": "grey-framed eyewear",
        "text": "grey-framed_eyewear"
      },
      {
        "label": "orange-framed eyewear",
        "text": "orange-framed_eyewear"
      },
      {
        "label": "pink-framed eyewear",
        "text": "pink-framed_eyewear"
      },
      {
        "label": "purple-framed eyewear",
        "text": "purple-framed_eyewear"
      },
      {
        "label": "red-framed eyewear",
        "text": "red-framed_eyewear"
      },
      {
        "label": "white-framed eyewear",
        "text": "white-framed_eyewear"
      },
      {
        "label": "two-tone eyewear",
        "text": "two-tone_eyewear"
      },
      {
        "label": "yellow-framed eyewear",
        "text": "yellow-framed_eyewear"
      },
      {
        "label": "aqua-tinted eyewear",
        "text": "aqua-tinted_eyewear"
      },
      {
        "label": "blue-tinted eyewear",
        "text": "blue-tinted_eyewear"
      },
      {
        "label": "brown-tinted eyewear",
        "text": "brown-tinted_eyewear"
      },
      {
        "label": "gradient-tinted eyewear",
        "text": "gradient-tinted_eyewear"
      },
      {
        "label": "green-tinted eyewear",
        "text": "green-tinted_eyewear"
      },
      {
        "label": "grey-tinted eyewear",
        "text": "grey-tinted_eyewear"
      },
      {
        "label": "multicolor-tinted eyewear",
        "text": "multicolor-tinted_eyewear"
      },
      {
        "label": "orange-tinted eyewear",
        "text": "orange-tinted_eyewear"
      },
      {
        "label": "pink-tinted eyewear",
        "text": "pink-tinted_eyewear"
      },
      {
        "label": "purple-tinted eyewear",
        "text": "purple-tinted_eyewear"
      },
      {
        "label": "red-tinted eyewear",
        "text": "red-tinted_eyewear"
      },
      {
        "label": "yellow-tinted eyewear",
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
        "label": "teardrop-framed glasses",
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
        "label": "fogged glasses",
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
        "label": "3d glasses",
        "text": "3d_glasses"
      },
      {
        "label": "aviator glasses",
        "text": "aviator_glasses"
      },
      {
        "label": "coke-bottle glasses",
        "text": "coke-bottle_glasses"
      },
      {
        "label": "diving mask",
        "text": "diving_mask"
      },
      {
        "label": "novelty glasses",
        "text": "novelty_glasses"
      },
      {
        "label": "aviator goggles",
        "text": "aviator_goggles"
      },
      {
        "label": "groucho glasses",
        "text": "groucho_glasses"
      },
      {
        "label": "lorgnette",
        "text": "lorgnette"
      },
      {
        "label": "opaque glasses",
        "text": "opaque_glasses"
      },
      {
        "label": "opera glasses",
        "text": "opera_glasses"
      },
      {
        "label": "pince-nez",
        "text": "pince-nez"
      },
      {
        "label": "safety glasses",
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
        "label": "x-ray glasses",
        "text": "x-ray_glasses"
      },
      {
        "label": "aviator sunglasses",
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
        "label": "pixel sunglasses",
        "text": "pixel_sunglasses"
      }
    ]
  },
  {
    "name": "ファッションスタイル",
    "tags": [
      {
        "label": "ballet class clothes",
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
        "label": "classic lolita",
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
        "label": "streetwear",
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
        "label": "neo-classical clothes",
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
        "label": "eyeshadow",
        "text": "eyeshadow"
      },
      {
        "label": "eyeshadow under eye",
        "text": "eyeshadow_under_eye"
      },
      {
        "label": "smokey eyeshadow",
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
        "label": "applying own makeup",
        "text": "applying_own_makeup"
      },
      {
        "label": "applying another's makeup",
        "text": "applying_another's_makeup"
      },
      {
        "label": "lesbians doing makeup (meme)",
        "text": "lesbians_doing_makeup_(meme)"
      },
      {
        "label": "applying lipstick",
        "text": "applying_lipstick"
      },
      {
        "label": "applying rouge",
        "text": "applying_rouge"
      },
      {
        "label": "applying lipgloss",
        "text": "applying_lipgloss"
      },
      {
        "label": "applying eyeliner",
        "text": "applying_eyeliner"
      },
      {
        "label": "applying eyeshadow",
        "text": "applying_eyeshadow"
      },
      {
        "label": "applying mascara",
        "text": "applying_mascara"
      },
      {
        "label": "lipstick mark on hair",
        "text": "lipstick_mark_on_hair"
      },
      {
        "label": "lipstick mark on forehead",
        "text": "lipstick_mark_on_forehead"
      },
      {
        "label": "lipstick mark on face",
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
        "label": "lipstick mark on ass",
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
        "label": "dressing room",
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
        "label": "red lips",
        "text": "red_lips"
      },
      {
        "label": "orange lips",
        "text": "orange_lips"
      },
      {
        "label": "yellow lips",
        "text": "yellow_lips"
      },
      {
        "label": "green lips",
        "text": "green_lips"
      },
      {
        "label": "aqua lips",
        "text": "aqua_lips"
      },
      {
        "label": "blue lips",
        "text": "blue_lips"
      },
      {
        "label": "purple lips",
        "text": "purple_lips"
      },
      {
        "label": "pink lips",
        "text": "pink_lips"
      },
      {
        "label": "white lips",
        "text": "white_lips"
      },
      {
        "label": "grey lips",
        "text": "grey_lips"
      },
      {
        "label": "black lips",
        "text": "black_lips"
      },
      {
        "label": "multicolored lips",
        "text": "multicolored_lips"
      },
      {
        "label": "red eyeshadow",
        "text": "red_eyeshadow"
      },
      {
        "label": "orange eyeshadow",
        "text": "orange_eyeshadow"
      },
      {
        "label": "yellow eyeshadow",
        "text": "yellow_eyeshadow"
      },
      {
        "label": "green eyeshadow",
        "text": "green_eyeshadow"
      },
      {
        "label": "aqua eyeshadow",
        "text": "aqua_eyeshadow"
      },
      {
        "label": "blue eyeshadow",
        "text": "blue_eyeshadow"
      },
      {
        "label": "purple eyeshadow",
        "text": "purple_eyeshadow"
      },
      {
        "label": "pink eyeshadow",
        "text": "pink_eyeshadow"
      },
      {
        "label": "white eyeshadow",
        "text": "white_eyeshadow"
      },
      {
        "label": "grey eyeshadow",
        "text": "grey_eyeshadow"
      },
      {
        "label": "black eyeshadow",
        "text": "black_eyeshadow"
      },
      {
        "label": "multicolored eyeshadow",
        "text": "multicolored_eyeshadow"
      },
      {
        "label": "colored eyelashes",
        "text": "colored_eyelashes"
      },
      {
        "label": "lip balm",
        "text": "lip_balm"
      },
      {
        "label": "sticker on face",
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
        "label": "hair rollers",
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
        "label": "facepaint",
        "text": "facepaint"
      },
      {
        "label": "face jewel",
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
        "label": "undressing",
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
        "label": "bikini bottom aside",
        "text": "bikini_bottom_aside"
      },
      {
        "label": "bikini pull",
        "text": "bikini_pull"
      },
      {
        "label": "cape lift",
        "text": "cape_lift"
      },
      {
        "label": "lifting covers",
        "text": "lifting_covers"
      },
      {
        "label": "untied bikini bottom",
        "text": "untied_bikini_bottom"
      },
      {
        "label": "untied bikini top",
        "text": "untied_bikini_top"
      },
      {
        "label": "open bra",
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
        "label": "swimsuit aside",
        "text": "swimsuit_aside"
      },
      {
        "label": "one-piece swimsuit pull",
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
        "label": "bare arms",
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
        "label": "open coat",
        "text": "open_coat"
      },
      {
        "label": "open collar",
        "text": "open_collar"
      },
      {
        "label": "dress pull",
        "text": "dress_pull"
      },
      {
        "label": "open hoodie",
        "text": "open_hoodie"
      },
      {
        "label": "open jacket",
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
        "label": "shirt aside",
        "text": "shirt_aside"
      },
      {
        "label": "topless male",
        "text": "topless_male"
      },
      {
        "label": "no shirt",
        "text": "no_shirt"
      },
      {
        "label": "open shirt",
        "text": "open_shirt"
      },
      {
        "label": "shirt lift",
        "text": "shirt_lift"
      },
      {
        "label": "shirt pull",
        "text": "shirt_pull"
      },
      {
        "label": "shirt slip",
        "text": "shirt_slip"
      },
      {
        "label": "sweater lift",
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
        "label": "bare legs",
        "text": "bare_legs"
      },
      {
        "label": "dress lift",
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
        "label": "no pants",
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
        "label": "ass cutout",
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
        "label": "dress aside",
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
        "label": "no panties",
        "text": "no_panties"
      },
      {
        "label": "panties aside",
        "text": "panties_aside"
      },
      {
        "label": "pants pull",
        "text": "pants_pull"
      },
      {
        "label": "open pants",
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
        "label": "shorts aside",
        "text": "shorts_aside"
      },
      {
        "label": "open shorts",
        "text": "open_shorts"
      },
      {
        "label": "shorts pull",
        "text": "shorts_pull"
      },
      {
        "label": "skirt around one leg",
        "text": "skirt_around_one_leg"
      },
      {
        "label": "skirt around ankles",
        "text": "skirt_around_ankles"
      },
      {
        "label": "open skirt",
        "text": "open_skirt"
      },
      {
        "label": "skirt pull",
        "text": "skirt_pull"
      },
      {
        "label": "skirt lift",
        "text": "skirt_lift"
      },
      {
        "label": "naked apron",
        "text": "naked_apron"
      },
      {
        "label": "naked bandages",
        "text": "naked_bandages"
      },
      {
        "label": "naked cape",
        "text": "naked_cape"
      },
      {
        "label": "naked capelet",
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
        "label": "naked coat",
        "text": "naked_coat"
      },
      {
        "label": "naked hoodie",
        "text": "naked_hoodie"
      },
      {
        "label": "naked jacket",
        "text": "naked_jacket"
      },
      {
        "label": "naked overalls",
        "text": "naked_overalls"
      },
      {
        "label": "naked ribbon",
        "text": "naked_ribbon"
      },
      {
        "label": "naked robe",
        "text": "naked_robe"
      },
      {
        "label": "naked scarf",
        "text": "naked_scarf"
      },
      {
        "label": "naked sheet",
        "text": "naked_sheet"
      },
      {
        "label": "naked shirt",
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
        "label": "dress tug",
        "text": "dress_tug"
      },
      {
        "label": "shirt tug",
        "text": "shirt_tug"
      },
      {
        "label": "skirt tug",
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
        "label": "hairjob",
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
        "label": "covered penetration",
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
        "label": "naughty face",
        "text": "naughty_face"
      },
      {
        "label": "crossdressing",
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
        "label": "sex from behind",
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
        "label": "standing missionary",
        "text": "standing_missionary"
      },
      {
        "label": "belly riding",
        "text": "belly_riding"
      },
      {
        "label": "bound arms",
        "text": "bound_arms"
      },
      {
        "label": "bound breasts",
        "text": "bound_breasts"
      },
      {
        "label": "bound legs",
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
        "label": "arms bound apart",
        "text": "arms_bound_apart"
      },
      {
        "label": "legs bound apart",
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
        "label": "body writing",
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
        "label": "predicament bondage",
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
        "label": "brazen bull",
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
        "label": "holding coat",
        "text": "holding_coat"
      },
      {
        "label": "holding shirt",
        "text": "holding_shirt"
      },
      {
        "label": "holding shorts",
        "text": "holding_shorts"
      },
      {
        "label": "holding swimsuit",
        "text": "holding_swimsuit"
      },
      {
        "label": "holding underwear",
        "text": "holding_underwear"
      },
      {
        "label": "holding unworn cape",
        "text": "holding_unworn_cape"
      },
      {
        "label": "holding unworn dress",
        "text": "holding_unworn_dress"
      },
      {
        "label": "holding unworn jacket",
        "text": "holding_unworn_jacket"
      },
      {
        "label": "holding unworn skirt",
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
        "label": "holding unworn hat",
        "text": "holding_unworn_hat"
      },
      {
        "label": "holding unworn helmet",
        "text": "holding_unworn_helmet"
      },
      {
        "label": "holding unworn necktie",
        "text": "holding_unworn_necktie"
      },
      {
        "label": "holding unworn scarf",
        "text": "holding_unworn_scarf"
      },
      {
        "label": "holding hair ornament",
        "text": "holding_hair_ornament"
      },
      {
        "label": "holding hair tie",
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
        "label": "holding another's hair",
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
        "label": "holding hands",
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
        "label": "holding own hair",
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
        "label": "holding branch",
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
        "label": "glass door",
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
        "label": "holding glass door",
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
        "label": "prostate massager",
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
        "label": "vibrator",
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
        "label": "chastity bra",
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
        "label": "bedroom",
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
        "label": "classroom",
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
        "label": "dressing room",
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
        "label": "library",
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
        "label": "grasslands",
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
        "label": "aquarium",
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
        "label": "bowling alley",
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
        "label": "greenhouse",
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
        "label": "library",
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
        "label": "school",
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
        "label": "cityscape",
        "text": "cityscape"
      },
      {
        "label": "landscape",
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
        "label": "applying makeup",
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
        "label": "dressing",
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
        "label": "drawing on another's face",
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
        "label": "flying",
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
        "label": "hairdressing",
        "text": "hairdressing"
      },
      {
        "label": "tucking hair",
        "text": "tucking_hair"
      },
      {
        "label": "twirling hair",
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
        "label": "hatching",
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
        "label": "lying",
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
        "label": "pantsing",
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
        "label": "presenting own body",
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
        "label": "shading eyes",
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
        "label": "sitting",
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
        "label": "standing",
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
        "label": "crossdressing",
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
        "label": "face stretching",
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
        "label": "goldfish scooping",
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
        "label": "misunderstanding",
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
