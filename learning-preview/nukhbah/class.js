// Nukhbah study preview. Card IDs 1–260 refer to the original book order.
// C rows are additional teaching headings. Each row uses the cards.js field order.
// Class edits override fields by index in a copy of the original row.
const classAdditions = {
  "261": [
    "C",
    "42",
    "الْعِلْمُ الضَّرُورِيُّ",
    "يَقِينٌ يَحْصُلُ لَكَ مِنْ غَيْرِ حَاجَةٍ إِلَى تَرْتِيبِ الْأَدِلَّةِ.",
    "You know it for certain without having to work it out.",
    "تَرَى الْمَطَرَ يَنْزِلُ فَتَعْلَمُ أَنَّ السَّمَاءَ تُمْطِرُ.",
    "You see the rain falling. You know it’s raining.",
    "يَبْلُغُكَ خَبَرٌ مُتَوَاتِرٌ فَتَتَيَقَّنُهُ دُونَ فَحْصِ كُلِّ رَاوٍ.",
    "A report reaches you by so many independent routes that you’re sure of it without checking each narrator."
  ],
  "262": [
    "C",
    "56",
    "الظَّنُّ",
    "أَنْ يَتَرَجَّحَ عِنْدَكَ أَحَدُ الْأَمْرَيْنِ مَعَ بَقَاءِ احْتِمَالِ الْآخَرِ.",
    "One possibility looks more likely, but you still see a chance that the other is right.",
    "أَخْبَرَكَ ثِقَةٌ بِخَبَرٍ فَرَجَحَ عِنْدَكَ صِدْقُهُ، وَقَدْ يُخْطِئُ.",
    "You trust the person who told you, though they could have made a mistake.",
    "قَارَنْتَ لَفْظَيْنِ فَمِلْتَ إِلَى أَحَدِهِمَا دُونَ أَنْ تَجْزِمَ.",
    "You compare two wordings. One looks more likely to be right, but you aren’t certain."
  ],
  "263": [
    "C",
    "114-116",
    "الْمُدْرَجُ",
    "خَبَرٌ دَخَلَ فِي سَنَدِهِ أَوْ مَتْنِهِ مَا لَيْسَ مِنْهُ، مِنْ غَيْرِ بَيَانٍ يَفْصِلُ بَيْنَهُمَا.",
    "Something that belongs elsewhere gets mixed into the chain or the text. You can’t tell where one ends and the other begins.",
    "شَرَحَ رَاوٍ كَلِمَةً، فَنَقَلَ طَالِبٌ شَرْحَهُ مَعَ الْمَتْنِ كَأَنَّهُ مِنْهُ.",
    "A student includes the narrator’s explanation as if it were part of the original wording.",
    "لِجُمْلَةٍ سَنَدٌ آخَرُ، فَرُوِيَ الْكُلُّ بِالسَّنَدِ الْأَوَّلِ دُونَ بَيَانٍ.",
    "One sentence came through a different chain. The whole text gets passed on under the first chain without saying so."
  ],
  "264": [
    "C",
    "144",
    "الْمُخَضْرَمُ",
    "مَنْ أَدْرَكَ الْجَاهِلِيَّةَ وَالْإِسْلَامَ وَأَسْلَمَ، وَلَمْ يَرَ النَّبِيَّ ﷺ.",
    "Someone who lived through the pre-Islamic period and the rise of Islam, became Muslim and never saw the Prophet ﷺ.",
    "أَسْلَمَ رَجُلٌ فِي حَيَاةِ النَّبِيِّ ﷺ وَبَقِيَ فِي بَلَدِهِ فَلَمْ يَلْقَهُ، وَقَدْ أَدْرَكَ الْجَاهِلِيَّةَ.",
    "A man lived through both periods. He became Muslim during the Prophet’s lifetime but never met him.",
    "لَمْ يَرَ النَّبِيَّ ﷺ، وَقَدْ أَدْرَكَ الْعَهْدَيْنِ وَأَسْلَمَ بَعْدَ وَفَاتِهِ، ثُمَّ لَقِيَ صَحَابِيًّا.",
    "Another lived through both periods without seeing the Prophet ﷺ. He became Muslim after the Prophet’s death and later met a Companion."
  ],
  "265": [
    "C",
    "156-157",
    "السَّمَاعُ مِنْ لَفْظِ الشَّيْخِ",
    "أَنْ يَقْرَأَ الشَّيْخُ أَوْ يُحَدِّثَ مِنْ حِفْظِهِ وَالطَّالِبُ يَسْمَعُ.",
    "The teacher speaks and you listen. The teacher can read from a book or speak from memory.",
    "قَرَأَ الشَّيْخُ مِنْ كِتَابِهِ وَأَنَا أَسْمَعُ.",
    "I listened as the teacher read from his book.",
    "أَمْلَى الشَّيْخُ مِنْ حِفْظِهِ فَكَتَبْنَا مَا سَمِعْنَا.",
    "The teacher dictated from memory. We wrote down what we heard."
  ],
  "266": [
    "C",
    "157-158",
    "الْقِرَاءَةُ عَلَى الشَّيْخِ (الْعَرْضُ)",
    "أَنْ تَقْرَأَ عَلَى الشَّيْخِ أَوْ يَقْرَأَ غَيْرُكَ وَأَنْتَ تَسْمَعُ، وَالشَّيْخُ يُقِرُّ الْقِرَاءَةَ.",
    "A student reads aloud and the teacher checks the reading. You can be the reader or another student listening.",
    "قَرَأْتُ عَلَى الشَّيْخِ فَصَحَّحَ لِي اسْمًا.",
    "I read to the teacher, who corrected a name.",
    "قَرَأَ زَمِيلِي عَلَى الشَّيْخِ وَأَنَا أَسْمَعُ، فَأَقَرَّهُ الشَّيْخُ.",
    "My classmate read to the teacher while I listened. The teacher confirmed the reading."
  ],
  "267": [
    "C",
    "taq",
    "صَدُوقٌ",
    "رَاوٍ مَعْرُوفٌ بِالصِّدْقِ، قَصَرَ قَلِيلًا عَنْ دَرَجَةِ الثِّقَةِ فِي اصْطِلَاحِ ابْنِ حَجَرٍ فِي التَّقْرِيبِ.",
    "In Ibn Ḥajar’s Taqrīb, this narrator is truthful and ranks just below thiqah. You still check the rest of the chain.",
    "قَارِنْ بَيْنَ «ثِقَةٌ» وَ«صَدُوقٌ». الْأَوَّلُ أَعْلَى فِي هَذَا السُّلَّمِ.",
    "Compare thiqah and ṣadūq. The first is the stronger rating here.",
    "إِذَا قِيلَ «صَدُوقٌ سَيِّئُ الْحِفْظِ» فَذِكْرُ ضَعْفِ حِفْظِهِ يُغَيِّرُ الدَّرَجَةَ.",
    "If the critic adds “with a poor memory,” that puts the narrator a step lower."
  ],
  "268": [
    "C",
    "sunan",
    "السُّنَنُ",
    "كُتُبٌ تَجْمَعُ أَحَادِيثَ الْأَحْكَامِ وَتُرَتِّبُهَا عَلَى أَبْوَابِ الْفِقْهِ.",
    "These collections group hadiths about rulings by topic, such as prayer or buying and selling.",
    "تَبْحَثُ عَنِ الْوُضُوءِ فِي كِتَابِ الطَّهَارَةِ مِنْ سُنَنِ أَبِي دَاوُدَ.",
    "For wuḍūʾ, look under purification in Sunan Abī Dāwūd.",
    "تَبْحَثُ عَنْ أَحْكَامِ الصِّيَامِ فِي كِتَابِ الصِّيَامِ مِنْ سُنَنِ النَّسَائِيِّ.",
    "For fasting, look for the book of fasting in Sunan al-Nasāʾī."
  ],
  "269": [
    "C",
    "jami",
    "الْجَامِعُ",
    "كِتَابُ حَدِيثٍ يَجْمَعُ أَبْوَابًا مُتَنَوِّعَةً، مِنْهَا الْإِيمَانُ وَالْأَحْكَامُ وَالْآدَابُ وَالتَّفْسِيرُ.",
    "A wide-ranging hadith collection. It covers faith, practical rulings, manners, Qur’an commentary and more.",
    "تَجِدُ فِي جَامِعِ الْبُخَارِيِّ كِتَابَ الْإِيمَانِ وَكِتَابَ الصَّلَاةِ.",
    "Al-Bukhārī’s collection includes books on both faith and prayer.",
    "تَجِدُ فِي جَامِعِ التِّرْمِذِيِّ أَبْوَابًا فِي الْآدَابِ وَأُخْرَى فِي التَّفْسِيرِ.",
    "Al-Tirmidhī’s collection includes sections on manners and Qur’an commentary."
  ]
};

