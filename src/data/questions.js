export const questions = [
  // E (外向) vs I (内向) - 关注精力来源
  {
    id: 1,
    dimension: "E_I",
    text: "经过一周的高强度工作，到了周末你通常倾向于如何度过？",
    options: [
      { text: "和朋友们聚餐、参加活动，在热闹中补充能量", value: "E" },
      { text: "独自待在家里看书、追剧或睡觉，享受安静的时光", value: "I" }
    ]
  },
  {
    id: 2,
    dimension: "E_I",
    text: "在一个有很多陌生人的社交聚会上，你的常态是？",
    options: [
      { text: "主动找人搭话，很容易和大家打成一片", value: "E" },
      { text: "找个角落待着，或者只和认识的一两个人聊天", value: "I" }
    ]
  },
  {
    id: 3,
    dimension: "E_I",
    text: "遇到开心的事情或者有了新的想法，你更倾向于？",
    options: [
      { text: "第一时间找人分享，边说边理清思路", value: "E" },
      { text: "先在心里默默回味或思考，较少立刻表达出来", value: "I" }
    ]
  },
  {
    id: 4,
    dimension: "E_I",
    text: "你的朋友们通常会如何评价你的沟通风格？",
    options: [
      { text: "热情健谈，总是能快速给出回应", value: "E" },
      { text: "深思熟虑，往往想好了再说", value: "I" }
    ]
  },

  // S (感觉) vs N (直觉) - 关注收集信息的方式
  {
    id: 5,
    dimension: "S_N",
    text: "如果让你学习一项新技能，你更喜欢哪种学习方式？",
    options: [
      { text: "跟着详细的步骤指南，一步步进行实操练习", value: "S" },
      { text: "先了解背后的原理和整体框架，自己探索着学", value: "N" }
    ]
  },
  {
    id: 6,
    dimension: "S_N",
    text: "当别人向你描述一个新项目或新事物时，你最先关注的是？",
    options: [
      { text: "它具体的细节、现有的数据和实际的用途", value: "S" },
      { text: "它未来的潜力、宏大的愿景以及它与其他事物的联系", value: "N" }
    ]
  },
  {
    id: 7,
    dimension: "S_N",
    text: "回忆一段过去的经历时，你脑海中浮现的通常是？",
    options: [
      { text: "当时具体的场景、发生的事实和细节", value: "S" },
      { text: "当时的整体氛围、你的感受和那件事的意义", value: "N" }
    ]
  },
  {
    id: 8,
    dimension: "S_N",
    text: "你更倾向于被什么样的人或特质吸引？",
    options: [
      { text: "脚踏实地，有常识且务实的人", value: "S" },
      { text: "想象力丰富，总能提出新奇点子的人", value: "N" }
    ]
  },

  // T (思考) vs F (情感) - 关注做决定的方式
  {
    id: 9,
    dimension: "T_F",
    text: "当朋友遇到麻烦找你倾诉时，你的第一反应通常是？",
    options: [
      { text: "帮他分析问题的原因，并给出客观的解决建议", value: "T" },
      { text: "先安抚他的情绪，设身处地表达你的理解和支持", value: "F" }
    ]
  },
  {
    id: 10,
    dimension: "T_F",
    text: "在团队合作中，如果出现分歧，你认为最重要的是？",
    options: [
      { text: "找出最合理、最合乎逻辑的解决方案，哪怕有人不高兴", value: "T" },
      { text: "照顾每个人的感受，尽量达成和谐的共识", value: "F" }
    ]
  },
  {
    id: 11,
    dimension: "T_F",
    text: "你认为自己在做决定时，通常是基于什么？",
    options: [
      { text: "客观的事实、数据和公平的原则", value: "T" },
      { text: "个人的价值观、他人的感受以及人情世故", value: "F" }
    ]
  },
  {
    id: 12,
    dimension: "T_F",
    text: "面对批评，你通常会作何反应？",
    options: [
      { text: "分析批评是否客观合理，合理就接受", value: "T" },
      { text: "容易感到受伤，更在意对方批评时的态度和语气", value: "F" }
    ]
  },

  // J (判断) vs P (感知) - 关注对待世界的方式
  {
    id: 13,
    dimension: "J_P",
    text: "准备出去旅行时，你的计划方式更偏向于？",
    options: [
      { text: "提前定好机票酒店，并列出每天详细的行程安排", value: "J" },
      { text: "只定个大概的目的地，喜欢随性而为，走到哪算哪", value: "P" }
    ]
  },
  {
    id: 14,
    dimension: "J_P",
    text: "在工作中，面对截止日期（Deadline），你通常的做法是？",
    options: [
      { text: "提前规划好进度，按部就班完成，不喜欢拖延", value: "J" },
      { text: "不到最后一刻很难有灵感，经常在 Deadline 前极限操作", value: "P" }
    ]
  },
  {
    id: 15,
    dimension: "J_P",
    text: "你的生活或办公环境通常是怎样的？",
    options: [
      { text: "井井有条，东西都有固定的摆放位置", value: "J" },
      { text: "比较随意，只要自己能找到就行，有时略显杂乱", value: "P" }
    ]
  },
  {
    id: 16,
    dimension: "J_P",
    text: "对于“变化”，你的态度是？",
    options: [
      { text: "变化会打乱我的计划，让我感到有些焦虑或不适", value: "J" },
      { text: "变化总是带来新的可能性，我喜欢灵活应对", value: "P" }
    ]
  }
];
