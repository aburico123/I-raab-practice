(() => {
  // Read-only evidence overlay. These passages are not substituted for the
  // edition's text. Some are parallel Arabic constructions, not legal proofs.
  const pair = (ar, en) => ({ar, en});
  const verse = (ar, surah, ayah, path) => ({kind:'quran',ar,surah,ayah,url:'https://quran.com/'+path});
  const report = (ar, collection, number, kind='prophetic', narrator) =>
    ({kind,ar,collection,number,url:`https://sunnah.com/${collection}:${number}`,narrator});
  const add = (source, ar, en, key='app') => ({source,key,note:pair(ar,en)});
  const reuse = (id,index,ar,en) => ({ref:{id,index},key:'app-cross-reference',note:pair(ar,en)});
  const parallel = (source,ar,en) => add(source,ar,en,'parallel');

  const tree = add(verse('كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ','إبراهيم',24,'ibrahim/24'),
    'تَذْكُرُ الْآيَةُ أَصْلَ الشَّجَرَةِ الثَّابِتَ وَفَرْعَهَا الْمُرْتَفِعَ. هَذَا نَفْسُ التَّقَابُلِ الَّذِي يُوَضِّحُ بِهِ الْحَطَّابُ مَعْنَى الْأَصْلِ وَالْفَرْعِ.',
    'The verse names a firmly rooted tree and its high branch. That is the same contrast the commentator uses to explain “root” and “branch.”');
  const witr = add(report('الْوِتْرُ لَيْسَ بِحَتْمٍ كَهَيْئَةِ الصَّلَاةِ الْمَكْتُوبَةِ وَلَكِنْ سُنَّةٌ سَنَّهَا رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ','tirmidhi','454','companion',pair('عَلِيٍّ بْنِ أَبِي طَالِبٍ','ʿAlī ibn Abī Ṭālib')),
    'هَذَا كَلَامُ عَلِيٍّ. يُفَرِّقُ فِيهِ بَيْنَ الْوِتْرِ وَالصَّلَاةِ الْمَكْتُوبَةِ. أَمَّا تَوْصِيفُ الْوِتْرِ عِنْدَ الْمَذَاهِبِ فَيَبْقَى كَمَا نَقَلَهُ الشَّرْحُ وَالْحَاشِيَةُ.',
    'These are ʿAlī’s words, distinguishing witr from the prescribed prayers. The descriptions used by the schools remain as stated in the commentary and note.');
  const intention = report('إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى','bukhari','1');
  const trade = add(verse('لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ','النساء',29,'an-nisa/29'),
    'تَسْتَثْنِي الْآيَةُ التِّجَارَةَ عَنْ تَرَاضٍ مِنَ الْمَنْعِ الْمَذْكُورِ. فَهِيَ تُوَضِّحُ جَانِبَ الِانْتِفَاعِ بِالْمَالِ فِي مِثَالِ الْبَيْعِ، لَا كُلَّ شُرُوطِ صِحَّتِهِ.',
    'The verse distinguishes mutually agreed trade from taking wealth wrongfully. It supports the sale example’s point about using what is acquired, not every condition for a valid sale.');
  const arrived = verse('وَجَاءَ رَجُلٌ','القصص',20,'al-qasas/20');
  const statement = parallel(arrived,'يُخْبِرُ اللَّفْظُ بِوُقُوعِ شَيْءٍ؛ فَهُوَ خَبَرٌ، لَا سُؤَالٌ وَلَا طَلَبٌ. وَالْخَبَرُ فِي الْآيَةِ صَادِقٌ.',
    'The wording states that something happened. It is a report, not a question or request. The report in the verse is true.');
  const imperatives = [
    reuse('s050-commands',0,'«أَقِيمُوا» فِعْلُ أَمْرٍ يُطْلَبُ بِهِ الْفِعْلُ.','Aqīmū is an imperative asking for an act.'),
    reuse('s050-commands',1,'«لَا تَقْرَبُوا» نَهْيٌ يُطْلَبُ بِهِ التَّرْكُ.','Lā taqrabū is a prohibition asking people to refrain.')
  ];
  const prayerSense = [
    reuse('s050-commands',0,'الصَّلَاةُ هُنَا الْعِبَادَةُ الْمَعْهُودَةُ.','Here ṣalāh means the prescribed worship.'),
    add(verse('وَصَلِّ عَلَيْهِمْ إِنَّ صَلَاتَكَ سَكَنٌ لَهُمْ','التوبة',103,'at-tawbah/103'),
      'الصَّلَاةُ عَلَيْهِمْ هُنَا الدُّعَاءُ لَهُمْ. يُبَيِّنُ السِّيَاقُ الْفَرْقَ بَيْنَ هَذَا الِاسْتِعْمَالِ وَإِقَامَةِ الصَّلَاةِ.',
      'Here the same word refers to praying for them. Context distinguishes this use from establishing ritual prayer.')
  ];
  const lower = add(verse('أَوْ جَاءَ أَحَدٌ مِنْكُمْ مِنَ الْغَائِطِ','المائدة',6,'al-maidah/6'),
    'يُسْتَعْمَلُ «الْغَائِطُ» فِي سِيَاقِ الطَّهَارَةِ بَعْدَ قَضَاءِ الْحَاجَةِ. وَهَذَا هُوَ الِاسْتِعْمَالُ الَّذِي يُقَارِنُهُ الْحَطَّابُ بِاسْمِ الْمَكَانِ الْمُنْخَفِضِ.',
    'The verse uses ghāʾiṭ in the context of purification after relieving oneself. That is the use the commentator contrasts with the word for a low place.');
  const prayers = report('خَمْسُ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ','bukhari','46');
  const month = {
    ref:{guided:'abrogation',index:1},key:'app-cross-reference',note:pair(
      'جَاءَ شُهُودُ الشَّهْرِ شَرْطًا فِي أَوَّلِ الْجُمْلَةِ. يَدُلُّ الشَّرْطُ عَلَى مَتَى يَنْطَبِقُ الْأَمْرُ.',
      'The sentence begins with the condition of being present for the month. The condition shows when the instruction applies.')
  };
  const numeric = reuse('s084-three',0,'تُحَدِّدُ الْآيَةُ الْمُدَّةَ بِثَلَاثَةِ أَيَّامٍ، فَهِيَ عَدَدٌ مَحْصُورٌ.',
    'The verse fixes the duration at three days, a bounded number.');
  const alike = reuse('s056-likeness',0,'يَنْقُلُ الْحَطَّابُ فِي الآيَةِ وَجْهًا يُقَارِبُ النَّفْيَ غَيْرَ الْمُبَاشِرِ فِي هَذَا الْبَحْثِ. وَيَنْقُلُ لَهَا تَحْلِيلًا آخَرَ أَيْضًا.',
    'The commentary considers a reading of this verse that resembles the indirect denial discussed here. It also records another analysis.');

  window.MIFTAH_WARQAT_VERIFIED_EXAMPLES = {
    // These Card IDs retain any historical context quotes but are not worked
    // examples: the attested excerpt does not establish the teaching point.
    contextOnlySharh:['s090-oath'],
    quizMinimum:{'s087-fasting':2},
    sharh:{
      's026-basmala':[
        add(verse('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','العلق',1,'al-alaq/1'),
          'فِعْلُ «اقْرَأْ» ظَاهِرٌ مَعَ ذِكْرِ الِاسْمِ. وَهُوَ نَظِيرُ مَا يُقَدِّرُهُ الْحَطَّابُ لِلْقَارِئِ.',
          '“Read” is stated beside “in the name.” It is the same action al-Ḥaṭṭāb supplies for a reader.'),
        add(report('يَا غُلَامُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ','bukhari','5376'),
          'ذِكْرُ اسْمِ اللَّهِ فِي الْحَدِيثِ مُرْتَبِطٌ بِالْأَكْلِ، وَهُوَ الْعَمَلُ الَّذِي يُقَدَّرُ فِي مِثَالِ الْآكِلِ.',
          'The hadith joins saying God’s name with eating, the action supplied in the eater’s example.')
      ],
      's029-wall':[tree],
      's029-branches':[tree],
      's030-intention':[
        add(verse('إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ','المائدة',6,'al-maidah/6'),
          'تَذْكُرُ الْآيَةُ فِعْلًا مِنْ أَفْعَالِ الْوُضُوءِ لِلصَّلَاةِ.',
          'This span states an action of ablution before prayer.'),
        add(intention,'الْحَدِيثُ أَصْلٌ عَامٌّ فِي النِّيَّةِ. وَاشْتِرَاطُهَا لِلْوُضُوءِ فِي هَذِهِ الْبِطَاقَةِ هُوَ التَّطْبِيقُ الشَّافِعِيُّ الَّذِي يَذْكُرُهُ الْحَطَّابُ.',
          'The hadith gives a general principle about intention. Requiring intention for ablution is the Shāfiʿī application given by al-Ḥaṭṭāb.')
      ],
      's030-witr':[witr],
      's030-night':[add(report('مَنْ لَمْ يُجْمِعِ الصِّيَامَ قَبْلَ الْفَجْرِ فَلَا صِيَامَ لَهُ','abudawud','2454'),
        'يَذْكُرُ الطَّرِيقُ الْمَرْفُوعُ عَنْ حَفْصَةَ تَبْيِيتَ الْعَزْمِ قَبْلَ الْفَجْرِ. وَيَذْكُرُ أَبُو دَاوُدَ أَنَّ طُرُقًا أُخْرَى تَقِفُ بِهِ عَلَى حَفْصَةَ.',
        'The route attributed to the Prophet through Ḥafṣah says to settle the intention before dawn. Abū Dāwūd notes other routes that stop at Ḥafṣah.')],
      's041-intention':[
        add(verse('إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَى أَهْلِهَا','النساء',58,'an-nisa/58'),
          'فِي حَالِ الْوَدِيعَةِ، الْفِعْلُ الْمَطْلُوبُ هُوَ رَدُّ الْأَمَانَةِ إِلَى أَهْلِهَا. وَهَذَا أَحَدُ أَمْثِلَةِ الْحَطَّابِ.',
          'One of al-Ḥaṭṭāb’s cases is returning a deposit. The verse names the act owed: returning the trust to its owner.'),
        add(intention,'يَذْكُرُ الْحَدِيثُ مَا لِلْمَرْءِ بِحَسَبِ نِيَّتِهِ. وَالتَّفْرِقَةُ بَيْنَ بَرَاءَةِ الذِّمَّةِ وَالثَّوَابِ هِيَ وَجْهُ الِاسْتِدْلَالِ فِي الشَّرْحِ.',
          'The hadith connects what a person gets with their intention. Distinguishing discharge of the duty from reward is the commentary’s analysis.')
      ],
      's041-effect':[trade],
      's050-inheritance':[add(report('لِلِابْنَةِ النِّصْفُ، وَلِابْنَةِ ابْنٍ السُّدُسُ تَكْمِلَةَ الثُّلُثَيْنِ، وَمَا بَقِيَ فَلِلْأُخْتِ','bukhari','6736','historical-report',pair('عَبْدُ اللَّهِ بْنُ مَسْعُودٍ','ʿAbd Allāh ibn Masʿūd')),
        'يَحْكِي ابْنُ مَسْعُودٍ قَضَاءَ النَّبِيِّ ﷺ فِي حَالَةٍ وَرَدَ فِيهَا سُدُسُ بِنْتِ الِابْنِ. يُثْبِتُ الْخَبَرُ هَذَا الْحُكْمَ فِي الْوَاقِعَةِ، وَلَا يَحْكِي الْإِجْمَاعَ بِلَفْظِهِ.',
        'Ibn Masʿūd relates the Prophet’s ruling in a particular case that gives the son’s daughter a sixth. The report documents the ruling in that case, not the claimed consensus itself.')],
      's051-rice':[{ref:{supplied:'s117-rice',index:0},key:'app-cross-reference',note:pair(
        'يَذْكُرُ الطَّرِيقُ الْقَمْحَ صَرَاحَةً. وَالْأَرُزُّ هُنَا فَرْعٌ أَلْحَقَهُ الْفُقَهَاءُ بِهِ، لَا لَفْظٌ فِي الْحَدِيثِ.',
        'The linked wording names wheat. Rice is the new case jurists compare with it, not a word in the report.')}],
      's051-continuity':[parallel(report('لَا يَنْفَتِلْ أَوْ لَا يَنْصَرِفْ حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا','bukhari','137'),
        'يَبْقَى الْمُصَلِّي عَلَى الطَّهَارَةِ الْمَعْلُومَةِ مَعَ الشَّكِّ فِي زَوَالِهَا. هَذَا نَظِيرُ الِاسْتِصْحَابِ فِي مِثَالِ النِّكَاحِ، لَا نَصٌّ فِي النِّكَاحِ.',
        'The worshipper continues on the basis of known purity despite doubt. This illustrates the same presumption, not a text about marriage.')],
      's053-nouns':[parallel(verse('اللَّهُ أَحَدٌ','الإخلاص',1,'al-ikhlas/1'),
        '«اللَّهُ أَحَدٌ» هُوَ نَفْسُ لَفْظِ مِثَالِ الْحَطَّابِ. وَفِي أَحَدِ أَوْجُهِ الْإِعْرَابِ هُنَا هُوَ جُمْلَةٌ اسْمِيَّةٌ وَقَعَتْ خَبَرًا لِضَمِيرِ الشَّأْنِ «هُوَ».',
        'These are the same two words as al-Ḥaṭṭāb’s example. On one analysis of the full verse, they form a nominal clause that explains the preceding huwa.')],
      's053-verb':[parallel(arrived,'«جَاءَ» فِعْلٌ، وَ«رَجُلٌ» فَاعِلُهُ الظَّاهِرُ، كَمَا فِي تَرْكِيبِ «قَامَ زَيْدٌ».',
        'Jāʾa is the verb and rajulun its overt subject, the same structure as “Zayd stood.”')],
      's053-neg':[parallel(verse('وَمَا غَوَى','النجم',2,'an-najm/2'),
        'بَعْدَ «مَا» يَأْتِي فِعْلٌ بِفَاعِلٍ مُسْتَتِرٍ، وَيُعْرَفُ الْمُرَادُ مِنَ الْكَلَامِ السَّابِقِ فِي الْآيَةِ.',
        'After mā comes a verb with an implied subject. The earlier words of the verse tell you who is meant.')],
      's053-call':[parallel(verse('يَا مُوسَى','طه',11,'ta-ha/11'),
        '«يَا» حَرْفُ نِدَاءٍ يَلِيهِ الِاسْمُ الْمُنَادَى، كَمَا فِي نِدَاءِ زَيْدٍ فِي الشَّرْحِ.',
        'Yā is a calling particle followed by the name addressed, just as in the commentary’s call to Zayd.')],
      's053-request':imperatives,
      's054-report':[statement],
      's054-question':[parallel(verse('فَهَلْ وَجَدْتُمْ مَا وَعَدَ رَبُّكُمْ حَقًّا قَالُوا نَعَمْ','الأعراف',44,'al-araf/44'),
        'تُدْخِلُ «هَلْ» السُّؤَالَ، ثُمَّ يَرِدُ جَوَابُهُ «نَعَمْ». فَهَذَا سُؤَالٌ وَلَيْسَ إِخْبَارًا فِي صِيغَتِهِ.',
        'Hal introduces a yes-or-no question, and “yes” follows as its answer. The question form is not itself an assertion.')],
      's054-wish':[parallel(verse('يَا لَيْتَنِي كُنْتُ تُرَابًا','النبأ',40,'an-naba/40'),
        'تَدُلُّ «لَيْتَ» عَلَى التَّمَنِّي هُنَا، لَا عَلَى الْإِخْبَارِ بِأَنَّ الْمَطْلُوبَ قَدْ وَقَعَ.',
        'Layta expresses a wish here; it does not state that the wished-for outcome occurred.')],
      's054-oath':[parallel(verse('فَوَرَبِّكَ لَنَسْأَلَنَّهُمْ أَجْمَعِينَ','الحجر',92,'al-hijr/92'),
        'تَبْدَأُ الْآيَةُ بِقَسَمٍ، وَيَأْتِي الْمُقْسَمُ عَلَيْهِ مُؤَكَّدًا بَعْدَهُ.',
        'The verse begins with an oath and follows it with the emphatic statement sworn to.')],
      's055-usage':prayerSense,
      's055-literal':prayerSense,
      's056-alt':prayerSense,
      's056-mithl':[alike],
      's057-brother':[alike],
      's058-lower':[lower],
      's059-lion':[lower],
      's061-imperative':[imperatives[0]],
      's062-repeat':[
        add(prayers,'يُحَدِّدُ الْحَدِيثُ خَمْسَ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ. فَالتَّكْرَارُ هُنَا مَعْرُوفٌ بِهَذَا التَّحْدِيدِ.',
          'The report specifies five prayers per day and night. Their recurrence comes from this further wording.'),
        add(report('وَصِيَامُ رَمَضَانَ','bukhari','46'),'وَيُسَمِّي الطَّرِيقُ نَفْسُهُ شَهْرَ رَمَضَانَ لِلصِّيَامِ، فَلَيْسَ وَقْتُهُ مَأْخُوذًا مِنْ مُجَرَّدِ صِيغَةِ الْأَمْرِ.',
          'The same report names Ramadan for the fast; the time is not inferred from the bare command form.')
      ],
      's066-inattention':[add(report('مَنْ نَسِيَ صَلَاةً فَلْيُصَلِّ إِذَا ذَكَرَهَا','bukhari','597'),
        'يُثْبِتُ الْحَدِيثُ طَلَبَ الصَّلَاةِ عِنْدَ التَّذَكُّرِ. فَهُوَ شَاهِدٌ لِحَالَةِ الصَّلَاةِ، لَا لَفْظٌ فِي ضَمَانِ الْمَالِ.',
        'The report requires making up a forgotten prayer once it is remembered. It supports the prayer case, not the separate damages example.')],
      's071-gift':[parallel(verse('اللَّهُ خَالِقُ كُلِّ شَيْءٍ','الزمر',62,'az-zumar/62'),
        '«كُلِّ شَيْءٍ» لَفْظٌ عَامٌّ لَا يُحَدِّدُ عَدَدًا، وَهَذَا هُوَ وَجْهُ الشَّبَهِ مَعَ لَفْظِ «جَمِيعَ النَّاسِ» فِي مِثَالِ الْعَطَاءِ.',
        '“Every thing” gives general scope without setting a number, the feature illustrated by “everyone” in the example about a gift.')],
      's071-numbers':[numeric],
      's072-relatives':[parallel(verse('وَمَنْ دَخَلَهُ كَانَ آمِنًا','آل عمران',97,'ali-imran/97'),
        '«مَنْ» تَشْمَلُ مَنْ تَحَقَّقَ فِيهِ الدُّخُولُ، وَلَا تُسَمِّي شَخْصًا بِعَيْنِهِ، كَمَا فِي مِثَالِ الدَّارِ.',
        'Man covers whoever enters rather than naming one person, just as in the example about the house.')],
      's072-time-place':[parallel(verse('أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ','النساء',78,'an-nisa/78'),
        '«أَيْنَمَا» تَتَنَاوَلُ كُلَّ مَكَانٍ يَكُونُونَ فِيهِ. هَذَا شَاهِدُ الْمَكَانِ مِنَ الْفَرْقِ بَيْنَ الْمَكَانِ وَالزَّمَانِ.',
        '“Wherever” covers any place they might be. This shows the place side of the commentator’s comparison with time.')],
      's072-forms':[
        parallel(verse('وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَى','طه',17,'ta-ha/17'),
          '«مَا» هُنَا لِلسُّؤَالِ.','Here mā introduces a question.'),
        parallel(verse('وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ','البقرة',197,'al-baqarah/197'),
          '«مَا» هُنَا شَرْطِيَّةٌ، وَ«يَعْلَمْهُ اللَّهُ» جَوَابُ الشَّرْطِ. هَذَانِ شَاهِدَانِ لِلصِّيَغِ، لَا تَرْجِيحٌ بَيْنَ نُسَخِ الشَّرْحِ.',
          'Here mā is conditional and the following clause gives the consequence. These are parallels for the forms, not a ruling on the manuscript variation.')
      ],
      's072-negation':[
        parallel(verse('لَا رَيْبَ فِيهِ','البقرة',2,'al-baqarah/2'),
          'جَاءَ «رَيْبَ» بَعْدَ «لَا» بِالْفَتْحِ، عَلَى الصُّورَةِ الْأُولَى فِي مِثَالِ الشَّرْحِ.',
          'Rayba after lā has fatḥ, like the first form in the commentary.'),
        parallel(verse('لَا بَيْعٌ فِيهِ','البقرة',254,'al-baqarah/254'),
          'جَاءَ «بَيْعٌ» بِالرَّفْعِ فِي رِوَايَةِ حَفْصٍ، وَهُوَ نَظِيرُ الصُّورَةِ الثَّانِيَةِ فِي الْإِعْرَابِ، لَا حُكْمٌ عَلَى مَعْنَى الْآيَةِ.',
          'Bayʿun is nominative in Ḥafṣ, a grammatical parallel to the second form, not a claim about what the verse means.')
      ],
      's075-bounded':[numeric],
      's076-connected':[
        reuse('s072-insan',0,'جَاءَ الِاسْتِثْنَاءُ بِـ«إِلَّا» فِي الْكَلَامِ نَفْسِهِ.','Illā limits the scope in the same statement.'),
        month,
        add(verse('فَتَحْرِيرُ رَقَبَةٍ مُؤْمِنَةٍ','النساء',92,'an-nisa/92'),
          'وَصْفُ «مُؤْمِنَةٍ» قَيْدٌ فِي اللَّفْظِ نَفْسِهِ.','Muʾminah supplies a qualification within the wording itself.')
      ],
      's078-condition':[month],
      's083-zayd':[parallel(verse('فَلَمَّا قَضَى زَيْدٌ مِنْهَا وَطَرًا','الأحزاب',37,'al-ahzab/37'),
        'ذُكِرَ زَيْدٌ بِاسْمِهِ فِي الْقِصَّةِ. فَالْمُرَادُ هُنَا شَخْصٌ مُعَيَّنٌ، لَا وَصْفٌ مُشْتَرَكٌ بَيْنَ أَشْخَاصٍ.',
        'The narrative names Zayd. Here the wording points to a particular individual, not a category of people.')],
      's087-fasting':[add(report('نَهَى عَنِ الْوِصَالِ قَالُوا إِنَّكَ تُوَاصِلُ','muslim','1102a'),
        'يَذْكُرُ ابْنُ عُمَرَ نَهْيَ النَّبِيِّ ﷺ عَنِ الْوِصَالِ، ثُمَّ يَذْكُرُ سُؤَالَ الصَّحَابَةِ عَنْ صَنِيعِهِ. وَيَأْتِي جَوَابُهُ فِي الْمُقْتَطَفِ الْآخَرِ.',
        'Ibn ʿUmar reports the prohibition of continuous fasting and the Companions asking about the Prophet’s own practice. His answer appears in the other excerpt.','linked-route')],
      's088-ordinary':[add(report('كَانَ يَأْكُلُ بِثَلَاثِ أَصَابِعَ فَإِذَا فَرَغَ لَعِقَهَا','muslim','2032c','prophetic-act',pair('كَعْبُ بْنُ مَالِكٍ','Kaʿb ibn Mālik')),
        'يَصِفُ الْخَبَرُ الْأَكْلَ وَكَيْفِيَّتَهُ. وَهَذَا يُظْهِرُ مَا يُفَرِّقُ بَيْنَهُمَا الْحَطَّابُ، مِنْ غَيْرِ أَنْ يَحْسِمَ هَذَا الْمُقْتَطَفُ الْخِلَافَ فِي حُكْمِ اتِّبَاعِ الْكَيْفِيَّةِ.',
        'The report describes eating and the way it was done. It makes the two aspects visible without settling the disagreement over imitating the manner.')],
      's092-capacity':[add(report('رُفِعَ الْقَلَمُ عَنْ ثَلَاثَةٍ عَنِ النَّائِمِ حَتَّى يَسْتَيْقِظَ وَعَنِ الصَّبِيِّ حَتَّى يَحْتَلِمَ وَعَنِ الْمَجْنُونِ حَتَّى يَعْقِلَ','abudawud','4403'),
        'يَرْبِطُ الْحَدِيثُ، فِي إِحْدَى صُوَرِهِ، التَّكْلِيفَ بِحَالِ الْعَقْلِ. فَتَغَيُّرُ الْحَالِ غَيْرُ رَفْعِ حُكْمٍ بِنَصٍّ مُتَأَخِّرٍ.',
        'One of the report’s cases turns on mental capacity. A change in the person’s condition is not a later text lifting a ruling.')],
      's094-nursing':[add(report('كَانَ فِيمَا أُنْزِلَ مِنَ الْقُرْآنِ عَشْرُ رَضَعَاتٍ مَعْلُومَاتٍ يُحَرِّمْنَ. ثُمَّ نُسِخْنَ بِخَمْسٍ مَعْلُومَاتٍ فَتُوُفِّيَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَهُنَّ فِيمَا يُقْرَأُ مِنَ الْقُرْآنِ','muslim','1452a','companion',pair('عَائِشَةَ','ʿĀʾishah')),
        'هَذَا خَبَرُ عَائِشَةَ عَنِ الِانْتِقَالِ مِنْ عَشْرٍ إِلَى خَمْسٍ، وَلَيْسَ نَصًّا مَعْرُوضًا مِنَ الْمُصْحَفِ. وَيَبْقَى خِلَافُ الْمَذَاهِبِ فِي فَهْمِهِ كَمَا فِي الشَّرْحِ.',
        'This is ʿĀʾishah’s report about the change from ten to five, not text displayed as an āyah. The commentary’s school disagreement remains.')],
      's109-codices':[add(report('فَلَمْ يَزَلْ عُمَرُ يُرَاجِعُنِي حَتَّى شَرَحَ اللَّهُ صَدْرِي لِذَلِكَ، وَرَأَيْتُ فِي ذَلِكَ الَّذِي رَأَى عُمَرُ','bukhari','4986','historical-report',pair('زَيْدُ بْنُ ثَابِتٍ','Zayd ibn Thābit')),
        'فِي خَبَرِ زَيْدٍ يَحْكِي أَبُو بَكْرٍ مُرَاجَعَةَ عُمَرَ لَهُ قَبْلَ الْجَمْعِ. فَهَذَا يَدُلُّ عَلَى سَبْقِ الْمُشَاوَرَةِ، لَا عَلَى أَنَّ الِاتِّفَاقَ ثَبَتَ بِالْفِعْلِ وَحْدَهُ.',
        'In Zayd’s account, Abū Bakr describes ʿUmar discussing the decision with him before the collection. It shows prior consultation, not agreement inferred from action alone.')],
      's112-zayd':[statement],
      's122-need':[add(verse('إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ','التوبة',60,'at-tawbah/60'),
        'تَذْكُرُ الْآيَةُ الْفُقَرَاءَ وَالْمَسَاكِينَ فِي مَصَارِفِ الزَّكَاةِ. فَيَظْهَرُ وَجْهُ مُنَاسَبَةِ سَدِّ الْحَاجَةِ، مِنْ غَيْرِ أَنْ يَلْزَمَ وُجُوبُ الزَّكَاةِ فِي كُلِّ مَالٍ.',
        'The verse names the poor and needy among zakāh recipients. It shows why relieving need is a fitting purpose, not that every kind of property is liable.')],
      's126-sixth':[add(report('خَمْسُ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ. فَقَالَ هَلْ عَلَيَّ غَيْرُهَا قَالَ لَا، إِلَّا أَنْ تَطَوَّعَ','bukhari','46'),
        'يُؤَيِّدُ الْحَدِيثُ نَتِيجَةَ الْمِثَالِ: الزِّيَادَةُ فِي هَذَا الْخِطَابِ تَطَوُّعٌ، وَلَيْسَتْ صَلَاةً سَادِسَةً وَاجِبَةً.',
        'The report supports the example’s result: extra prayer here is voluntary, not a sixth obligatory prayer.')],
      's130-prophetic':[add(verse('مَنْ يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ','النساء',80,'an-nisa/80'),
        'تَدُلُّ الْآيَةُ عَلَى حُجِّيَّةِ اتِّبَاعِ الرَّسُولِ ﷺ. وَهَذَا غَيْرُ مَعْرِفَةِ دَلِيلِ كُلِّ حُكْمٍ مُعَيَّنٍ.',
        'The verse gives a basis for following the Messenger. That is distinct from knowing the proof for each individual ruling.')]
    },
    brief:{
      'opening:1':[witr],
      'rulings:0':[trade],
      'speech-types:0':[parallel(arrived,'«جَاءَ» فِعْلٌ وَ«رَجُلٌ» فَاعِلُهُ الظَّاهِرُ.','Jāʾa is a verb with rajulun as its overt subject.'),...imperatives]
    }
  };
})();