const classGroups = [
  [
    "الْخَبَرُ وَالْعِلْمُ",
    "Reports and certainty",
    [
      1,
      3,
      2,
      120,
      46,
      261,
      16,
      262
    ]
  ],
  [
    "عَدَدُ الطُّرُقِ",
    "Counting routes",
    [
      6,
      12,
      8,
      10,
      11,
      21,
      22
    ]
  ],
  [
    "دَرَجَاتُ الْحَدِيثِ",
    "Grading reports",
    [
      13,
      14,
      24,
      25,
      27,
      29,
      35,
      36,
      119,
      38
    ]
  ],
  [
    "مُقَارَنَةُ الرِّوَايَاتِ",
    "Comparing routes",
    [
      40,
      41,
      42,
      44,
      45,
      47,
      48,
      49
    ]
  ],
  [
    "الْعَمَلُ بِالْخَبَرِ",
    "When reports seem to clash",
    [
      50,
      52,
      54,
      55
    ]
  ],
  [
    "السَّقْطُ فِي الْإِسْنَادِ",
    "Gaps in a chain",
    [
      58,
      60,
      61,
      62,
      63,
      68,
      71
    ]
  ],
  [
    "الطَّعْنُ وَاخْتِلَافُ النَّقْلِ",
    "Problems with a report",
    [
      72,
      80,
      81,
      83,
      263,
      86,
      87,
      89,
      91,
      92
    ]
  ],
  [
    "حَالُ الرَّاوِي",
    "What we know about a narrator",
    [
      98,
      102,
      103,
      106,
      107,
      108,
      113,
      117
    ]
  ],
  [
    "إِلَى مَنْ يَنْتَهِي الْخَبَرُ؟",
    "Who said or did it?",
    [
      124,
      264,
      125,
      126,
      129,
      130,
      131,
      132
    ]
  ],
  [
    "الْعُلُوُّ وَالنُّزُولُ",
    "Shorter and longer chains",
    [
      135,
      136,
      137,
      138,
      139,
      141,
      142
    ]
  ],
  [
    "صِلَاتُ الرُّوَاةِ",
    "Connections between narrators",
    [
      143,
      144,
      145,
      146,
      149,
      150,
      153,
      154
    ]
  ],
  [
    "التَّحَمُّلُ وَالْأَدَاءُ",
    "How reports are passed on",
    [
      265,
      266,
      174,
      177,
      176,
      180,
      179,
      178,
      155,
      172
    ]
  ],
  [
    "تَمْيِيزُ الرُّوَاةِ وَنَقْدُهُمْ",
    "Identifying and assessing narrators",
    [
      184,
      185,
      186,
      189,
      194,
      195,
      207,
      267
    ]
  ],
  [
    "الْكُنَى وَالْأَنْسَابُ",
    "Names and affiliations",
    [
      230,
      231,
      232,
      240
    ]
  ],
  [
    "الْكُتُبُ وَأَسْبَابُ الْوُرُودِ",
    "Finding a report and its context",
    [
      256,
      268,
      269,
      259,
      260
    ]
  ]
];

