(() => {
  // Supplemental display only. The edition's card and its quotations stay
  // unchanged. Existing quotes are referenced by card ID and exact span.
  const pair = (ar,en) => ({ar,en});
  const ref = (id,index) => ({id,index});
  const quran = (ar,surah,ayah,url) => ({kind:'quran',ar,surah,ayah,url});
  const report = (ar,collection,number,kind='prophetic',narrator) =>
    ({kind,ar,collection,number,url:`https://sunnah.com/${collection}:${number}`,narrator});
  const earliestQiblah = report('صَلَّى إِلَى بَيْتِ الْمَقْدِسِ سِتَّةَ عَشَرَ شَهْرًا أَوْ سَبْعَةَ عَشَرَ شَهْرًا','bukhari','4486','prophetic-act',
    pair('الْبَرَاءُ بْنُ عَازِبٍ','Al-Barāʾ ibn ʿĀzib'));
  const qiblahBefore = {source:earliestQiblah,note:pair(
    'يَرْوِي الْبَرَاءُ أَنَّ النَّبِيَّ ﷺ كَانَ يُصَلِّي أَوَّلًا إِلَى بَيْتِ الْمَقْدِسِ.',
    'Al-Barāʾ reports that the Prophet ﷺ initially prayed facing Jerusalem.')};
  const qiblahAfter = {ref:ref('s097-qiblah',0),key:'cross-reference',note:pair(
    'ثُمَّ جَاءَ الْأَمْرُ بِالتَّوَجُّهِ إِلَى الْمَسْجِدِ الْحَرَامِ. فِي هَذَا الْمِثَالِ حَلَّ اتِّجَاهٌ جَدِيدٌ مَحَلَّ الِاتِّجَاهِ الْأَوَّلِ.',
    'The verse then tells the Prophet ﷺ to face the Sacred Mosque. The new prayer direction took the place of the earlier one.')};
  const wheat = {source:report('الْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلًا بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ','muslim','1587c'),
    key:'linked-route',note:pair('ذُكِرَ الْقَمْحُ فِي الْحَدِيثِ؛ أَمَّا الْأَرُزُّ فَأَلْحَقَهُ الْفُقَهَاءُ بِهِ، وَاخْتَلَفُوا فِي وَجْهِ الْإِلْحَاقِ.',
      'The report names wheat. Jurists extend the ruling to rice and differ about the feature that links the two.')};

  window.MIFTAH_WARQAT_WITNESSES = {
    sharh:{
      's096-replacement':{before:[qiblahBefore,qiblahAfter]},
      's097-qiblah':{before:[qiblahBefore]},
      's063-prayer':{before:[{ref:ref('s080-tayammum',0),note:pair(
        'يُبَيِّنُ الْحَدِيثُ أَنَّ مَنْ أَحْدَثَ يَحْتَاجُ إِلَى الطَّهَارَةِ لِلصَّلَاةِ. فَالطَّهَارَةُ هُنَا مِمَّا لَا تَصِحُّ الصَّلَاةُ بِدُونِهِ.',
        'The report says that someone who has lost ritual purity needs purification for prayer. It shows what the commanded prayer requires before it can count.')} ]},
      's070-invalidity':{before:[{source:report('نَهَى النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ عَنْ صَوْمِ يَوْمِ الْفِطْرِ وَالنَّحْرِ','bukhari','1991','prophetic',
        pair('أَبُو سَعِيدٍ الْخُدْرِيُّ','Abū Saʿīd al-Khudrī')),note:pair(
          'هَذَا نَصُّ النَّهْيِ عَنِ الصَّوْمِ. أَمَّا دَلَالَةُ النَّهْيِ عَلَى عَدَمِ صِحَّةِ الْفِعْلِ فَهِيَ الْمَسْأَلَةُ الَّتِي يَبْحَثُهَا الْحَطَّابُ.',
          'The report records the prohibition of fasting on the two feast days. Whether a prohibition means the act does not count is the separate question al-Ḥaṭṭāb discusses.')} ]},
      's070-equality':{after:[{source:quran('سَوَاءٌ عَلَيْكُمْ','الطور',16,'https://quran.com/at-tur/16'),key:'verse-context',
        note:pair('تَأْتِي هَذِهِ الْكَلِمَاتُ بَعْدَ الْمُقْتَطَفِ الْمَطْبُوعِ، وَتُبَيِّنُ أَنَّ الْعَاقِبَةَ لَا تَخْتَلِفُ بَيْنَ الصَّبْرِ وَتَرْكِهِ فِي هَذَا الْمَوْضِعِ.',
          'These words come immediately after the printed excerpt. Here the outcome is the same whether or not the people addressed endure it patiently.')} ]},
      's075-treaty':{after:[{source:quran('إِلَّا الَّذِينَ عَاهَدْتُمْ مِنَ الْمُشْرِكِينَ ثُمَّ لَمْ يَنْقُصُوكُمْ شَيْئًا وَلَمْ يُظَاهِرُوا عَلَيْكُمْ أَحَدًا فَأَتِمُّوا إِلَيْهِمْ عَهْدَهُمْ إِلَى مُدَّتِهِمْ','التوبة',4,'https://quran.com/at-tawbah/4'),
        note:pair('تَنْصُّ هَذِهِ الْآيَةُ عَلَى إِتْمَامِ عُهُودٍ بِشُرُوطِهَا، فَتُوَضِّحُ الْحَالَةَ الَّتِي يَسْتَثْنِيهَا الْحَطَّابُ فِي مِثَالِهِ.',
          'This verse requires honoring treaties that meet its conditions. It gives the context for the excluded case al-Ḥaṭṭāb discusses.')} ]},
      's078-qualification':{before:[
        {source:quran('وَمَنْ قَتَلَ مُؤْمِنًا خَطَأً فَتَحْرِيرُ رَقَبَةٍ مُؤْمِنَةٍ','النساء',92,'https://quran.com/an-nisa/92'),
          note:pair('فِي هَذَا الْمَوْضِعِ مِنْ كَفَّارَةِ الْقَتْلِ الْخَطَإِ، ذُكِرَ الْإِيمَانُ صَرَاحَةً.',
            'In this part of the expiation for killing by mistake, belief is stated explicitly.')},
        {source:quran('فَتَحْرِيرُ رَقَبَةٍ مِنْ قَبْلِ أَنْ يَتَمَاسَّا','المجادلة',3,'https://quran.com/al-mujadila/3'),
          note:pair('فِي لَفْظِ كَفَّارَةِ الظِّهَارِ لَا يُذْكَرُ هَذَا الْوَصْفُ. يَبْحَثُ الْحَطَّابُ فِي حَمْلِ اللَّفْظِ غَيْرِ الْمُقَيَّدِ عَلَى الْمُقَيَّدِ.',
            'The ẓihār passage does not state that qualification. Al-Ḥaṭṭāb considers reading the unqualified expression in light of the qualified one.')}
      ]},
      's087-locative':{before:[{ref:ref('s087-night',0),key:'cross-reference',note:pair(
        'يُقَارِنُ الْحَطَّابُ بَيْنَ اسْتِعْمَالِ «فِي» هُنَا وَاسْتِعْمَالِهَا فِي قِصَّةِ يُوسُفَ وَإِخْوَتِهِ.',
        'Al-Ḥaṭṭāb compares “in” here with its use in the passage about Joseph and his brothers.')} ]},
      's089-word':{before:[{source:report('فَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ صَدَقَ فَأَعْطِهِ إِيَّاهُ','muslim','1751c','prophetic-confirmation',
        pair('أَبُو قَتَادَةَ','Abū Qatādah')),key:'linked-route',note:pair(
          'فِي هَذِهِ الرِّوَايَةِ يُصَدِّقُ النَّبِيُّ ﷺ قَوْلَ أَبِي بَكْرٍ فِي هَذِهِ الْوَاقِعَةِ التَّارِيخِيَّةِ.',
          'In this route the Prophet ﷺ explicitly affirms Abū Bakr’s statement about the case.')} ]},
      's090-oath':{before:[{source:report('ثُمَّ أَكَلَ مِنْهَا لُقْمَةً ثُمَّ حَمَلَهَا إِلَى رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَأَصْبَحَتْ عِنْدَهُ','muslim','2057a','historical-report',
        pair('عَبْدُ الرَّحْمَنِ بْنُ أَبِي بَكْرٍ','ʿAbd al-Raḥmān ibn Abī Bakr')),key:'linked-route',note:pair(
          'يَذْكُرُ الْخَبَرُ أَكْلَ أَبِي بَكْرٍ وَحَمْلَهُ الطَّعَامَ إِلَى النَّبِيِّ ﷺ. وَاسْتِدْلَالُ الْحَطَّابِ بِعِلْمِ النَّبِيِّ ﷺ بِالْوَاقِعَةِ شَرْحٌ لِلْمِثَالِ، لَا لَفْظٌ فِي هَذَا الْمُقْتَطَفِ.',
          'The excerpt records Abū Bakr eating and taking the food to the Prophet ﷺ. Al-Ḥaṭṭāb’s point about the Prophet’s knowledge of the incident is commentary, not a phrase in this excerpt.')} ]},
      's117-rice':{before:[wheat]},
      's134-judge':{after:[{source:report('وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ','muslim','1716a'),key:'linked-route',
        note:pair('هَذَا تَمَامُ الْمُقَابَلَةِ فِي رِوَايَةِ مُسْلِمٍ: لِلْمُصِيبِ أَجْرَانِ وَلِلْمُخْطِئِ أَجْرٌ وَاحِدٌ فِي هَذِهِ الصُّورَةِ.',
          'This is the other side of the comparison in Muslim’s route: two rewards for a correct judgment and one for a mistaken judgment in this case.')} ]}
    },
    brief:{analogy:[wheat]}
  };
})();
