/* Dedicated Bespoke Christmas Edition — 王荣嘉 */
(function (global) {
  'use strict';
  const ONLY_PROFILE = {
  "id": "wangrongjia",
  "name": "王荣嘉",
  "shortName": "王荣嘉",
  "relation": "好朋友",
  "badge": "✦ 致好友 王荣嘉 · Merry Christmas",
  "pageTitle": "致朋友 王荣嘉 · 2026 圣诞奇境",
  "igniteLabel": "点亮萨兰雪镇 · 致朋友王荣嘉",
  "eiffelSlogan": "MERRY CHRISTMAS · 祝好友 王荣嘉 万事胜意",
  "fwNameText": "王荣嘉",
  "fwPhraseText": "万事胜意",
  "santaGreetingSub": "圣诞老人把五份惊喜礼盒留在了树下 · 致朋友 王荣嘉",
  "flowerTitle": "一路繁花 · 致朋友 王荣嘉",
  "flowerSub": "祝王荣嘉新岁自由明媚、惊喜常伴、万事胜意 ✦",
  "cosmosTitle": "致朋友 · 王荣嘉",
  "cosmosLine1": "愿极光雪谷、发光花莲与巴黎星塔，见证你新一年的闪耀时刻",
  "cosmosLine2": "2026 圣诞快乐 · 好运爆棚 · 岁岁常欢愉 ✦",
  "postcardSubtitle": "致朋友  王荣嘉  ·  2026 圣诞之夜",
  "postcardFooter": "祝朋友王荣嘉圣诞快乐 · 愿新岁精彩纷呈、自由闪耀",
  "defaultWishText": "王荣嘉，圣诞快乐！愿你新的一年好运爆棚、万事胜意、天天开心！",
  "defaultAuthor": "你的好朋友",
  "ticker": [
    "致朋友 王荣嘉 · 圣诞快乐！愿你新的一年自由闪耀、惊喜不断",
    "挪威极光、星海花莲与满天星烟火今晚为王荣嘉盛放 · 万事胜意",
    "点下方「烟花」放爆头散花、小狗、小猫、熊猫与「王荣嘉」字形烟花",
    "右键散开树体圆球碎片 · 走进繁花花园，点击任意花朵放大绽放"
  ],
  "wishes": [
    {
      "text": "王荣嘉，圣诞快乐！很高兴有你这么棒的朋友，愿你 2026 精彩纷呈、天天都有值得大笑的好事！",
      "author": "你的好朋友",
      "craft": "lantern",
      "yNorm": 0.78,
      "angle": 0.35
    },
    {
      "text": "圣诞老人驾着驯鹿雪橇飞过萨兰雪镇，亲手给王荣嘉送来五份好运礼盒，快拆开看看吧！",
      "author": "萨兰邮局",
      "craft": "bauble_gold",
      "yNorm": 0.64,
      "angle": 1.55
    },
    {
      "text": "右键散开圣诞树进入 3D 星境，郁金香、紫罗兰、吉野樱与蓝绣球全都是独立花朵，点哪朵都能近距离看它绽放！",
      "author": "花房向导",
      "craft": "snowflake",
      "yNorm": 0.5,
      "angle": 2.75
    },
    {
      "text": "愿王荣嘉在新的一年里，想做的事都能漂亮做成，走过的路一路繁花，遇到的全都是好人好事！",
      "author": "诚挚祝福",
      "craft": "bauble_ruby",
      "yNorm": 0.36,
      "angle": 3.95
    },
    {
      "text": "点下面「烟花」放一场「王荣嘉」和「万事胜意」字形烟花，还有超萌的小狗、小猫和熊猫哦！",
      "author": "烟火小分队",
      "craft": "bell",
      "yNorm": 0.7,
      "angle": 4.95
    },
    {
      "text": "站在巴黎山坡上远眺挂着你名字标语的埃菲尔铁塔，看满天星般的烟花在夜空连绵绽放！",
      "author": "巴黎山坡",
      "craft": "crystal",
      "yNorm": 0.22,
      "angle": 5.8
    },
    {
      "text": "愿所有压力与小烦恼都随落雪消融，祝王荣嘉每天活力满满、吃好玩好睡香香！",
      "author": "暖冬小确幸",
      "craft": "lantern",
      "yNorm": 0.56,
      "angle": 0.95
    },
    {
      "text": "2026 Merry Christmas 王荣嘉！祝我们永远保持热爱、友谊长存、越过越精彩！",
      "author": "Merry Christmas",
      "craft": "bauble_gold",
      "yNorm": 0.42,
      "angle": 2.15
    }
  ],
  "gifts": [
    {
      "title": "挚友贺礼 · 独立繁花花园",
      "eyebrow": "GIFT 01 · FOR FRIEND",
      "seal": "嘉",
      "body": "王荣嘉，圣诞快乐！\n右键散开圣诞树走进「繁花花园」，六种精致逼真的独立花朵均可点击放大特写并欣赏绽放！",
      "author": "你的好朋友"
    },
    {
      "title": "弯月雪橇 · 好运派送",
      "eyebrow": "GIFT 02 · SANTA EXPRESS",
      "seal": "鹿",
      "body": "圣诞老人自弯月启程，绕着雪镇与圣诞树把五份礼盒留在了树下，祝王荣嘉圣诞快乐、万事胜意！",
      "author": "萨兰弯月雪橇队"
    },
    {
      "title": "满天星与萌宠烟花秀",
      "eyebrow": "GIFT 03 · STARRY FIREWORKS",
      "seal": "焰",
      "body": "点底部「烟花」即可放爆头散花、满天星、小狗、小猫、熊猫，还有专属「王荣嘉」与「万事胜意」字形烟花！",
      "author": "萨兰烟火工坊"
    },
    {
      "title": "雪镇列车 · 精彩启程",
      "eyebrow": "GIFT 04 · JOY EXPRESS",
      "seal": "铃",
      "body": "呜—— 广场雪境列车欢快启程，满载幸运与好心情，陪伴王荣嘉迎接崭新一年！",
      "author": "雪镇列车长"
    },
    {
      "title": "2026 挚友上上签",
      "eyebrow": "GIFT 05 · FRIEND FORTUNE",
      "seal": "吉",
      "body": "【上上签 · 荣光嘉运】\n“王荣嘉，愿你自带光芒、好运长伴；所遇皆良善，所行皆坦途，新岁大放异彩！”",
      "author": "2026 圣诞祈愿匣"
    }
  ],
  "presets": [
    "王荣嘉，圣诞快乐！愿你新的一年好运爆棚、万事胜意！",
    "祝朋友王荣嘉自由明媚，每天都有值得开心的小惊喜！",
    "新的一年继续保持热爱，祝你顺风顺水、闪闪发光！"
  ]
};
  global.RECIPIENT_PROFILES = { "wangrongjia": ONLY_PROFILE };
  global.getActiveProfile = function () { return ONLY_PROFILE; };
})(window);