const classEdits = {
  "1": {
    "2": "مُصْطَلَحُ الْحَدِيثِ",
    "3": "عِلْمٌ يُبَيِّنُ كَيْفَ نَدْرُسُ السَّنَدَ وَالْمَتْنَ لِنَعْرِفَ مَا يُقْبَلُ مِنَ الْأَخْبَارِ وَمَا يُرَدُّ.",
    "4": "This is how scholars study a report and the people who passed it on to decide whether they can rely on it."
  },
  "6": {
    "4": "At every stage, so many people pass it on that they couldn’t normally have agreed on a lie. It starts with something people witnessed and gives certainty."
  },
  "8": {
    "4": "At least three people pass it on at every stage, but it falls short of tawātur. A report can be well known without meeting that test."
  },
  "10": {
    "4": "Look at the stage with the fewest narrators. If there are exactly two, the report is ʿazīz."
  },
  "14": {
    "4": "There isn’t enough evidence to rely on this report on its own. The issue could be a missing link or a problem with a narrator."
  },
  "16": {
    "4": "Here you’re sure because you worked through the evidence. Ibn Ḥajar says extra clues can bring some āḥād reports to this point."
  },
  "21": {
    "4": "The report starts with just one route. It may spread widely later."
  },
  "24": {
    "2": "عَدَالَةُ الرَّاوِي",
    "3": "صِفَةٌ تَحْمِلُ الرَّاوِيَ عَلَى مُلَازَمَةِ التَّقْوَى وَالْمُرُوءَةِ.",
    "4": "The narrator is honest and known for upright conduct. Memory is a separate question."
  },
  "25": {
    "4": "You keep what you learned accurate until you pass it on, either from memory or from a well-kept copy."
  },
  "27": {
    "2": "اتِّصَالُ السَّنَدِ",
    "3": "أَنْ يَأْخُذَ كُلُّ رَاوٍ الْخَبَرَ عَمَّنْ فَوْقَهُ مُبَاشَرَةً، فَلَا يَسْقُطَ أَحَدٌ مِنَ السَّنَدِ.",
    "4": "Each narrator received the report from the person they name before them. The chain has no gap."
  },
  "29": {
    "4": "It’s sound on its own. The chain is complete, each narrator is upright and highly accurate, and there’s no clash with a stronger version or hidden flaw that harms the report."
  },
  "35": {
    "4": "It meets the same tests as ṣaḥīḥ, except that a narrator is a little less precise. The report still stands on its own."
  },
  "36": {
    "4": "It’s already ḥasan on its own. Other routes back it up strongly enough to raise it to ṣaḥīḥ."
  },
  "38": {
    "4": "With one route, the critic may be unsure whether to call it ḥasan or ṣaḥīḥ. With two, one route can be ḥasan and the other ṣaḥīḥ."
  },
  "40": {
    "4": "A trusted narrator gives an extra detail. Here we can accept it if it fits the stronger version."
  },
  "41": {
    "4": "Two trustworthy narrators disagree. The version with stronger support is the maḥfūẓ one."
  },
  "42": {
    "4": "A narrator we normally accept gives a version that clashes with a stronger one. This is the weaker side of that disagreement."
  },
  "44": {
    "4": "A weak narrator disagrees with a reliable one. The stronger version is called maʿrūf."
  },
  "45": {
    "4": "Here a weak narrator gives a version that clashes with a stronger one. The weak narrator’s version is called munkar."
  },
  "47": {
    "4": "Another narrator backs up the report through the same Companion. The wording may differ while the meaning stays the same.",
    "5": "يَرْوِي تِلْمِيذَانِ الْخَبَرَ نَفْسَهُ عَنْ صَحَابِيٍّ وَاحِدٍ.",
    "6": "Two students pass on the same report from one Companion.",
    "7": "يَخْتَلِفُ اللَّفْظُ قَلِيلًا وَيَبْقَى الْمَعْنَى وَاحِدًا، وَالصَّحَابِيُّ وَاحِدٌ.",
    "8": "The wording differs a little. The meaning and the Companion are the same."
  },
  "48": {
    "4": "A report from a different Companion backs up the same point. The words may match too.",
    "5": "يَرْوِي تِلْمِيذَانِ الْمَعْنَى نَفْسَهُ عَنْ صَحَابِيَّيْنِ مُخْتَلِفَيْنِ.",
    "6": "Two students pass on the same point, each from a different Companion.",
    "7": "يَتَّفِقُ اللَّفْظُ فِي الطَّرِيقَيْنِ، لَكِنَّ الصَّحَابِيَّ فِي كُلِّ طَرِيقٍ مُخْتَلِفٌ.",
    "8": "Even when the words match exactly, the second report comes from another Companion."
  },
  "60": {
    "4": "The person compiling the book leaves out one or more people in a row, starting at the compiler’s own end of the chain."
  },
  "61": {
    "4": "A Successor reports directly from the Prophet ﷺ and leaves out whoever was in between."
  },
  "68": {
    "4": "The narrator met the teacher, but heard this particular report through someone else. The phrasing hides that person."
  },
  "72": {
    "4": "A scholar points to a reason for questioning a narrator or a report. It could be a problem with accuracy, character or what we know about the person."
  },
  "83": {
    "4": "At first the report looks sound. Comparing its routes uncovers a hidden problem that affects whether you can rely on it."
  },
  "86": {
    "4": "Two parts of a chain or two parts of the wording have traded places.",
    "7": "فِي نَقْلِ قِصَّةٍ صَارَ الْمُعْطِي آخِذًا وَالْآخِذُ مُعْطِيًا.",
    "8": "In one retelling, the person who gave something becomes the person who received it."
  },
  "87": {
    "4": "One version adds a person to the chain. Stronger evidence shows that the two people on either side actually passed the report directly from one to the other."
  },
  "89": {
    "4": "Equally strong versions disagree. You can’t make them fit together or find a good reason to prefer one."
  },
  "91": {
    "4": "The written outline stays the same, but moving or changing the dots gives a different reading."
  },
  "102": {
    "4": "Only one student is known to pass on reports from each of these narrators. That student could pass on many reports."
  },
  "106": {
    "4": "We have the narrator’s name, but only one person reports from them and no qualified scholar has vouched for them."
  },
  "107": {
    "4": "At least two people report from this narrator, but we still lack a reliable assessment of their trustworthiness. Both names mean this here."
  },
  "113": {
    "4": "In this usage, the narrator is at least as likely to get something wrong as to get it right."
  },
  "119": {
    "4": "A route has a mild weakness. Another suitable route supports it, and together they reach ḥasan."
  },
  "120": {
    "4": "The isnād tells you who passed the report on from whom. Follow those names to reach the text."
  },
  "124": {
    "4": "A Companion met the Prophet ﷺ as a believer and died Muslim. Ibn Ḥajar includes someone who left Islam and later returned."
  },
  "125": {
    "4": "A Successor was a Muslim who met a Companion and died Muslim, without being a Companion themselves."
  },
  "126": {
    "4": "The report traces words, actions or approval back to the Prophet ﷺ, directly or by implication. You still have to check whether the report is sound."
  },
  "129": {
    "4": "The report stops at a Companion. It tells you what that Companion said or did."
  },
  "130": {
    "4": "The report stops at a Successor or someone later. Its chain can still be complete."
  },
  "132": {
    "4": "A Companion traces the report back to the Prophet ﷺ, and the chain looks complete."
  },
  "135": {
    "4": "The route has fewer people between you and the Prophet ﷺ than another route does."
  },
  "136": {
    "4": "You reach a particular scholar through fewer people. The rest of the chain back to the Prophet ﷺ could still be long."
  },
  "137": {
    "4": "You reach the author’s teacher without going through the author.",
    "8": "If the author is also in your route to that teacher, this comparison doesn’t apply."
  },
  "138": {
    "4": "Your route meets the author’s route one step further back, at the teacher of the author’s teacher."
  },
  "139": {
    "4": "Count the narrators back to the same source. You and the author get the same number."
  },
  "141": {
    "4": "Your chain has the same number of narrators as the chain of the author’s student."
  },
  "142": {
    "4": "Compare two routes to the same person. This is the one with more narrators in between."
  },
  "150": {
    "4": "The narrator gives a name that fits more than one teacher. Check which of them this student learned from."
  },
  "155": {
    "4": "These are the words a narrator uses to pass a report on. Some tell you exactly how they learned it. Others leave that open."
  },
  "172": {
    "4": "A narrator says “from” someone who lived at the same time. Ibn Ḥajar looks for evidence they met at least once and no reason to suspect a hidden link.",
    "6": "If we know they met and there’s no concern about tadlīs, we can take “from” to mean the narrator heard it.",
    "8": "On this view, living at the same time is only part of the evidence."
  },
  "176": {
    "4": "Here the teacher gives written permission to pass the report on."
  },
  "184": {
    "4": "Different people have the same name and the same father’s name. Both names sound alike and are written alike."
  },
  "185": {
    "4": "Two names look alike in writing but sound different. Check the dots and vowels."
  },
  "189": {
    "4": "A ṭabaqah is a group of narrators close in age who learned from the same generation of teachers."
  },
  "194": {
    "4": "A scholar points out a problem with the narrator’s honesty, conduct or accuracy."
  },
  "195": {
    "4": "A scholar speaks in a narrator’s favor. The exact words tell you how strong that praise is."
  },
  "207": {
    "4": "This narrator is trustworthy in character and accurate in passing things on."
  },
  "230": {
    "4": "A kunyah is a name that usually starts with Abū or Umm, such as Abū ʿAbd Allāh."
  },
  "232": {
    "4": "This part of a person’s name can point to a family, tribe, place or trade."
  },
  "240": {
    "4": "The word mawlā can point to different ties between people. Check the person’s biography to see which one fits."
  },
  "256": {
    "4": "In these books you look up a Companion’s name to find the reports that came through them."
  },
  "259": {
    "4": "You recognize the report from a few words. The book then shows you the chains that lead to that report."
  },
  "260": {
    "2": "سَبَبُ وُرُودِ الْحَدِيثِ",
    "4": "What prompted this statement? Look for a report that tells you what someone asked or what happened just before it."
  }
};

