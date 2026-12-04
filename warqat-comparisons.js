(() => {
  const pair = (ar, en) => ({ar, en});
  const group = (id, topics, ar, en, cases) => ({id, topics:topics.split(' '), title:pair(ar,en), cases});
  const contrast = (ar, en, ruleAr, ruleEn, exampleAr, exampleEn, sharh, evidence = false, related) => ({
    title:pair(ar,en), explanation:pair(ruleAr,ruleEn),
    exampleText:pair(exampleAr,exampleEn), sharh, evidence, related
  });

  // Comparisons are app study notes. Only the source record supplies quotations.
  window.MIFTAH_WARQAT_COMPARISONS = [
    group('discipline', 'opening usul-definition', 'الْفِقْهُ وَأُصُولُهُ', 'Fiqh and its principles', [
      contrast('الْفِقْهُ', 'Fiqh', 'الْفِقْهُ هُنَا مَعْرِفَةُ أَحْكَامٍ يُتَوَصَّلُ إِلَيْهَا بِالِاجْتِهَادِ.', 'Fiqh here means knowing rulings worked out from evidence.',
        'يَذْكُرُ الْحَطَّابُ اشْتِرَاطَ النِّيَّةِ فِي الْوُضُوءِ عِنْدَ الشَّافِعِيَّةِ. هَذَا حُكْمُ فِعْلٍ مُعَيَّنٍ.', 'Al-Ḥaṭṭāb gives the Shāfiʿī requirement of intending wuḍūʾ. It is a ruling about one particular act.', 's030-intention'),
      contrast('أُصُولُ الْفِقْهِ', 'Uṣūl al-fiqh', 'يَبْحَثُ عِلْمُ الْأُصُولِ فِي كَيْفِيَّةِ فَهْمِ الدَّلِيلِ وَاسْتِعْمَالِهِ.', 'Uṣūl studies how to understand evidence and use it to reach rulings.',
        'فِي مِثَالِ الصَّلَاةِ يَنْظُرُ الْحَطَّابُ فِي مَعْنَى صِيغَةِ الْأَمْرِ عِنْدَ غِيَابِ قَرِينَةٍ تُغَيِّرُهُ.', 'In the prayer example, al-Ḥaṭṭāb asks what a command means when no clue points to another reading.', 's061-obligation', true)
    ]),
    group('duty-validity', 'rulings prohibition', 'التَّكْلِيفُ وَصِحَّةُ الْفِعْلِ', 'What should I do, and does it count?', [
      contrast('حُكْمُ التَّكْلِيفِ', 'What is required?', 'يَتَعَلَّقُ التَّكْلِيفُ بِطَلَبِ الْفِعْلِ أَوِ التَّرْكِ، أَوْ بِالتَّخْيِيرِ بَيْنَهُمَا.', 'A duty or permission tells you whether to do something, leave it, or choose between the two.',
        'رَدُّ الْوَدِيعَةِ يُؤَدِّي الْوَاجِبَ. وَيَفْصِلُ الْحَطَّابُ بَيْنَ أَدَاءِ الْوَاجِبِ وَالثَّوَابِ عَلَيْهِ.', 'Returning a deposit fulfills a duty. Al-Ḥaṭṭāb asks separately whether the person is rewarded for it.', 's041-intention'),
      contrast('صِحَّةُ الْفِعْلِ', 'Does the act count?', 'هُنَا نَسْأَلُ هَلْ يُعْتَدُّ بِالْفِعْلِ أَوْ يَتَرَتَّبُ عَلَيْهِ أَثَرُهُ.', 'Here the question is whether the act counts in law or produces its legal effect.',
        'الْبَيْعُ الصَّحِيحُ يُبِيحُ لِلْمُشْتَرِي الِانْتِفَاعَ بِمَا اشْتَرَاهُ. هَذَا أَثَرُ الْبَيْعِ، لَا طَلَبُهُ.', 'A valid sale lets the buyer use what they bought. That is the effect of the sale, not a command to make one.', 's041-effect')
    ]),
    group('concept-judgment', 'knowledge', 'التَّصَوُّرُ وَالتَّصْدِيقُ', 'Grasping an idea or judging a claim', [
      contrast('التَّصَوُّرُ', 'Grasping a concept', 'التَّصَوُّرُ أَنْ تَفْهَمَ مَا هُوَ الشَّيْءُ.', 'Taṣawwur is grasping what something is.',
        'يُمَثِّلُ الْحَطَّابُ بِتَصَوُّرِ الْإِنْسَانِ حَيَوَانًا نَاطِقًا، أَيْ ذَا عَقْلٍ.', 'The example is grasping what a human is: a rational animal.', 's043-human'),
      contrast('التَّصْدِيقُ', 'Judging a claim', 'التَّصْدِيقُ أَنْ تَحْكُمَ بِصِدْقِ قَضِيَّةٍ.', 'Taṣdīq is judging a claim to be true.',
        'فِي مِثَالِ الْحَطَّابِ، لَا تَكْتَفِي بِفَهْمِ مَعْنَى الْعَالَمِ، بَلْ تَحْكُمُ بِأَنَّ لَهُ بَدَايَةً.', 'In al-Ḥaṭṭāb’s example, you do more than grasp what the world is: you judge that it had a beginning.', 's043-world')
    ]),
    group('ways-of-knowing', 'kinds-of-knowledge reasoning', 'الْعِلْمُ الضَّرُورِيُّ وَالْمُكْتَسَبُ', 'Immediate and acquired knowledge', [
      contrast('الْعِلْمُ الضَّرُورِيُّ', 'Immediate knowledge', 'تَعْلَمُ الشَّيْءَ مِنْ غَيْرِ حَاجَةٍ إِلَى نَظَرٍ وَاسْتِدْلَالٍ.', 'You know it without having to reason it out.',
        'تَسْمَعُ الصَّوْتَ فَتُدْرِكُهُ، وَلَا تَحْتَاجُ إِلَى حُجَّةٍ لِإِدْرَاكِهِ.', 'Hearing a sound makes you aware of it; you do not first have to argue that it is there.', 's045-senses'),
      contrast('الْعِلْمُ الْمُكْتَسَبُ', 'Acquired knowledge', 'تَصِلُ إِلَى النَّتِيجَةِ بَعْدَ النَّظَرِ فِي الدَّلِيلِ.', 'You reach a conclusion by reasoning from evidence.',
        'يَسْتَدِلُّ الْحَطَّابُ بِتَغَيُّرِ الْعَالَمِ عَلَى أَنَّ لَهُ بَدَايَةً. تَغَيُّرُهُ دَلِيلٌ، وَبِدَايَتُهُ نَتِيجَةُ النَّظَرِ.', 'Al-Ḥaṭṭāb argues that the world had a beginning because it changes. Change is his evidence; a beginning is his conclusion.', 's047-inferred')
    ]),
    group('degrees', 'supposition reasoning evidence-priority', 'الْيَقِينُ وَالظَّنُّ وَالشَّكُّ', 'Certainty, likelihood, and doubt', [
      contrast('الْيَقِينُ', 'Certainty', 'تَعْلَمُ أَنَّ الْأَمْرَ كَذَلِكَ، وَلَا يَبْقَى عِنْدَكَ احْتِمَالٌ مُعْتَبَرٌ لِخِلَافِهِ.', 'You know the answer; the opposite is not a live possibility.',
        'مِنْ أَمْثِلَةِ الْحَطَّابِ: الْكُلُّ أَكْبَرُ مِنْ جُزْئِهِ.', 'One of al-Ḥaṭṭāb’s examples: the whole is greater than its part.', 's047-immediate'),
      contrast('الظَّنُّ', 'Likelihood', 'يَتَرَجَّحُ أَحَدُ الِاحْتِمَالَيْنِ مَعَ بَقَاءِ احْتِمَالِ الْآخَرِ.', 'One answer seems more likely, but you could still be wrong.',
        'هَلْ قَامَ زَيْدٌ؟ إِنْ تَرَجَّحَ عِنْدَكَ قِيَامُهُ مِنْ غَيْرِ يَقِينٍ، فَهَذَا ظَنٌّ.', 'Did Zayd stand? If you lean toward yes but are not sure, that is ẓann.', 's050-zayd'),
      contrast('الشَّكُّ', 'Doubt', 'لَا يَتَرَجَّحُ عِنْدَكَ أَحَدُ الِاحْتِمَالَيْنِ.', 'Neither answer seems more likely than the other.',
        'إِذَا اسْتَوَى عِنْدَكَ قِيَامُ زَيْدٍ وَعَدَمُهُ فِي الْمِثَالِ نَفْسِهِ، فَهَذَا شَكٌّ.', 'If yes and no seem equally likely in the same case, that is shakk.', 's050-zayd')
    ]),
    group('speech-purpose', 'speech-types reports', 'الْخَبَرُ وَالسُّؤَالُ وَالطَّلَبُ', 'Statement, question, or request?', [
      contrast('الْخَبَرُ', 'Statement', 'يُخْبِرُ الْمُتَكَلِّمُ بِشَيْءٍ يُمْكِنُ أَنْ يُطَابِقَ الْوَاقِعَ أَوْ يُخَالِفَهُ.', 'A statement makes a claim that can match or fail to match what happened.',
        '«جَاءَ زَيْدٌ» يُخْبِرُ بِمَجِيئِهِ.', '“Zayd came” claims that he arrived.', 's054-report'),
      contrast('السُّؤَالُ', 'Question', 'يَطْلُبُ الْمُتَكَلِّمُ مَعْرِفَةَ شَيْءٍ وَلَا يُخْبِرُ بِوُقُوعِهِ.', 'A question seeks an answer; it does not assert it.',
        '«هَلْ قَامَ زَيْدٌ؟» يَطْلُبُ جَوَابًا.', '“Did Zayd stand?” asks for an answer.', 's054-question'),
      contrast('طَلَبُ الْفِعْلِ أَوِ التَّرْكِ', 'Request to act or refrain', 'قَدْ يُرِيدُ الْمُتَكَلِّمُ مِنَ الْمُخَاطَبِ أَنْ يَفْعَلَ شَيْئًا أَوْ يَتْرُكَهُ.', 'The speaker may ask the listener to do something or refrain from it.',
        'فِي «قُمْ» وَ«لَا تَقُمْ» يُطْلَبُ الْقِيَامُ أَوْ تَرْكُهُ؛ لَا يُخْبَرُ عَنْ وُقُوعِهِ.', '“Stand” and “do not stand” tell someone what to do or leave alone, not what happened.', 's053-request')
    ]),
    group('word-use', 'literal-figurative clarification evidence-priority', 'الْحَقِيقَةُ وَالْمَجَازُ', 'Literal and figurative use', [
      contrast('الْحَقِيقَةُ', 'Literal use', 'لِلْكَلِمَةِ مَعْنًى مَعْرُوفٌ فِي سِيَاقِ اسْتِعْمَالِهَا.', 'A word can keep its established meaning in the setting where it is used.',
        '«الْأَسَدُ» اسْمُ الْحَيَوَانِ فِي اللُّغَةِ. وَ«الصَّلَاةُ» اسْمٌ لِلْعِبَادَةِ الْمَعْرُوفَةِ فِي الِاسْتِعْمَالِ الشَّرْعِيِّ.', '“Lion” names the animal in ordinary language. In religious law, ṣalāh names the prescribed prayer.', 's055-literal'),
      contrast('الْمَجَازُ', 'Figurative use', 'تُسْتَعْمَلُ الْكَلِمَةُ فِي مَعْنًى آخَرَ مُرْتَبِطٍ بِمَعْنَاهَا الْمَعْرُوفِ، وَيَدُلُّ السِّيَاقُ عَلَيْهِ.', 'A word can be used for a related meaning that its context points to.',
        'لَا يُرِيدُ الْجِدَارُ شَيْئًا كَالْإِنْسَانِ. فَهِمَ الْحَطَّابُ مِنَ التَّعْبِيرِ أَنَّهُ كَادَ يَسْقُطُ.', 'A wall does not want things like a person does. Al-Ḥaṭṭāb reads the expression as saying it was close to falling.', 's058-wall', true)
    ]),
    group('commands', 'command prohibition', 'مَاذَا تُفِيدُ صِيغَةُ الْأَمْرِ؟', 'What does this command ask of you?', [
      contrast('الْوُجُوبُ', 'Obligation', 'حَمَلَ الْمَتْنُ الْأَمْرَ عَلَى الْوُجُوبِ مَا لَمْ تَدُلَّ قَرِينَةٌ عَلَى غَيْرِهِ.', 'In this matn a command normally makes the act required, unless a clue tells you otherwise.',
        'يُمَثِّلُ الْحَطَّابُ بِالْأَمْرِ بِإِقَامَةِ الصَّلَاةِ.', 'Al-Ḥaṭṭāb illustrates this with the command to establish prayer.', 's061-obligation', true),
      contrast('النَّدْبُ', 'Recommendation', 'قَدْ يُطْلَبُ الْفِعْلُ مِنْ غَيْرِ أَنْ يَكُونَ وَاجِبًا.', 'A command can encourage an act without making it required.',
        'حَمَلَ الْحَطَّابُ الْأَمْرَ بِالْمُكَاتَبَةِ، فِي هَذَا الْمِثَالِ الْفِقْهِيِّ التَّارِيخِيِّ، عَلَى النَّدْبِ.', 'Al-Ḥaṭṭāb reads the command about a historical contract for manumission as encouragement, not a duty.', 's061-contract', true),
      contrast('الْإِبَاحَةُ', 'Permission', 'قَدْ تَدُلُّ الصِّيغَةُ عَلَى السَّمَاحِ بِالْفِعْلِ، كَأَنْ يَنْتَهِيَ الْمَنْعُ السَّابِقُ.', 'A command can signal that an act is allowed, as when an earlier restriction no longer applies.',
        'بَعْدَ التَّحَلُّلِ مِنَ الْإِحْرَامِ يُسْمَحُ بِالصَّيْدِ؛ لَا يَلْزَمُ أَنْ تَصْطَادَ.', 'After leaving iḥrām, one may hunt; hunting is not required.', 's062-hunt', true)
    ]),
    group('scope', 'general particular', 'الْعُمُومُ وَحُدُودُهُ', 'General wording and its limits', [
      contrast('اللَّفْظُ الْعَامُّ', 'General wording', 'يَشْمَلُ كُلَّ مَا يَدْخُلُ فِيهِ مِنْ غَيْرِ عَدَدٍ مَحْدُودٍ.', 'It covers all members of the group it names without setting a number.',
        '«عَمَمْتُ جَمِيعَ النَّاسِ بِالْعَطَاءِ» لَا يَقْتَصِرُ عَلَى زَيْدٍ وَعَمْرٍو.', '“I included everyone in the gift” does not limit it to Zayd and ʿAmr.', 's071-gift'),
      contrast('التَّخْصِيصُ الْمُتَّصِلُ', 'A limit in the same statement', 'يَأْتِي الْقَيْدُ فِي الْكَلَامِ نَفْسِهِ؛ كَالِاسْتِثْنَاءِ أَوِ الشَّرْطِ أَوِ الصِّفَةِ.', 'The statement includes its own limit: for example, an exception, condition, or description.',
        '«قَامَ الْقَوْمُ إِلَّا زَيْدًا»: خَرَجَ زَيْدٌ بِكَلَامٍ فِي الْجُمْلَةِ نَفْسِهَا.', '“The people stood except Zayd”: the same sentence leaves Zayd out.', 's076-connected'),
      contrast('التَّخْصِيصُ الْمُنْفَصِلُ', 'A limit from separate evidence', 'يُبَيِّنُ دَلِيلٌ آخَرُ أَنَّ الْحُكْمَ الْعَامَّ لَا يَشْمَلُ بَعْضَ الْحَالَاتِ.', 'Another proof shows that some cases fall outside the general rule.',
        'عِنْدَ الْحَطَّابِ، نَصُّ عِدَّةِ الْحَامِلِ يُبَيِّنُ حُكْمَ هَذِهِ الْحَالَةِ عَلَى حِدَةٍ.', 'In al-Ḥaṭṭāb’s reading, the text about pregnancy specifies a separate waiting period for that case.', 's078-waiting', true)
    ]),
    group('exceptions', 'particular', 'الِاسْتِثْنَاءُ الْمُنْقَطِعُ وَالْفَصْلُ فِي الْكَلَامِ', 'An exception outside the group and a break in speech', [
      contrast('الِاسْتِثْنَاءُ الْمُنْقَطِعُ', 'Outside the named group', 'الْمُسْتَثْنَى لَيْسَ مِنْ جِنْسِ الْمَجْمُوعَةِ، وَقَدْ يُذْكَرُ فِي الْجُمْلَةِ نَفْسِهَا.', 'The exception is outside the named group, even when it is in the same sentence.',
        'فِي «قَامَ الْقَوْمُ إِلَّا حِمَارًا» لَا يَدْخُلُ الْحِمَارُ فِي الْقَوْمِ، وَلَكِنَّ مَصَاحَبَتَهُ لَهُمْ مَأْلُوفَةٌ فِي الْمِثَالِ.', 'In “the people stood except a donkey,” the donkey is not one of the people, though it can be with them.', 's076-disconnected'),
      contrast('الْفَصْلُ بَيْنَ أَجْزَاءِ الْكَلَامِ', 'A gap within the speech', 'هُنَا نَسْأَلُ عَنْ وَصْلِ الْأَلْفَاظِ، لَا عَنِ انْتِمَاءِ الْمُسْتَثْنَى إِلَى الْمَجْمُوعَةِ.', 'Here the question is whether the words go together, not whether the exception belongs to the group.',
        'فِي مِثَالِ «جَاءَ الْقَوْمُ» ثُمَّ «إِلَّا زَيْدًا»، يُفَرِّقُ الْحَطَّابُ بَيْنَ السَّكْتَةِ الْيَسِيرَةِ وَالْفَاصِلِ الَّذِي يَقْطَعُ الْكَلَامَ، وَيَنْقُلُ خِلَافًا.', 'When “except Zayd” follows “the group came,” al-Ḥaṭṭāb distinguishes a brief pause from a real break in speech and reports disagreement.', 's077-delay')
    ]),
    group('apparent', 'clarification evidence-priority', 'النَّصُّ وَالظَّاهِرُ وَالْمُجْمَلُ', 'One meaning, a likely meaning, or an open question?', [
      contrast('النَّصُّ', 'Unambiguous wording', 'لِهَذَا اللَّفْظِ مَعْنًى مُحَدَّدٌ فِي مَوْضِعِهِ.', 'The wording has one definite meaning at this point.',
        'الْمُدَّةُ الْمَذْكُورَةُ هُنَا ثَلَاثَةُ أَيَّامٍ.', 'The duration named here is three days.', 's084-three', true),
      contrast('الظَّاهِرُ وَالتَّأْوِيلُ', 'Apparent meaning and interpretation', 'يَسْبِقُ مَعْنًى إِلَى الذِّهْنِ، وَقَدْ يَدُلُّ دَلِيلٌ عَلَى أَنَّ الْمَعْنَى الْآخَرَ هُوَ الْمُرَادُ.', 'One sense comes to mind first. A clue may show that another sense is intended.',
        'فِي «رَأَيْتُ الْيَوْمَ أَسَدًا» يُفْهَمُ الْحَيَوَانُ أَوَّلًا. وَقَدْ يَدُلُّ السِّيَاقُ عَلَى رَجُلٍ شُجَاعٍ.', 'In “I saw a lion today,” the animal comes to mind first. Context could point instead to a brave man.', 's085-lion'),
      contrast('الْمُجْمَلُ وَالْبَيَانُ', 'Ambiguous wording that needs clarification', 'لَا يُعَيِّنُ اللَّفْظُ وَحْدَهُ أَيَّ الْمَعْنَيَيْنِ يُرَادُ، فَنَحْتَاجُ إِلَى بَيَانٍ.', 'The wording alone does not settle which meaning is intended. Something else must clarify it.',
        'يَحْتَمِلُ «قُرُوءٍ» عِنْدَ الْحَطَّابِ الْحَيْضَ وَالطُّهْرَ؛ فَلَا يُعَيِّنُ اللَّفْظُ وَحْدَهُ مَا يُعَدُّ.', 'Al-Ḥaṭṭāb explains that qurūʾ can mean periods of menstruation or intervals of purity. The word alone does not tell you what to count.', 's082-quru', true)
    ]),
    group('sunnah-kind', 'prophetic-actions tacit-approval', 'الْفِعْلُ النَّبَوِيُّ وَالْإِقْرَارُ', 'Prophetic act and tacit approval', [
      contrast('الْفِعْلُ النَّبَوِيُّ', 'Prophetic act', 'نَنْظُرُ فِيمَا فَعَلَهُ النَّبِيُّ ﷺ نَفْسُهُ، ثُمَّ نَسْأَلُ عَمَّا يَدُلُّ عَلَيْهِ فِي حَقِّنَا.', 'Start with what the Prophet ﷺ himself did. Then ask what, if anything, it shows for others.',
        'صَلَّى النَّبِيُّ ﷺ دَاخِلَ الْكَعْبَةِ. الْفِعْلُ هُنَا فِعْلُهُ.', 'The Prophet ﷺ prayed inside the Kaʿbah. It was his own act.', 's050-kaaba', true),
      contrast('الْإِقْرَارُ النَّبَوِيُّ', 'Prophetic tacit approval', 'يَفْعَلُ غَيْرُهُ أَوْ يَقُولُ شَيْئًا يَعْلَمُ بِهِ النَّبِيُّ ﷺ وَلَا يُنْكِرُهُ.', 'Someone else does or says something the Prophet ﷺ knows about and does not object to.',
        'أَكَلَ خَالِدٌ الضَّبَّ، وَرَآهُ النَّبِيُّ ﷺ فَلَمْ يُنْكِرْ عَلَيْهِ.', 'Khālid ate the desert lizard. The Prophet ﷺ saw him and did not object.', 's090-lizard', true)
    ]),
    group('reconciliation', 'conflicting-texts particular abrogation', 'الْجَمْعُ بَيْنَ النُّصُوصِ وَالنَّسْخُ', 'Using both texts or finding that a ruling changed', [
      contrast('الْجَمْعُ بِاخْتِلَافِ الْحَالِ', 'Reconcile by circumstances', 'قَدْ يَتَنَاوَلُ كُلُّ نَصٍّ حَالَةً غَيْرَ الَّتِي يَتَنَاوَلُهَا الْآخَرُ.', 'Two texts can both apply if they address different situations.',
        'يَنْقُلُ الْحَطَّابُ وَجْهًا يَفْرُقُ بَيْنَ مَنْ يَعْلَمُ بِالشَّاهِدِ وَمَنْ لَا يَعْلَمُ بِهِ.', 'One explanation al-Ḥaṭṭāb reports distinguishes whether the person with the claim knows about the witness.', 's100-testimony', true),
      contrast('الْجَمْعُ بِالتَّخْصِيصِ', 'Reconcile by limiting the scope', 'قَدْ يَكُونُ الْجَمْعُ بِإِخْرَاجِ بَعْضِ الْحَالَاتِ مِنَ الْحُكْمِ الْعَامِّ وَإِبْقَائِهِ لِلْبَاقِينَ.', 'A specific proof can leave some cases outside a general ruling. Both texts still apply.',
        'فِي مِثَالِ الزُّرُوعِ، يُبَيِّنُ حَدُّ الْخَمْسَةِ أَوْسُقٍ مَا لَا تَجِبُ فِيهِ الزَّكَاةُ بِهَذَا الْحُكْمِ.', 'In the crops example, the five-wasq threshold identifies crops outside the general levy.', 's103-crops', true),
      contrast('النَّسْخُ', 'A later proof lifts the ruling', 'إِنْ رَفَعَ الدَّلِيلُ الْمُتَأَخِّرُ حُكْمًا كَانَ سَيَبْقَى، فَهَذَا نَسْخٌ لَا تَوْزِيعٌ لِلْحُكْمَيْنِ عَلَى حَالَتَيْنِ.', 'If a later proof lifts a ruling that would otherwise continue, it is not just a matter of applying the two texts to different cases.',
        'يَقْرَأُ الْحَطَّابُ آيَةَ الْمَتَاعِ إِلَى الْحَوْلِ وَآيَةَ التَّرَبُّصِ، وَيَجْعَلُ الْمُتَأَخِّرَةَ مُغَيِّرَةً لِلْحُكْمِ. وَلَا يَكْفِي تَرْتِيبُ الْآيَتَيْنِ فِي الْمُصْحَفِ لِمَعْرِفَةِ الْمُتَأَخِّرَةِ.', 'Al-Ḥaṭṭāb reads the verse on a year’s provision alongside the verse on the waiting period. In his account the later verse changes the ruling. Their order on the page does not tell you which came later.', 's101-widow', true)
    ]),
    group('agreement', 'consensus', 'الْإِجْمَاعُ بِالْقَوْلِ وَبِالْفِعْلِ', 'Agreement shown by words or by actions', [
      contrast('الْقَوْلُ', 'By what jurists say', 'يُصَرِّحُ الْمُجْتَهِدُونَ بِالْحُكْمِ نَفْسِهِ.', 'Jurists explicitly state the same ruling.',
        'يَفْتَرِضُ الْحَطَّابُ أَنْ يَقُولُوا جَمِيعًا بِوُجُوبِ فِعْلٍ مُعَيَّنٍ.', 'Al-Ḥaṭṭāb imagines the jurists all saying an act is required.', 's108-speech'),
      contrast('الْفِعْلُ', 'By what jurists do', 'فِي الصُّورَةِ الَّتِي يَبْحَثُهَا الْحَطَّابُ، يَدُلُّ عَمَلُهُمُ الْمُشْتَرَكُ عَلَى اتِّفَاقِهِمْ مِنْ غَيْرِ تَصْرِيحٍ يَسْبِقُهُ.', 'On the account being considered, a shared practice indicates their agreement without a prior statement.',
        'عَدَّ الْحَطَّابُ هَذَا الْمِثَالَ صَعْبَ التَّحَقُّقِ. وَلَمْ يَعُدَّ جَمْعَ الْمَصَاحِفِ مِثَالًا خَالِصًا لَهُ لِتَقَدُّمِ الْمُشَاوَرَةِ.', 'Al-Ḥaṭṭāb finds a pure case hard to establish. He rejects the codices as an instance of agreement by action alone because consultation came first.', 's109-codices')
    ]),
    group('report-weight', 'reports kinds-of-knowledge', 'الْمُتَوَاتِرُ وَالْآحَادُ', 'Mass transmission and other reports', [
      contrast('الْخَبَرُ الْمُتَوَاتِرُ', 'Mutawātir: mass transmission', 'يَنْقُلُهُ فِي كُلِّ طَبَقَةٍ جَمْعٌ لَا يُتَصَوَّرُ عَادَةً اتِّفَاقُهُمْ عَلَى اخْتِلَاقِهِ، وَأَصْلُهُ سَمَاعٌ أَوْ مُشَاهَدَةٌ.', 'At each stage, groups pass it on who could not ordinarily agree to invent it. It starts from what people heard or saw.',
        'يَذْكُرُ الْحَطَّابُ الْعِلْمَ بِوُجُودِ النَّبِيِّ ﷺ فِي شَرْحِ لَفْظٍ وَرَدَ فِي بَعْضِ النُّسَخِ.', 'Al-Ḥaṭṭāb uses knowing that the Prophet ﷺ existed to explain wording found in some copies.', 's047-tawatur'),
      contrast('خَبَرُ الْآحَادِ', 'Āḥād: short of mass transmission', 'لَا يَبْلُغُ حَدَّ التَّوَاتُرِ. وَفِي الْمَتْنِ يُعْمَلُ بِالْمَقْبُولِ مِنْهُ، مَعَ بَقَاءِ احْتِمَالِ الْخَطَإِ.', 'It does not meet the conditions of mass transmission. The accepted report is acted on, though error remains possible.',
        'الْعِبْرَةُ بِحَالِ النَّقْلِ كُلِّهِ، لَا بِمُجَرَّدِ أَنَّ الْخَبَرَ اشْتَهَرَ بَعْدَ ذَلِكَ.', 'The comparison concerns the transmission as a whole, not just whether the report later became well known.', null, false, 'reports')
    ]),
    group('chain', 'reports', 'الْمُرْسَلُ وَصِيغَةُ «عَنْ»', 'An unnamed link versus the word “from”', [
      contrast('الْمُرْسَلُ', 'Mursal', 'فِي صُورَةِ الْمِثَالِ لَا يُسَمَّى مَنْ نَقَلَ الْخَبَرَ بَيْنَ التَّابِعِيِّ وَالنَّبِيِّ ﷺ.', 'In this example the Successor does not name who passed on the Prophet’s words.',
        'يَقُولُ التَّابِعِيُّ إِنَّ النَّبِيَّ ﷺ قَالَ شَيْئًا، وَلَا يَذْكُرُ عَمَّنْ أَخَذَهُ.', 'A Successor attributes a statement to the Prophet ﷺ without saying who transmitted it to him.', 's114-mursal'),
      contrast('صِيغَةُ «عَنْ»', '“From” in a chain', 'تُسَمِّي مَنْ نُقِلَ عَنْهُ. وَلَا تَكْفِي وَحْدَهَا لِإِثْبَاتِ السَّمَاعِ الْمُبَاشِرِ أَوْ نَفْيِهِ.', 'It names the source. The word alone neither proves nor rules out direct hearing.',
        'فِي «حَدَّثَنَا فُلَانٌ عَنْ فُلَانٍ» ذُكِرَ النَّاقِلُ عَنْهُ. فَلَا تَجْعَلُ «عَنْ» وَحْدَهَا الْخَبَرَ مُرْسَلًا.', '“So-and-so related to us, from so-and-so” names the source. “From” alone does not make the report mursal.', 's116-an')
    ]),
    group('transmission', 'reports', 'طُرُقُ تَلَقِّي الْخَبَرِ', 'Who read it, or was permission given?', [
      contrast('قِرَاءَةُ الشَّيْخِ', 'The teacher reads', 'يَقْرَأُ الشَّيْخُ وَيَسْمَعُ الطَّالِبُ.', 'The teacher reads and the student listens.',
        'مِنْ صِيَغِ هَذِهِ الصُّورَةِ «حَدَّثَنِي» وَ«أَخْبَرَنِي».', 'Among the formulas are “he narrated to me” and “he informed me.”', 's116-teacher'),
      contrast('قِرَاءَةُ الطَّالِبِ', 'The student reads', 'يَقْرَأُ الطَّالِبُ عَلَى الشَّيْخِ، فَقَوْلُهُ «قِرَاءَةً عَلَيْهِ» يُوَضِّحُ مَنْ قَرَأَ.', 'The student reads to the teacher. “By my reading to him” identifies who read.',
        'يَنْقُلُ الْحَطَّابُ خِلَافًا فِي قَوْلِ «حَدَّثَنِي» وَحْدَهَا فِي هَذِهِ الصُّورَةِ.', 'Al-Ḥaṭṭāb reports disagreement over using “he narrated to me” without qualification in this situation.', 's116-student'),
      contrast('الْإِجَازَةُ', 'Permission to transmit', 'يَأْذَنُ الشَّيْخُ بِالرِّوَايَةِ، مِنْ غَيْرِ قِرَاءَةٍ فِي هَذِهِ الصُّورَةِ.', 'The teacher authorizes transmission. In this case there is no reading aloud.',
        'يُصَرِّحُ الرَّاوِي بِالْإِذْنِ فَيَقُولُ مَثَلًا «أَجَازَنِي».', 'The narrator can name the permission explicitly: “he authorized me.”', 's116-license')
    ]),
    group('qiyas-kinds', 'analogy evidence-priority', 'أَنْوَاعُ الْقِيَاسِ الثَّلَاثَةُ', 'Three ways to make an analogy', [
      contrast('قِيَاسُ الْعِلَّةِ', 'Analogy by effective cause', 'تَجْمَعُ بَيْنَ الْأَصْلِ وَالْفَرْعِ الْعِلَّةُ الَّتِي بُنِيَ عَلَيْهَا الْحُكْمُ.', 'The original and new case share the very feature behind the ruling.',
        'الْإِسْكَارُ مَوْجُودٌ فِي الْخَمْرِ وَالنَّبِيذِ الْمُسْكِرِ. وَالْحَدِيثُ الَّذِي أَضَافَهُ التَّطْبِيقُ يَتَنَاوَلُ الْمُسْكِرَاتِ مُبَاشَرَةً أَيْضًا.', 'Khamr and intoxicating nabīdh both intoxicate. The hadith added by the app also addresses intoxicants directly.', 's120-nabidh', true),
      contrast('قِيَاسُ الدَّلَالَةِ', 'Analogy by indication', 'يَدُلُّ الْوَصْفُ الْمُشْتَرَكُ عَلَى الْحُكْمِ مِنْ غَيْرِ أَنْ يُعَامَلَ هُنَا عَلَى أَنَّهُ عِلَّةٌ تُوجِبُهُ.', 'The shared feature points to the ruling without being treated here as a cause that necessitates it.',
        'يَنْظُرُ الْحَطَّابُ إِلَى قَابِلِيَّةِ مَالِ الصَّغِيرِ وَالْكَبِيرِ لِلنَّمَاءِ فِي مِثَالِ الزَّكَاةِ. وَيَذْكُرُ خِلَافَ أَبِي حَنِيفَةَ.', 'In the zakāh example, both a child’s and an adult’s wealth can grow. Al-Ḥaṭṭāb also notes Abū Ḥanīfah’s contrary position.', 's118-minor'),
      contrast('قِيَاسُ الشَّبَهِ', 'Analogy by resemblance', 'يَشْبَهُ الْفَرْعُ أَصْلَيْنِ، فَيُلْحَقُ بِمَا هُوَ أَشْبَهُ بِهِ فِي الْمَسْأَلَةِ.', 'The new case resembles two originals; the jurist follows the closer resemblance for this issue.',
        'فِي مِثَالِ التَّعْوِيضِ التَّارِيخِيِّ يَذْكُرُ الْحَطَّابُ وَجْهَيْنِ لِلشَّبَهِ وَيُبَيِّنُ أَيَّهُمَا اعْتُبِرَ فِي التَّقْدِيرِ.', 'In the historical compensation case, al-Ḥaṭṭāb compares two resemblances and says which one determined the compensation.', 's119-resemblance')
    ]),
    group('baseline', 'permission presumption', 'الْحُكْمُ الِابْتِدَائِيُّ وَاسْتِصْحَابُهُ', 'Finding the starting point versus keeping it', [
      contrast('مَا الْحُكْمُ فِي الْأَصْلِ؟', 'What is the starting rule?', 'قَبْلَ وُرُودِ دَلِيلٍ خَاصٍّ، يَبْحَثُ الْحَطَّابُ فِي الْإِذْنِ وَالْمَنْعِ.', 'Before a specific proof is found, al-Ḥaṭṭāb asks what is allowed or prohibited by default.',
        'يَقْرَأُ الْحَطَّابُ ذِكْرَ مَا خُلِقَ لِلنَّاسِ عَلَى أَنَّهُ دَلِيلٌ عَلَى إِبَاحَةِ مَا يَنْفَعُهُمْ فِي الْأَصْلِ؛ وَلَا يَعُمُّ بِذَلِكَ الضَّارَّ.', 'He takes the verse on what was created for people as evidence for default permission for beneficial things. He does not extend that to harm.', 's124-earth', true),
      contrast('هَلْ بَقِيَ مَا كَانَ؟', 'Does the established position continue?', 'فِي الِاسْتِصْحَابِ نُبْقِي مَا ثَبَتَ إِذَا لَمْ نَجِدْ بَعْدَ الْبَحْثِ مَا يُغَيِّرُهُ.', 'After looking for evidence of a change and finding none, you keep the established position.',
        'فِي مِثَالِ الْحَطَّابِ ثَبَتَ الزَّوَاجُ ثُمَّ شُكَّ فِي زَوَالِهِ، فَيُعَامَلُ عَلَى أَنَّهُ بَاقٍ مَا لَمْ يَثْبُتْ تَغَيُّرُهُ.', 'In al-Ḥaṭṭāb’s example a marriage is established, but there is doubt whether it ended. It is treated as continuing without evidence of a change.', 's051-continuity')
    ]),
    group('judgment', 'mufti ijtihad', 'الِاجْتِهَادُ وَالتَّقْلِيدُ', 'Working out a ruling or taking someone’s answer', [
      contrast('الِاجْتِهَادُ', 'Ijtihād', 'يَبْذُلُ الْمُؤَهَّلُ وُسْعَهُ فِي طَلَبِ الْحُكْمِ مِنَ الدَّلِيلِ.', 'A qualified jurist makes their best effort to work out a ruling from evidence.',
        'فِي حَدِيثِ الْحَاكِمِ يُفَرَّقُ بَيْنَ مَنْ أَصَابَ وَمَنْ أَخْطَأَ. بَذْلُ الْجُهْدِ لَا يَجْعَلُ النَّتَائِجَ كُلَّهَا صَوَابًا.', 'The judge’s report distinguishes getting it right from making a mistake. Making the effort does not make every result correct.', 's134-judge', true),
      contrast('التَّقْلِيدُ', 'Taqlīd', 'مِنْ مَعَانِيهِ هُنَا أَنْ تَقْبَلَ قَوْلَ غَيْرِكَ مِنْ غَيْرِ أَنْ تَعْرِفَ مَأْخَذَ الْحُكْمِ الْمُعَيَّنِ.', 'One definition here is taking someone’s statement without knowing where that particular ruling came from.',
        'يَسْأَلُ غَيْرُ الْمُتَخَصِّصِ مَنْ يُفْتِيهِ فِي حَالَتِهِ؛ لَا يَكْفِيهِ أَنْ يَرَى الْعَالِمَ يَفْعَلُ شَيْئًا فَيُقَلِّدَهُ.', 'A non-specialist asks for an answer to their own case. Seeing a scholar do something is not enough to know that it applies to them.', 's130-observe')
    ])
  ];
})();
