(() => {
  // App-written angles and choices for the existing audited Sharḥ cases only.
  // A frame trims/rephrases the case; it is never a new example or quotation.
  // "texts" pulls display-ready records from the existing evidence ledger/data.
  const bi = (ar, en) => ({ar, en});
  const families = {
    foundations:bi('الْمَبَادِئُ وَالْمَعْرِفَةُ', 'Foundations and knowledge'),
    language:bi('اللُّغَةُ وَدَلَالَةُ الصِّيَغِ', 'Language and what expressions do'),
    scope:bi('نِطَاقُ الْحُكْمِ وَتَغَيُّرُهُ', 'Scope and changes to rulings'),
    transmission:bi('السُّنَّةُ وَالْإِجْمَاعُ وَنَقْلُ الْخَبَرِ', 'Sunnah, consensus, and transmission'),
    reasoning:bi('الْقِيَاسُ وَالْفَتْوَى وَالِاجْتِهَادُ', 'Analogy, fatwā, and ijtihād')
  };
  const groups = {};
  const g = (id, family, ar, en, ...options) => {
    groups[id] = {family, ask:bi(ar,en),
      choices:Object.fromEntries(options.map(([id,ar,en])=>[id,bi(ar,en)]))};
  };
  const items = [];
  const q = (id, group, answer, spec = {}) => items.push({id,group,answer,...spec});
  const framed = (id, group, answer, ar, en, spec) => q(id,group,answer,{...spec,frame:bi(ar,en)});
  const texts = {evidence:'texts'};
  const feedback = (ar, en) => ({why:bi(ar,en)});
  const or = 'foundations', la = 'language', sc = 'scope', tr = 'transmission', re = 'reasoning';

  g('few-days',or,'مَا أَثَرُ وَصْفِ الْمُدَّةِ بِهَذِهِ الطَّرِيقَةِ فِي مُقَارَنَةِ الْحَطَّابِ؟',
    'What is the effect of describing the duration this way in al-Ḥaṭṭāb’s comparison?',
    ['manageable','تَقْرِيبُ الْعَمَلِ إِلَى النَّفْسِ','Making the task seem manageable'],
    ['exact','تَعْيِينُ الْعَدَدِ بِذِكْرِهِ','Stating exactly how many days there are'],
    ['kind','بَيَانُ نَوْعِ الْعَمَلِ الْمَطْلُوبِ','Identifying what kind of act is required']);
  framed('s027-days','few-days','manageable',
    'يُقَارِنُ الْحَطَّابُ بَيْنَ وَصْفِ الْكِتَابِ بِالْوَرَقَاتِ وَوَصْفِ أَيَّامِ الصِّيَامِ فِي الْآيَةِ.',
    'Al-Ḥaṭṭāb compares calling the book a few pages with the verse’s way of describing the days of fasting.',texts);
  g('basis',or,'عَلَامَ يَعْتَمِدُ الْحَطَّابُ فِي هَذَا الْمِثَالِ؟','What is the immediate basis of the argument here?',
    ['wording','لَفْظٌ فِي نَصٍّ','The wording of a text'],
    ['act','فِعْلٌ نَقَلَهُ الرَّاوِي','An act conveyed by a narrator'],
    ['agreement','اتِّفَاقٌ عَلَى الْحُكْمِ','Agreement on a ruling'],
    ['baseline','بَقَاءُ مَا ثَبَتَ','Keeping the established position']);
  q('s050-commands','basis','wording',texts);
  q('s050-kaaba','basis','act',{...texts,neutralReport:true});

  g('figure',la,'كَيْفَ يُفْهَمُ التَّعْبِيرُ فِي تَحْلِيلِ الْحَطَّابِ؟','How does al-Ḥaṭṭāb explain the expression?',
    ['omitted','بِتَقْدِيرِ كَلِمَةٍ مَحْذُوفَةٍ','By supplying a word left out'],
    ['resemblance','بِنَقْلِ الْمَعْنَى لِلشَّبَهِ','By transferring a meaning through resemblance'],
    ['established','بِإِبْقَاءِ اللَّفْظِ عَلَى مَعْنَاهُ الْمَعْرُوفِ','By keeping the word in its established sense']);
  framed('s057-village','figure','omitted','الْمُرَادُ أَنْ يُسْأَلَ أَهْلُ الْقَرْيَةِ.', 'The people of the town are the ones meant to be asked.',texts);
  framed('s058-wall','figure','resemblance','الْجِدَارُ قَارَبَ السُّقُوطَ، وَلَيْسَ لَهُ إِرَادَةٌ كَإِرَادَةِ الْحَيِّ.','The wall was about to fall. It does not have a will like a living thing.',texts);
  g('command-form',la,'بِأَيِّ صِيغَةٍ جَاءَ طَلَبُ الْفِعْلِ فِي الْمِثَالِ؟','What form expresses the command?',
    ['bare','فِعْلُ الْأَمْرِ','Imperative verb form'],
    ['lam','مُضَارِعٌ مَعَ لَامِ الْأَمْرِ','Present-tense verb with the command lām']);
  q('s061-lam','command-form','lam',texts);
  g('command-force',la,'عَلَى مَاذَا يَحْمِلُ الْحَطَّابُ الْأَمْرَ هُنَا؟','How does al-Ḥaṭṭāb read the command in this case?',
    ['duty','الْوُجُوبُ','Obligation'],
    ['recommend','النَّدْبُ','Recommendation'],
    ['allow','الْإِبَاحَةُ','Permission']);
  q('s061-obligation','command-force','duty',texts);
  q('s062-hunt','command-force','allow',texts);
  framed('s062-allowance','command-force','allow',
    'يَقْرَأُ الْحَطَّابُ صِيغَةَ الْأَمْرِ مَعَ مَا وَرَدَ فِي الْآيَةِ نَفْسِهَا.',
    'Al-Ḥaṭṭāb reads the command alongside the other wording from the same verse.',texts);
  g('other-force',la,'مَاذَا تُفِيدُ الصِّيغَةُ فِي هَذَا الْمَوْضِعِ؟','What is the expression doing in this context?',
    ['threat','التَّهْدِيدُ','Warning of consequences'],
    ['same','التَّسْوِيَةُ بَيْنَ النَّتِيجَتَيْنِ','Indicating that either choice has the same outcome'],
    ['create','التَّكْوِينُ','Bringing about a state']);
  groups['equal-outcome']={family:la,
    ask:bi('مَاذَا تُبَيِّنُ تَتِمَّةُ الْآيَةِ عَنِ الصَّبْرِ وَتَرْكِهِ هُنَا؟','What does the continuation tell you about being patient or not being patient here?'),
    choices:{
      same:bi('الْعَاقِبَةُ وَاحِدَةٌ فِي الْحَالَتَيْنِ','The outcome is the same either way'),
      better:bi('الصَّبْرُ يُغَيِّرُ الْعَاقِبَةَ فِي هَذَا الْمَوْضِعِ','Being patient changes the outcome here'),
      silent:bi('لَا تُبَيِّنُ التَّتِمَّةُ أَثَرَ الِاخْتِيَارِ فِي الْعَاقِبَةِ','The continuation does not say whether the choice affects the outcome')
    }};
  framed('s070-equality','equal-outcome','same','الْمُقْتَطَفُ الْأَوَّلُ هُوَ الْمَطْبُوعُ فِي الشَّرْحِ. اُنْظُرْ إِلَى مَا يَلِيهِ مِنَ الْآيَةِ.',
    'The first excerpt is the one printed in the commentary. Look at the words from the verse that follow it.',texts);
  framed('s070-creation','other-force','create','فِي الْقِصَّةِ يُخَاطَبُ الْقَوْمُ بِأَنْ يَصِيرُوا قِرَدَةً.','In the story, the people addressed are told to become apes.',texts);
  g('command-extra',la,'مَا الَّذِي يُسْتَفَادُ فِي هَذَا الْمِثَالِ؟','What follows in this example?',
    ['repeat','تَكْرَارُ الْفِعْلِ بِدَلِيلٍ آخَرَ','Repeating the act because of separate evidence'],
    ['precondition','طَلَبُ مَا لَا يَصِحُّ الْفِعْلُ إِلَّا بِهِ','Requiring what the act needs in order to count']);
  framed('s063-prayer','command-extra','precondition',
    'يَنْظُرُ الْحَطَّابُ فِي الصَّلَاةِ وَمَا يَحْتَاجُ إِلَيْهِ مَنْ أَحْدَثَ قَبْلَ أَدَائِهَا.',
    'Al-Ḥaṭṭāb considers prayer and what someone who has lost ritual purity must do before performing it.',texts);
  g('clarity',la,'مَاذَا يَتَبَيَّنُ مِنَ اللَّفْظِ قَبْلَ نَظَرِنَا فِي دَلِيلٍ آخَرَ؟','What does the wording show before any additional evidence?',
    ['one','مَعْنًى وَاحِدًا مُحَدَّدًا','One definite meaning'],
    ['open','مَعْنَيَيْنِ مِنْ غَيْرِ تَعْيِينٍ','Two possible meanings without settling which'],
    ['first','مَعْنًى يَسْبِقُ إِلَى الذِّهْنِ مَعَ احْتِمَالِ آخَرَ','One meaning comes to mind first, but another is possible']);
  q('s082-quru','clarity','open',texts);
  framed('s084-three','clarity','one','السُّؤَالُ عَنْ عَدَدِ الْأَيَّامِ الْمَذْكُورَةِ فِي الْمُقْتَطَفِ.',
    'The question is about the number of days named in the excerpt.',texts);
  framed('s086-sky','clarity','first',
    'يَذْكُرُ الْحَطَّابُ أَنَّ «أَيْدٍ» قَدْ تُفْهَمُ أَوَّلًا عَلَى أَنَّهَا جَمْعُ «يَدٍ»، ثُمَّ يَبْيِّنُ لِمَ حَمَلَ «بِأَيْدٍ» هُنَا عَلَى «بِقُوَّةٍ».',
    'Al-Ḥaṭṭāb notes that aydin might first sound like the plural of yad (“hand”). He then explains why he reads the phrase here as “with might.”',
    {...texts,...feedback('يَذْكُرُ أَنَّ الْمُتَبَادِرَ قَدْ يَكُونُ جَمْعَ «يَدٍ». وَحَمَلَهُ عَلَى «بِقُوَّةٍ» لِدَلِيلٍ عَقْلِيٍّ يَرَاهُ قَاطِعًا.',
      'He says the plural of “hand” can come to mind at first. In this passage he takes decisive rational evidence to point to “with might.”')});

  g('general-form',sc,'مَا الَّذِي تَشْمَلُهُ الْعِبَارَةُ فِي هَذَا الِاسْتِعْمَالِ؟','What does the expression cover as used here?',
    ['group','كُلَّ مَنْ دَخَلَ فِي الْوَصْفِ','Everyone who fits the description'],
    ['fixed','عَدَدًا مَحْدُودًا','A fixed number'],
    ['named','أَشْخَاصًا مُسَمَّيْنَ','Specific people named in the expression']);
  framed('s072-insan','general-form','group',
    'اُنْظُرْ إِلَى مَنْ يَشْمَلُهُ لَفْظُ «الْإِنْسَانَ» قَبْلَ الِاسْتِثْنَاءِ.',
    'Look at whom “the human being” covers before the exception.',texts);
  g('range',sc,'مِنْ أَيْنَ جَاءَ الْقَيْدُ فِي الْمِثَالِ؟','Where does the limit come from in this example?',
    ['same','مِنَ الْكَلَامِ نَفْسِهِ','From the same statement'],
    ['other-verse','مِنْ آيَةٍ أُخْرَى','From a separate verse'],
    ['other-report','مِنْ حَدِيثٍ','From a separate hadith']);
  g('principles',sc,'أَيُّ طَرِيقَةٍ يَسْتَعْمِلُهَا الْحَطَّابُ فِي هَذَا الْمِثَالِ؟','Which method is al-Ḥaṭṭāb using in this example?',
    ['qiyas','الْقِيَاسُ','Qiyās — analogy'],
    ['naskh','النَّسْخُ','Naskh — lifting an earlier ruling'],
    ['takhsis','التَّخْصِيصُ','Takhṣīṣ — limiting the scope of a general ruling'],
    ['jam','الْجَمْعُ مِنْ غَيْرِ تَخْصِيصٍ','Jamʿ — reconcile without specification']);
  groups.principles.namedMethod=true;
  groups['analogy-method']={...groups.principles,family:re};
  framed('s078-waiting','principles','takhsis',
    'يَقْرَأُ الْحَطَّابُ النَّصَّيْنِ مَعًا لِمَعْرِفَةِ عِدَّةِ الْحَامِلِ.',
    'Al-Ḥaṭṭāb reads the two texts together to determine the waiting period during pregnancy.',texts);
  g('qualification',sc,'مَا الْعَمَلُ الَّذِي يَبْحَثُهُ الْحَطَّابُ فِي هَذَا الْمِثَالِ؟','What interpretive step is al-Ḥaṭṭāb considering here?',
    ['carry','حَمْلُ اللَّفْظِ الْمُطْلَقِ عَلَى الْمُقَيَّدِ فِي نَصٍّ آخَرَ','Reading the unqualified wording in light of a qualification in another text'],
    ['except','الْعَمَلُ بِاسْتِثْنَاءٍ فِي نَفْسِ الْجُمْلَةِ','Applying an exception stated in the same sentence'],
    ['lift','رَفْعُ حُكْمٍ بِدَلِيلٍ مُتَأَخِّرٍ','Lifting a ruling by later evidence']);
  framed('s078-qualification','qualification','carry',
    'فِي هَذَا الْمِثَالِ الْفِقْهِيِّ التَّارِيخِيِّ، يَرِدُ وَصْفُ الْإِيمَانِ فِي كَفَّارَةِ الْقَتْلِ الْخَطَإِ، وَلَا يُذْكَرُ فِي لَفْظِ كَفَّارَةِ الظِّهَارِ.',
    'In this historical legal comparison, the expiation for killing by mistake names the qualification of belief. The wording on ẓihār—declaring one’s wife as forbidden as one’s mother—does not state it.',texts);
  framed('s079-inheritance','range','other-report',
    'يَجْمَعُ الْحَطَّابُ بَيْنَ الْخِطَابِ فِي مِيرَاثِ الْأَوْلَادِ وَالنَّصِّ عَنِ الِاخْتِلَافِ فِي الدِّينِ.',
    'Al-Ḥaṭṭāb reads the provision on children’s inheritance alongside the wording about difference of religion.',texts);
  framed('s080-tayammum','range','other-verse',
    'يَبْحَثُ الْحَطَّابُ فِي حَالَةِ مَنْ لَمْ يَجِدْ مَاءً لِلطَّهَارَةِ. صِيغَةُ الْحَدِيثِ الْمَرْبُوطَةُ هُنَا فِي مُسْلِمٍ بِالْبِنَاءِ لِلْمَجْهُولِ.',
    'Al-Ḥaṭṭāb considers the case of someone who finds no water for purification. The wording linked here from Muslim is passive.',texts);
  q('s080-harvest','range','other-report',texts);
  g('change',sc,'مَا الْعِلَاقَةُ بَيْنَ الْحُكْمَيْنِ فِي قِرَاءَةِ الْحَطَّابِ؟','How are the rulings related in al-Ḥaṭṭāb’s reading?',
    ['ends','انْتَهَتِ الْحَالَةُ الَّتِي يَنْطَبِقُ فِيهَا الْحُكْمُ','The situation in which the ruling applied ended'],
    ['raised','رَفَعَ دَلِيلٌ مُتَأَخِّرٌ حُكْمًا كَانَ سَيَبْقَى','Later evidence lifted a ruling that would otherwise continue'],
    ['limited','بَقِيَ الْحُكْمُ الْعَامُّ لِغَيْرِ الْحَالَةِ الْمُسْتَثْنَاةِ','The general rule continues for other cases']);
  q('s093-friday','change','ends',texts);
  framed('s093-hunting','change','ends','الْمِثَالُ يَتَنَاوَلُ الشَّخْصَ نَفْسَهُ فِي حَالَتَيْنِ: وَهُوَ مُحْرِمٌ وَبَعْدَ التَّحَلُّلِ.',
    'The example looks at the same person in two situations: in iḥrām and after leaving it.',texts);
  framed('s097-graves','principles','naskh',
    'يَسْتَشْهِدُ الْحَطَّابُ بِخَبَرٍ فِيهِ نَهْيٌ سَابِقٌ وَخِطَابٌ لَاحِقٌ عَنِ الْفِعْلِ نَفْسِهِ.',
    'Al-Ḥaṭṭāb cites a report with an earlier prohibition and a later instruction about the same act.',
    {...texts,...feedback('الْخِطَابُ اللَّاحِقُ يَرْفَعُ النَّهْيَ السَّابِقَ. وَفِي لَفْظِ الشَّرْحِ «كُنْتُ نَهَيْتُكُمْ»، أَمَّا طَرِيقُ مُسْلِمٍ الْمَعْرُوضُ فَيَبْدَأُ بِـ«نَهَيْتُكُمْ».',
      'The later instruction lifts the earlier prohibition. The commentary’s wording begins kuntu nahaytukum; the displayed route in Muslim begins nahaytukum.')});
  framed('s103-crops','change','limited','ظَاهِرُ الْخَبَرِ الْأَوَّلِ يَشْمَلُ الزَّرْعَ الَّذِي يَسْقِيهِ الْمَطَرُ، ثُمَّ يَرِدُ خَبَرٌ عَنْ مِقْدَارٍ مُعَيَّنٍ.',
    'The general wording covers rain-irrigated crops; the other report concerns a particular amount.',texts);
  g('replacement',sc,'كَيْفَ يَصِفُ الْحَطَّابُ أَثَرَ التَّغْيِيرِ فِي هَذَا الْمِثَالِ؟','What happened to the earlier duty, in al-Ḥaṭṭāb’s account?',
    ['swap','حَلَّ وَاجِبٌ آخَرُ مَحَلَّ الْوَاجِبِ الْأَوَّلِ','A new duty took its place'],
    ['none','رُفِعَ الْوَاجِبُ مِنْ غَيْرِ بَدَلٍ','The duty was lifted without a substitute']);
  framed('s096-replacement','replacement','swap',
    'كَانَ التَّوَجُّهُ إِلَى بَيْتِ الْمَقْدِسِ يُعْرَفُ مِنْ عَمَلِ النَّبِيِّ ﷺ. ثُمَّ جَاءَ الْأَمْرُ فِي الْآيَةِ.',
    'Facing Jerusalem was known from Prophetic practice. Then came the direction in the verse.',
    {...texts,...feedback('صَارَ التَّوَجُّهُ إِلَى الْمَسْجِدِ الْحَرَامِ مَطْلُوبًا بَدَلَ التَّوَجُّهِ إِلَى بَيْتِ الْمَقْدِسِ.',
      'Facing the Sacred Mosque took the place of facing Jerusalem.')});
  framed('s096-charity','replacement','none',
    'يَذْكُرُ الْحَطَّابُ الصَّدَقَةَ قَبْلَ مُنَاجَاةِ الرَّسُولِ ﷺ. وَتَأْتِي الْآيَةُ التَّالِيَةُ بَعْدَ آيَةِ الصَّدَقَةِ.',
    'Al-Ḥaṭṭāb discusses giving charity before a private consultation with the Prophet ﷺ. The first verse is followed by the other passage shown here.',texts);
  g('burden',sc,'كَيْفَ تَغَيَّرَ مَا كَانَ مَطْلُوبًا فِي الْمِثَالِ؟','How did the change affect what was required?',
    ['more','صَارَ أَشَدَّ','It became more demanding'],
    ['less','صَارَ أَخَفَّ','It became less demanding'],
    ['same','لَمْ يَتَغَيَّرْ مِقْدَارُ الْمَطْلُوبِ','The burden stayed the same']);
  framed('s096-fidyah','principles','naskh',
    'يَنْظُرُ الْحَطَّابُ فِي حَالِ مَنْ حَضَرَ رَمَضَانَ وَاسْتَطَاعَ الصِّيَامَ: كَانَ لَهُ أَنْ يَصُومَ أَوْ يُطْعِمَ، ثُمَّ تَعَيَّنَ عَلَيْهِ الصِّيَامُ.',
    'Al-Ḥaṭṭāb considers someone present for Ramadan and able to fast: at first they could fast or feed someone, then fasting was required.',
    {...texts,defer:['https://sunnah.com/bukhari:4507'],...feedback('رُفِعَ التَّخْيِيرُ لِلْقَادِرِ الْحَاضِرِ بِالدَّلِيلِ الْمُتَأَخِّرِ. وَبَقِيَتْ تِلَاوَةُ الْآيَةِ الْأُولَى.',
      'Later evidence ended the earlier choice for the person present and able to fast. The earlier verse remains recited.')});
  q('s096-ratio','burden','less',texts);
  g('reconcile',sc,'مَا الَّذِي يَعْتَمِدُ عَلَيْهِ الْحَلُّ فِي هَذِهِ الْقِرَاءَةِ؟','What does this way of resolving the two texts depend on?',
    ['context','اخْتِلَافُ الْحَالِ الَّتِي يَتَنَاوَلُهَا كُلُّ خَبَرٍ','Different circumstances for the two reports'],
    ['date','مَعْرِفَةُ تَرْتِيبِ النُّزُولِ','Knowing the order of revelation'],
    ['page','تَرْتِيبُ النَّصَّيْنِ عَلَى الصَّفْحَةِ','The order of the texts on the page']);
  groups['testimony-principles']={...groups.principles,choices:{...groups.principles.choices,
    takhsis:bi('تَخْصِيصُ عُمُومِ أَحَدِ الْخَبَرَيْنِ بِنَصٍّ خَاصٍّ','A specific text restricts one general report'),
    jam:bi('الْجَمْعُ بِحَمْلِ كُلِّ خَبَرٍ عَلَى حَالٍ','Reconcile by assigning each report to its own circumstances')
  }};
  framed('s100-testimony','testimony-principles','jam',
    'يَذْكُرُ الْحَطَّابُ فَهْمًا لِلْخَبَرَيْنِ يَنْظُرُ فِيهِ: هَلْ يَعْلَمُ صَاحِبُ الْحَقِّ بِالشَّاهِدِ؟',
    'In one reading al-Ḥaṭṭāb reports, what matters is whether the person with the claim already knows about the witness.',
    {...texts,...feedback('يُخَصَّصُ كُلُّ خَبَرٍ بِحَالٍ: يَعْلَمُ صَاحِبُ الْحَقِّ بِالشَّاهِدِ أَوْ لَا يَعْلَمُ. فَيُعْمَلُ بِالْخَبَرَيْنِ، كُلٌّ فِي حَالِهِ، لَا عَلَى أَنَّ أَحَدَهُمَا نَصٌّ خَاصٌّ يُضَيِّقُ عُمُومَ الْآخَرِ. وَيَنْقُلُ الْحَطَّابُ وَجْهًا آخَرَ يُفَرِّقُ بَيْنَ أَنْوَاعِ الْحُقُوقِ.',
      'Each report is limited to its own situation: whether or not the person with the claim knows about the witness. Both reports still apply; one is not a specific text narrowing the other. Al-Ḥaṭṭāb also reports a distinction based on the kind of claim.')});
  framed('s101-widow','reconcile','date',
    'يُحِيلُ الْحَطَّابُ إِلَى آيَتَيِ الْمُتَوَفَّى عَنْهَا زَوْجُهَا، وَيَبْحَثُ كَيْفَ نَعْرِفُ مَا غَيَّرَ الْحُكْمَ الْأَوَّلَ.',
    'Al-Ḥaṭṭāb goes back to the widowhood verses to ask how we know which ruling changed the earlier one.',texts);

  g('sunnah',tr,'مَاذَا يَنْقُلُ الْخَبَرُ فِي اسْتِدْلَالِ الْحَطَّابِ؟','What does the report show in al-Ḥaṭṭāb’s argument?',
    ['act','فِعْلًا فَعَلَهُ النَّبِيُّ ﷺ','The Prophet’s own action'],
    ['approval','عِلْمَ النَّبِيِّ ﷺ بِفِعْلِ غَيْرِهِ مِنْ غَيْرِ إِنْكَارٍ','The Prophet knew what someone else did and did not object'],
    ['speech','أَمْرًا صَرِيحًا لِلصَّحَابَةِ بِأَدَاءِ ذَلِكَ الْفِعْلِ','An explicit instruction for the Companions to do that act']);
  q('s073-travel','sunnah','act',{...texts,neutralReport:true});
  q('s090-lizard','sunnah','approval',{...texts,neutralReport:true});
  g('resolve',tr,'مَا الْمَعْنَى الَّذِي يَسْتَشْهِدُ لَهُ الْحَطَّابُ بِالْآيَةِ؟','What sense of the word does al-Ḥaṭṭāb illustrate with the verse?',
    ['resolve','الْعَزْمُ عَلَى أَمْرٍ','Resolving upon a course of action'],
    ['legal','اتِّفَاقُ الْمُجْتَهِدِينَ عَلَى حُكْمٍ','Jurists agreeing on a legal ruling']);
  framed('s106-resolve','resolve','resolve','الْخِطَابُ فِي الْآيَةِ مِنْ نُوحٍ عَلَيْهِ السَّلَامُ لِقَوْمِهِ.',
    'In the verse, Noah is speaking to his people.',texts);
  g('deeds',tr,'مَا الْمَسْأَلَةُ الَّتِي يُبَيِّنُهَا هَذَا الْفِعْلُ عِنْدَ الْحَطَّابِ؟','What question about the Prophet’s actions does this example illustrate?',
    ['specific','فِعْلٌ دَلَّ دَلِيلٌ عَلَى اخْتِصَاصِهِ بِالنَّبِيِّ ﷺ','A practice shown to be specific to the Prophet ﷺ'],
    ['emulate','عِبَادَةٌ يُنْظَرُ فِي الِاقْتِدَاءِ بِهَا لِعَدَمِ دَلِيلٍ عَلَى الْخُصُوصِيَّةِ','An act of worship considered for emulation because no evidence makes it exclusive'],
    ['ordinary','عَادَةٌ يُبْحَثُ فِيهَا فَرْقُ الْفِعْلِ عَنْ كَيْفِيَّتِهِ','An ordinary activity, with a separate question about imitating how it was done']);
  q('s087-fasting','deeds','specific',texts);
  framed('s087-night','deeds','emulate',
    'يَذْكُرُ الْحَطَّابُ صَلَاةَ اللَّيْلِ فِي السِّيَاقِ الَّذِي يَسْتَشْهِدُ فِيهِ بِهَذِهِ الْآيَةِ.',
    'Al-Ḥaṭṭāb discusses night prayer in the branch where he cites this verse.',texts);

  framed('s120-nabidh','analogy-method','qiyas',
    'قَارَنَ الْحَطَّابُ النَّبِيذَ الْمُسْكِرَ بِالْخَمْرِ: كِلَاهُمَا يُسْكِرُ.',
    'Al-Ḥaṭṭāb compares intoxicating nabīdh with khamr: both intoxicate.',
    {...texts,defer:['https://sunnah.com/muslim:2003a'],...feedback(
      'يَقِيسُ الْحَطَّابُ النَّبِيذَ الْمُسْكِرَ عَلَى الْخَمْرِ لِاشْتِرَاكِهِمَا فِي الْإِسْكَارِ. وَالْحَدِيثُ الْمُعْرَضُ هُنَا يَشْمَلُ كُلَّ مُسْكِرٍ مُبَاشَرَةً؛ فَلَا يَتَوَقَّفُ الْحُكْمُ عَلَى الْقِيَاسِ وَحْدَهُ.',
      'Al-Ḥaṭṭāb compares intoxicating nabīdh to khamr because both intoxicate. The hadith shown here also applies directly to all intoxicants, so the ruling does not depend on the analogy alone.')});
  g('rice-angle',re,'عَلَامَ اخْتَلَفَ الْمَذْهَبَانِ فِي هَذَا الْمِثَالِ؟','What differs between the two schools in this example?',
    ['cause','الْوَصْفُ الَّذِي يَرْبِطُ الْفَرْعَ بِالْأَصْلِ','The feature linking the new case to the original'],
    ['rule','الْحُكْمُ الَّذِي يُعْطَى لِلْفَرْعِ','The ruling applied to the new case'],
    ['original','الْأَصْلُ الَّذِي يُقَاسُ عَلَيْهِ','The original case they compare it to']);
  framed('s117-rice','rice-angle','cause',
    'يُلْحِقُ الْمَالِكِيَّةُ وَالشَّافِعِيَّةُ الْأَرُزَّ بِالْقَمْحِ فِي هَذَا الْحُكْمِ. فِي التَّعْلِيلِ يُذْكَرُ الْقُوتُ الَّذِي يُدَّخَرُ عِنْدَ الْمَالِكِيَّةِ، وَالطَّعَامُ عِنْدَ الشَّافِعِيَّةِ.',
    'Mālikīs and Shāfiʿīs apply the wheat ruling to rice here. The Mālikī account cites its being a storable staple; the Shāfiʿī account cites its being food.',texts);
  g('baseline',re,'مَا نُقْطَةُ الْبَدْءِ فِي اسْتِدْلَالِ الْحَطَّابِ؟','What starting point is al-Ḥaṭṭāb using?',
    ['benefit','إِبَاحَةُ النَّافِعِ فِي الْأَصْلِ','Beneficial things are permitted by default'],
    ['no-duty','عَدَمُ ثُبُوتِ وَاجِبٍ جَدِيدٍ بِلَا دَلِيلٍ','No additional duty is established without evidence'],
    ['harm','الْمَنْعُ مِنَ الضَّرَرِ','Harm is treated as prohibited']);
  q('s124-earth','baseline','benefit',texts);
  framed('s124-harm','baseline','harm',
    'يَفْرُقُ الْحَطَّابُ بَيْنَ النَّافِعِ وَالضَّارِّ. وَتُحَسِّنُ الْحَاشِيَةُ الْحَدِيثَ، لَا كُلَّ طَرِيقٍ بِمُفْرَدِهِ.',
    'Al-Ḥaṭṭāb distinguishes what benefits people from what harms them. The editor grades the report ḥasan, which does not make every individual route sound.',texts);
  g('judgment',re,'مَاذَا يَسْتَفِيدُ الْحَطَّابُ مِنَ الْخَبَرِ عَنِ الْحَاكِمِ؟','What does al-Ḥaṭṭāb take from the report about the judge?',
    ['distinction','يَحْصُلُ الْأَجْرُ مَعَ الْخَطَإِ فِي هَذِهِ الصُّورَةِ، وَلَا يَصِيرُ الْخَطَأُ صَوَابًا','Qualified effort can be rewarded when the judgment is mistaken; that does not make it correct'],
    ['all','كُلُّ نَتِيجَةٍ يَصِلُ إِلَيْهَا الْحَاكِمُ صَوَابٌ','Every conclusion the judge reaches is correct'],
    ['none','لَا أَجْرَ لِمَنِ اجْتَهَدَ وَأَخْطَأَ فِي هَذِهِ الصُّورَةِ','A judge who makes the effort and errs receives no reward here']);
  framed('s134-judge','judgment','distinction',
    'يَذْكُرُ الْحَطَّابُ حَالَ الْحَاكِمِ الْمُؤَهَّلِ بَعْدَ بَذْلِ الْوُسْعِ، وَيُفَرِّقُ بَيْنَ أَجْرِ مَنْ أَصَابَ وَأَجْرِ مَنْ أَخْطَأَ.',
    'Al-Ḥaṭṭāb discusses the qualified judge who has made the effort, contrasting the reward for getting it right with the reward for erring.',
    {...texts,...feedback('يُفَرِّقُ الْخَبَرُ بَيْنَ الْمُصِيبِ وَالْمُخْطِئِ مَعَ إِثْبَاتِ الْأَجْرِ لَهُمَا فِي هَذِهِ الصُّورَةِ.',
      'The report distinguishes a correct judgment from a mistaken one while allowing reward for both in this situation.')});

  // These comparisons require both sides to appear before the learner answers.
  const pairs = new Set([
    's050-commands','s061-lam','s062-allowance','s070-equality','s078-waiting','s078-qualification',
    's079-inheritance','s080-tayammum','s080-harvest','s093-friday','s093-hunting',
    's096-replacement','s096-charity','s096-fidyah','s096-ratio','s100-testimony',
    's101-widow','s103-crops','s134-judge'
  ]);
  // Do not draw two views of the same underlying case within one round.
  const motifs = [['s050-commands','s061-obligation'],['s062-hunt','s093-hunting'],['s080-harvest','s103-crops']];
  window.MIFTAH_WARQAT_QUIZ_DATA = {
    families,groups,items:items.map(item=>({...item,minTexts:pairs.has(item.id)?2:1})),motifs
  };
})();