const classNotes = {
  "14": [
    [
      "الْحَدِيثُ الضَّعِيفُ",
      "مَا لَمْ تَجْتَمِعْ فِيهِ صِفَاتُ الْقَبُولِ. وَالضَّعْفُ دَرَجَاتٌ.",
      "A weak report falls short of the requirements for acceptance. Some weaknesses are much more serious than others."
    ]
  ],
  "25": [
    [
      "ضَبْطُ الصَّدْرِ",
      "يَحْفَظُ مَا سَمِعَ وَيَسْتَحْضِرُهُ عِنْدَ الْحَاجَةِ.",
      "The narrator can recall accurately what they heard."
    ],
    [
      "ضَبْطُ الْكِتَابِ (ضَبْطُ السَّطْرِ)",
      "يَضْبِطُ نُسْخَتَهُ وَيَصُونُهَا مِنَ التَّغْيِيرِ حَتَّى يَرْوِيَ مِنْهَا.",
      "The narrator checks the written copy and protects it from changes until they use it."
    ]
  ],
  "29": [
    [
      "شُرُوطُ الصِّحَّةِ",
      "اتِّصَالُ السَّنَدِ، وَعَدَالَةُ الرُّوَاةِ، وَتَمَامُ ضَبْطِهِمْ، وَعَدَمُ الشُّذُوذِ، وَعَدَمُ الْعِلَّةِ الْقَادِحَةِ.",
      "Five checks. Is every link there? Are the narrators upright? Are they precise? Does the report avoid contradicting a stronger one? Is it free of a damaging hidden flaw?"
    ],
    [
      "مَرَاتِبُ الصَّحِيحِ فِي الْجُمْلَةِ",
      "مَا اتَّفَقَ عَلَيْهِ الشَّيْخَانِ، ثُمَّ مَا انْفَرَدَ بِهِ الْبُخَارِيُّ، ثُمَّ مُسْلِمٌ. ثُمَّ مَا كَانَ عَلَى شَرْطِهِمَا، ثُمَّ شَرْطِ الْبُخَارِيِّ، ثُمَّ شَرْطِ مُسْلِمٍ، ثُمَّ سَائِرُ الصَّحِيحِ. وَقَدْ تَتَغَيَّرُ الْمُفَاضَلَةُ بِقَرِينَةٍ.",
      "A general guide. First come reports in both Ṣaḥīḥs, then al-Bukhārī alone, then Muslim alone. Next come reports meeting both sets of conditions, then al-Bukhārī’s, then Muslim’s, then other sound reports. Evidence in a particular case can change that order."
    ]
  ],
  "40": [
    [
      "الْمُتَقَدِّمُونَ وَالْمُتَأَخِّرُونَ",
      "يُرَادُ بِهِمْ هُنَا الْعُلَمَاءُ الْأَوَائِلُ وَمَنْ جَاءَ بَعْدَهُمْ. عِنْدَ دِرَاسَةِ الزِّيَادَةِ نَنْظُرُ فِي الطُّرُقِ وَالْقَرَائِنِ.",
      "These labels refer to earlier and later scholars. For a particular addition, look at the other routes and the clues in that case."
    ]
  ],
  "47": [
    [
      "الْمُتَابَعَةُ التَّامَّةُ وَالْقَاصِرَةُ",
      "فِي التَّامَّةِ يَرْوِي الْآخَرُ عَنِ الشَّيْخِ نَفْسِهِ. وَفِي الْقَاصِرَةِ يَلْتَقِي الطَّرِيقَانِ فِيمَنْ فَوْقَهُ.",
      "Full support joins at the same teacher. Partial support joins further back in the chain."
    ]
  ],
  "68": [
    [
      "تَدْلِيسُ الْإِسْنَادِ",
      "يُخْفِي الرَّاوِي وَاسِطَةً، وَيَسْتَعْمِلُ لَفْظًا يُوهِمُ أَنَّهُ سَمِعَ الْخَبَرَ مُبَاشَرَةً.",
      "A link is hidden. The wording makes it sound as if the narrator may have heard the report directly."
    ],
    [
      "تَدْلِيسُ الشُّيُوخِ",
      "سَمِعَ مِنَ الشَّيْخِ، لَكِنَّهُ ذَكَرَهُ بِاسْمٍ أَوْ وَصْفٍ غَيْرِ مَشْهُورٍ لِكَيْلَا يُعْرَفَ.",
      "The narrator did hear the teacher, but uses an unfamiliar name or description to hide who the teacher is."
    ]
  ],
  "72": [
    [
      "أَسْبَابُ الطَّعْنِ الْعَشَرَةُ",
      "الْكَذِبُ، وَالتُّهْمَةُ بِهِ، وَفُحْشُ الْغَلَطِ، وَالْغَفْلَةُ، وَالْفِسْقُ، وَالْوَهْمُ، وَالْمُخَالَفَةُ، وَالْجَهَالَةُ، وَالْبِدْعَةُ، وَسُوءُ الْحِفْظِ.",
      "Lying, suspicion of lying, frequent serious mistakes, inattention, misconduct, an unnoticed error, disagreement with other narrators, too little information about a narrator, religious innovation and poor memory. Each needs its own assessment."
    ]
  ],
  "86": [
    [
      "مَقْلُوبُ السَّنَدِ",
      "يُقْلَبُ مِثْلًا اسْمُ الرَّاوِي وَاسْمُ أَبِيهِ.",
      "In the chain, the narrator’s name and the father’s name might switch places."
    ],
    [
      "مَقْلُوبُ الْمَتْنِ",
      "يَقَعُ الْقَلْبُ فِي أَلْفَاظِ الْخَبَرِ، فَيَتَبَدَّلُ مَوْضِعُ كَلِمَتَيْنِ مَثَلًا.",
      "In the text, two words change places and the meaning changes with them."
    ]
  ],
  "102": [
    [
      "الْوُحْدَانُ وَالْمُقِلُّ",
      "فِي الْوُحْدَانِ نَعُدُّ مَنْ رَوَى عَنِ الرَّجُلِ، وَفِي الْمُقِلِّ نَنْظُرُ إِلَى قِلَّةِ مَا رَوَى.",
      "For wuḥdān, count the people who learned reports from this narrator. For muqill, count the reports the narrator passed on."
    ]
  ],
  "125": [
    [
      "أَتْبَاعُ التَّابِعِينَ",
      "الطَّبَقَةُ الَّتِي أَخَذَتْ عَنِ التَّابِعِينَ وَلَمْ تَلْقَ الصَّحَابَةَ.",
      "The next generation learned from the Successors and did not meet the Companions."
    ]
  ],
  "132": [
    [
      "الْمُسْنَدُ وَالْمَسَانِيدُ",
      "قَدْ تَصِفُ حَدِيثًا بِأَنَّهُ مُسْنَدٌ، وَقَدْ تَقْصِدُ كِتَابًا جُمِعَتْ فِيهِ الرِّوَايَاتُ بِحَسَبِ الصَّحَابَةِ.",
      "A musnad report describes where the chain leads. A musnad collection groups reports by Companion."
    ]
  ],
  "137": [
    [
      "الْمُوَافَقَةُ وَالْبَدَلُ",
      "أَيْنَ يَلْتَقِي الطَّرِيقَانِ؟ عِنْدَ شَيْخِ الْمُصَنِّفِ فِي الْمُوَافَقَةِ، وَعِنْدَ شَيْخِ شَيْخِهِ فِي الْبَدَلِ.",
      "Where do the routes meet? At the author’s teacher for muwāfaqah. One teacher further back for badal."
    ]
  ],
  "155": [
    [
      "التَّحَمُّلُ وَالْأَدَاءُ",
      "التَّحَمُّلُ أَخْذُكَ الْخَبَرَ، وَالْأَدَاءُ نَقْلُهُ إِلَى غَيْرِكَ.",
      "Taḥammul is how you received the report. Adāʾ is how you pass it on."
    ]
  ],
  "172": [
    [
      "اللِّقَاءُ وَإِمْكَانُهُ",
      "فَرْقٌ بَيْنَ أَنْ نَعْلَمَ أَنَّهُمَا الْتَقَيَا وَأَنْ نَعْلَمَ أَنَّ لِقَاءَهُمَا كَانَ مُمْكِنًا. وَلَيْسَ السَّكَنُ فِي بَلَدٍ وَاحِدٍ شَرْطًا بِذَاتِهِ.",
      "Knowing they met is different from knowing they could have met. Living in the same town is a clue, not a requirement in itself."
    ]
  ],
  "189": [
    [
      "الطَّبَقَاتُ فِي التَّقْرِيبِ",
      "١ الصَّحَابَةُ. ٢–٥ طَبَقَاتُ التَّابِعِينَ. ٦ مَنْ عَاصَرُوا الْخَامِسَةَ وَلَمْ يَثْبُتْ لَهُمْ لِقَاءُ صَحَابِيٍّ.",
      "Group 1 is the Companions. Groups 2–5 cover generations of Successors. Group 6 lived alongside group 5 but has no confirmed meeting with a Companion."
    ],
    [
      "بَقِيَّةُ الطَّبَقَاتِ",
      "٧–٩ أَتْبَاعُ التَّابِعِينَ، ثُمَّ ١٠–١٢ الْآخِذُونَ عَنْهُمْ. فِي كُلِّ طَائِفَةٍ كِبَارٌ وَأَوْسَاطٌ وَصِغَارٌ.",
      "Groups 7–9 follow the Successors. Groups 10–12 learned from them. Each set has an older, middle and younger group. The numbers here describe generations."
    ]
  ],
  "195": [
    [
      "مَرَاتِبُ الرُّوَاةِ فِي التَّقْرِيبِ",
      "١ الصَّحَابَةُ. ٢ مَدْحٌ مُؤَكَّدٌ مِثْلُ «ثِقَةٌ ثِقَةٌ». ٣ ثِقَةٌ أَوْ مُتْقِنٌ. ٤ صَدُوقٌ.",
      "These numbers describe assessments. 1 Companions. 2 Emphatic praise. 3 Reliable or precise. 4 Truthful."
    ],
    [
      "مِنَ الْخَامِسَةِ إِلَى الثَّامِنَةِ",
      "٥ مِثْلُ «صَدُوقٌ سَيِّئُ الْحِفْظِ». ٦ مَقْبُولٌ إِنْ تُوبِعَ وَإِلَّا فَلَيِّنٌ. ٧ مَسْتُورٌ. ٨ ضَعِيفٌ.",
      "5 Truthful but with a problem such as poor memory. 6 Accepted with support, otherwise weak. 7 Reliability unknown. 8 Weak."
    ],
    [
      "مِنَ التَّاسِعَةِ إِلَى الثَّانِيَةَ عَشْرَةَ",
      "٩ مَجْهُولُ الْعَيْنِ. ١٠ مَتْرُوكٌ وَنَحْوُهُ. ١١ مُتَّهَمٌ بِالْكَذِبِ. ١٢ مَنْ وُصِفَ بِالْكَذِبِ أَوِ الْوَضْعِ.",
      "9 Only one known transmitter and no endorsement. 10 Set aside. 11 Suspected of lying. 12 Described as lying or fabricating."
    ]
  ],
  "240": [
    [
      "وَلَاءُ الْإِسْلَامِ",
      "مِنْ صُوَرِهِ أَنْ يُسْلِمَ شَخْصٌ عَلَى يَدِ آخَرَ فَيُنْسَبَ إِلَيْهِ. وَهَذَا غَيْرُ وَلَاءِ الْعِتْقِ.",
      "A person may be linked to someone who helped them embrace Islam. That is a different relationship from being freed from slavery."
    ]
  ],
  "256": [
    [
      "مُسْنَدُ أَحْمَدَ",
      "إِذَا عَرَفْتَ اسْمَ الصَّحَابِيِّ فَابْحَثْ عَنْ مُسْنَدِهِ، ثُمَّ عَنِ الْحَدِيثِ فِي مَرْوِيَّاتِهِ.",
      "In Musnad Aḥmad, start with the Companion’s name. Then look through the reports grouped under that name."
    ]
  ],
  "265": [
    [
      "السَّمَاعُ وَالْعَرْضُ",
      "فِي السَّمَاعِ يَقْرَأُ الشَّيْخُ، وَفِي الْعَرْضِ يَقْرَأُ الطَّالِبُ عَلَى الشَّيْخِ.",
      "Who reads aloud? In samāʿ the teacher speaks. In ʿarḍ the student reads to the teacher."
    ]
  ],
  "266": [
    [
      "عَرْضُ النُّسْخَةِ",
      "لِلْعَرْضِ مَعْنًى آخَرُ فِي كِتَابَةِ الْحَدِيثِ، وَهُوَ مُقَابَلَةُ النُّسْخَةِ بِالْأَصْلِ.",
      "When checking a written copy, ʿarḍ can also mean comparing your copy with the original."
    ]
  ],
  "267": [
    [
      "مَقْبُولٌ فِي التَّقْرِيبِ",
      "هُنَا رَاوٍ قَلِيلُ الْحَدِيثِ، لَمْ يَثْبُتْ مَا يُوجِبُ تَرْكَ حَدِيثِهِ. يُقْبَلُ إِذَا تُوبِعَ، وَإِلَّا فَهُوَ لَيِّنٌ.",
      "Here maqbūl describes a narrator with few reports and no established reason to discard them. Support matters. On the earlier card maqbūl described a report."
    ]
  ]
};

const relatedTerms = {
  "1": [
    4
  ],
  "6": [
    7,
    12
  ],
  "8": [
    9,
    10,
    11
  ],
  "10": [
    8,
    11
  ],
  "11": [
    21,
    22,
    20,
    37
  ],
  "12": [
    8,
    10,
    11
  ],
  "13": [
    15,
    29,
    36,
    35,
    119
  ],
  "14": [
    43
  ],
  "16": [
    17
  ],
  "21": [
    23
  ],
  "25": [
    26
  ],
  "27": [
    66
  ],
  "29": [
    24,
    25,
    27,
    42,
    28,
    30,
    31,
    32,
    33
  ],
  "35": [
    34
  ],
  "36": [
    119,
    35,
    29
  ],
  "38": [
    39,
    35,
    29
  ],
  "42": [
    41,
    115
  ],
  "45": [
    44,
    82
  ],
  "46": [
    93,
    94,
    95,
    96,
    97
  ],
  "47": [
    48,
    49
  ],
  "48": [
    47,
    49
  ],
  "49": [
    118
  ],
  "50": [
    51,
    52
  ],
  "52": [
    53,
    54,
    55,
    56,
    57
  ],
  "54": [
    55
  ],
  "55": [
    54
  ],
  "58": [
    64,
    67,
    65
  ],
  "60": [
    59
  ],
  "63": [
    130
  ],
  "68": [
    71,
    173,
    69
  ],
  "71": [
    68,
    70
  ],
  "72": [
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    98,
    108,
    113
  ],
  "80": [
    200,
    201
  ],
  "87": [
    27,
    84
  ],
  "89": [
    88,
    90
  ],
  "91": [
    92
  ],
  "92": [
    91
  ],
  "98": [
    99,
    100,
    101,
    102,
    103,
    106,
    107
  ],
  "102": [
    101,
    106,
    107
  ],
  "103": [
    150,
    104,
    105
  ],
  "108": [
    109,
    110,
    111,
    112
  ],
  "113": [
    114,
    116,
    117
  ],
  "117": [
    113,
    116
  ],
  "119": [
    36,
    35
  ],
  "120": [
    18,
    5,
    19
  ],
  "124": [
    125
  ],
  "125": [
    124,
    130
  ],
  "126": [
    121,
    122,
    123,
    127,
    128
  ],
  "130": [
    63,
    129
  ],
  "132": [
    256
  ],
  "135": [
    133,
    136,
    142
  ],
  "136": [
    133,
    134,
    135,
    142
  ],
  "141": [
    140
  ],
  "145": [
    146,
    147
  ],
  "146": [
    147,
    148
  ],
  "150": [
    103
  ],
  "153": [
    151,
    152
  ],
  "155": [
    156,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    166,
    167,
    168,
    169,
    170,
    171,
    248,
    249
  ],
  "172": [
    66,
    173
  ],
  "174": [
    175,
    181,
    182,
    183
  ],
  "184": [
    185,
    186
  ],
  "185": [
    184,
    186
  ],
  "186": [
    187,
    188
  ],
  "189": [
    190,
    191,
    192,
    193
  ],
  "194": [
    196,
    197,
    198,
    199,
    200,
    201,
    202,
    203,
    204,
    213,
    214,
    215
  ],
  "195": [
    205,
    206,
    208,
    209,
    210,
    211,
    212,
    215
  ],
  "207": [
    208,
    210
  ],
  "230": [
    216,
    217,
    218,
    219,
    220,
    221,
    222
  ],
  "231": [
    239
  ],
  "232": [
    223,
    224,
    225,
    226,
    227,
    228,
    229,
    233,
    234,
    235,
    236,
    237,
    238,
    245
  ],
  "240": [
    241,
    242,
    243,
    244
  ],
  "256": [
    132,
    255,
    257,
    258
  ],
  "263": [
    84,
    85,
    40
  ],
  "265": [
    156,
    157,
    246,
    247,
    250,
    251,
    252,
    253,
    254
  ],
  "266": [
    160,
    161,
    162,
    163,
    251
  ],
  "267": [
    207,
    13
  ]
};

const classSources = {
  "taq": [
    "https://ar.wikisource.org/wiki/تقريب_التهذيب/المقدمة",
    "Taqrīb · Introduction",
    "التَّقْرِيبُ · الْمُقَدِّمَةُ"
  ],
  "sunan": [
    "https://ar.wikisource.org/wiki/الرسالة_المستطرفة_لبيان_مشهور_كتب_السنة_المشرفة#كتب_السنن",
    "Al-Kattānī · Sunan",
    "الْكَتَّانِيُّ · كُتُبُ السُّنَنِ"
  ],
  "jami": [
    "https://ar.wikisource.org/wiki/الرسالة_المستطرفة_لبيان_مشهور_كتب_السنة_المشرفة#المصنفات_والجوامع",
    "Al-Kattānī · Collections",
    "الْكَتَّانِيُّ · الْمُصَنَّفَاتُ وَالْجَوَامِعُ"
  ],
  "tadlis": [
    "https://ar.wikisource.org/wiki/مدلس",
    "Ibn al-Ṣalāḥ · Type 12",
    "ابْنُ الصَّلَاحِ · النَّوْعُ الثَّانِي عَشَرَ"
  ],
  "grades": [
    "https://files.turath.io/pdf/nznkb/nznkb.pdf#page=82",
    "Nuzhah · 3rd ed. · 82–88",
    "النُّزْهَةُ · ط ٣ · ص ٨٢–٨٨"
  ]
};

const noteSources = {
  "29": "grades",
  "68": "tadlis",
  "189": "taq",
  "195": "taq"
};
