/* The app's own introductory Ṣarf al-Ṣaghīr catalogue, not a transcription.
 * Each paradigm below is explicitly supplied; no lexicon or generated roots.
 * Verbs: third-person masculine singular past/imperfect; second-person
 * masculine singular command/prohibition; indefinite nominative noun forms.
 * An active use with no suitable direct object has only the six active forms.
 */
(() => {
  'use strict';
  const bi=(ar,en)=>({ar,en});
  const keys=['past','present','masdar','actor','command','prohibition','passivePast','passivePresent','object'];
  const types={
    sound:bi('صَحِيحٌ سَالِمٌ','Sound'),
    hamza:bi('مَهْمُوزٌ','Hamzated'),
    doubled:bi('مُضَعَّفٌ','Doubled root'),
    initial:bi('مِثَالٌ وَاوِيٌّ','Initial weak wāw'),
    hollow:bi('أَجْوَفُ','Hollow root'),
    defective:bi('نَاقِصٌ','Final weak'),
    lafifSplit:bi('لَفِيفٌ مَفْرُوقٌ','Two separated weak radicals'),
    lafifJoined:bi('لَفِيفٌ مَقْرُونٌ','Two adjacent weak radicals'),
    quadr:bi('رُبَاعِيٌّ','Four root letters')
  };
  const groups=[
    {id:'triliteral',title:bi('الثُّلَاثِيُّ الْمُجَرَّدُ','Unaugmented triliteral · Form I')},
    {id:'augmented',title:bi('الثُّلَاثِيُّ الْمَزِيدُ','Augmented triliteral · Forms II–X')},
    {id:'quadriliteral',title:bi('الرُّبَاعِيُّ','Quadriliteral')}
  ];
  const babs=[];
  function shapes(words){return Object.fromEntries(words.map((w,i)=>[keys[i],w]).filter(entry=>entry[1]));}
  function simple(id,ar,en,vowels,patterns,commandNote,{quality=false}={}){
    const [past,present,command]=patterns;
    const labels={
      a:bi('فَتْحَةٌ','fatḥah (a)'),
      i:bi('كَسْرَةٌ','kasrah (i)'),
      u:bi('ضَمَّةٌ','ḍammah (u)')
    };
    const p=labels[vowels[0]],q=labels[vowels[1]];
    babs.push({
      id,group:'triliteral',title:bi(ar,en),vowels,change:'vowels',quality,
      stems:shapes(quality?[past,present,null,null,command]:[past,present,null,'فَاعِلٌ',command,null,'فُعِلَ','يُفْعَلُ','مَفْعُولٌ']),
      notice:bi(
        `فِي الْوَزْنِ السَّالِمِ: عَيْنُ الْمَاضِي حَرَكَتُهَا ${p.ar}، وَعَيْنُ الْمُضَارِعِ حَرَكَتُهَا ${q.ar}. نَعْرِفُ الْبَابَ مِنَ الصِّيغَتَيْنِ مَعًا.`,
        `On the sound pattern the middle radical has ${p.en} in the past and ${q.en} in the imperfect. Learn the two stems together.`),
      commandNote
    });
  }
  const waslU=bi('فِي الْفِعْلِ السَّالِمِ مِنْ هَذَا الْبَابِ، نَبْدَأُ الْأَمْرَ بِهَمْزَةِ وَصْلٍ مَضْمُومَةٍ.','In the sound pattern of this bāb, the imperative begins with a hamzat waṣl pronounced u.');
  const waslI=bi('فِي الْفِعْلِ السَّالِمِ مِنْ هَذَا الْبَابِ، نَبْدَأُ الْأَمْرَ بِهَمْزَةِ وَصْلٍ مَكْسُورَةٍ.','In the sound pattern of this bāb, the imperative begins with a hamzat waṣl pronounced i.');
  simple('nasara','بَابُ نَصَرَ يَنْصُرُ','I · a–u',['a','u'],['فَعَلَ','يَفْعُلُ','اُفْعُلْ'],waslU);
  simple('daraba','بَابُ ضَرَبَ يَضْرِبُ','I · a–i',['a','i'],['فَعَلَ','يَفْعِلُ','اِفْعِلْ'],waslI);
  simple('fataha','بَابُ فَتَحَ يَفْتَحُ','I · a–a',['a','a'],['فَعَلَ','يَفْعَلُ','اِفْعَلْ'],waslI);
  simple('samia','بَابُ سَمِعَ يَسْمَعُ','I · i–a',['i','a'],['فَعِلَ','يَفْعَلُ','اِفْعَلْ'],waslI);
  simple('karuma','بَابُ كَرُمَ يَكْرُمُ','I · u–u',['u','u'],['فَعُلَ','يَفْعُلُ','اُفْعُلْ'],waslU,{quality:true});
  simple('hasiba','بَابُ حَسِبَ يَحْسِبُ','I · i–i',['i','i'],['فَعِلَ','يَفْعِلُ','اِفْعِلْ'],waslI);

  const withWasl=bi('فِي هَذَا الْوَزْنِ يَبْدَأُ الْأَمْرُ بِهَمْزَةِ وَصْلٍ.','On this pattern the imperative begins with hamzat waṣl.');
  const noWasl=bi('تَبْدَأُ صِيغَةُ الْأَمْرِ فِي هَذَا الْوَزْنِ بِحَرْفٍ مُتَحَرِّكٍ؛ فَلَا نَزِيدُ هَمْزَةَ وَصْلٍ.','On this pattern the imperative already begins with a vowelled letter, so no helping initial alif is needed.');
  function derived(id,group,ar,en,words,change,notice,commandNote){
    babs.push({id,group,title:bi(ar,en),stems:shapes(words),change,notice,commandNote});
  }
  derived('ii','augmented','بَابُ التَّفْعِيلِ · فَعَّلَ','II · faʿʿala',
    ['فَعَّلَ','يُفَعِّلُ','تَفْعِيلٌ','مُفَعِّلٌ','فَعِّلْ','لَا تُفَعِّلْ','فُعِّلَ','يُفَعَّلُ','مُفَعَّلٌ'],'middle',
    bi('نُضَاعِفُ عَيْنَ الْفِعْلِ، أَيْ ثَانِيَ حُرُوفِ الْجَذْرِ. فَالشَّدَّةُ فِي مِثَالِ هَذَا الْبَابِ تُمَثِّلُ الزِّيَادَةَ.','Form II doubles the middle root letter. The shaddah is part of the added pattern.'),noWasl);
  derived('iii','augmented','بَابُ الْمُفَاعَلَةِ · فَاعَلَ','III · fāʿala',
    ['فَاعَلَ','يُفَاعِلُ','مُفَاعَلَةٌ','مُفَاعِلٌ','فَاعِلْ','لَا تُفَاعِلْ','فُوعِلَ','يُفَاعَلُ','مُفَاعَلٌ'],'alif',
    bi('نَزِيدُ أَلِفًا بَعْدَ أَوَّلِ حُرُوفِ الْجَذْرِ. وَفِي الْمُضَارِعِ السَّالِمِ تَكُونُ حَرَكَةُ عَيْنِهِ كَسْرَةً.','An alif follows the first root letter; the sound active imperfect has a kasrah on the middle radical.'),noWasl);
  derived('iv','augmented','بَابُ الْإِفْعَالِ · أَفْعَلَ','IV · afʿala',
    ['أَفْعَلَ','يُفْعِلُ','إِفْعَالٌ','مُفْعِلٌ','أَفْعِلْ','لَا تُفْعِلْ','أُفْعِلَ','يُفْعَلُ','مُفْعَلٌ'],'hamza',
    bi('نَزِيدُ هَمْزَةَ قَطْعٍ فِي الْمَاضِي، وَتَكُونُ الْهَمْزَةُ مِنْ بِنْيَةِ الْأَمْرِ أَيْضًا.','Form IV adds hamzat qaṭʿ in the past; its imperative also keeps this pronounced hamza.'),
    bi('هَمْزَةُ «أَفْعِلْ» هَمْزَةُ قَطْعٍ، وَلَيْسَتْ هَمْزَةَ وَصْلٍ.','The initial hamza in أَفْعِلْ is hamzat qaṭʿ, not hamzat waṣl.'));
  derived('v','augmented','بَابُ التَّفَعُّلِ · تَفَعَّلَ','V · tafaʿʿala',
    ['تَفَعَّلَ','يَتَفَعَّلُ','تَفَعُّلٌ','مُتَفَعِّلٌ','تَفَعَّلْ','لَا تَتَفَعَّلْ','تُفُعِّلَ','يُتَفَعَّلُ','مُتَفَعَّلٌ'],'taMiddle',
    bi('نَزِيدُ تَاءً فِي الْأَوَّلِ مَعَ تَضْعِيفِ عَيْنِ الْفِعْلِ.','Form V begins with tāʾ and doubles the middle radical.'),noWasl);
  derived('vi','augmented','بَابُ التَّفَاعُلِ · تَفَاعَلَ','VI · tafāʿala',
    ['تَفَاعَلَ','يَتَفَاعَلُ','تَفَاعُلٌ','مُتَفَاعِلٌ','تَفَاعَلْ','لَا تَتَفَاعَلْ','تُفُوعِلَ','يُتَفَاعَلُ','مُتَفَاعَلٌ'],'taAlif',
    bi('نَزِيدُ تَاءً فِي الْأَوَّلِ وَأَلِفًا بَعْدَ أَوَّلِ حُرُوفِ الْجَذْرِ.','Form VI adds an initial tāʾ and an alif after the first radical.'),noWasl);
  derived('vii','augmented','بَابُ الِانْفِعَالِ · اِنْفَعَلَ','VII · infaʿala',
    ['اِنْفَعَلَ','يَنْفَعِلُ','اِنْفِعَالٌ','مُنْفَعِلٌ','اِنْفَعِلْ','لَا تَنْفَعِلْ'],'nun',
    bi('نَزِيدُ نُونًا قَبْلَ الْجَذْرِ وَهَمْزَةَ وَصْلٍ لِلنُّطْقِ بِالسَّاكِنِ. وَقَدْ يَدُلُّ الْفِعْلُ عَلَى نَتِيجَةِ فِعْلٍ آخَرَ.','Form VII adds nūn before the root, with hamzat waṣl to begin pronunciation. It often describes the result of an action.'),withWasl);
  derived('viii','augmented','بَابُ الِافْتِعَالِ · اِفْتَعَلَ','VIII · iftaʿala',
    ['اِفْتَعَلَ','يَفْتَعِلُ','اِفْتِعَالٌ','مُفْتَعِلٌ','اِفْتَعِلْ','لَا تَفْتَعِلْ','اُفْتُعِلَ','يُفْتَعَلُ','مُفْتَعَلٌ'],'infixTa',
    bi('نَزِيدُ تَاءً بَعْدَ أَوَّلِ حُرُوفِ الْجَذْرِ، وَهَمْزَةَ وَصْلٍ فِي أَوَّلِ الْمَاضِي السَّالِمِ.','Form VIII adds tāʾ after the first root letter and begins the sound past with hamzat waṣl.'),withWasl);
  derived('ix','augmented','بَابُ الِافْعِلَالِ · اِفْعَلَّ','IX · ifʿalla',
    ['اِفْعَلَّ','يَفْعَلُّ','اِفْعِلَالٌ','مُفْعَلٌّ','اِفْعَلَّ','لَا تَفْعَلَّ'],'last',
    bi('نُضَاعِفُ آخِرَ حُرُوفِ الْجَذْرِ مَعَ هَمْزَةِ وَصْلٍ فِي الْمَاضِي. وَيَدُلُّ هَذَا الْبَابُ كَثِيرًا عَلَى لَوْنٍ أَوْ صِفَةٍ.','Form IX doubles the final radical and begins the past with hamzat waṣl. It commonly expresses a colour or quality.'),withWasl);
  derived('x','augmented','بَابُ الِاسْتِفْعَالِ · اِسْتَفْعَلَ','X · istafʿala',
    ['اِسْتَفْعَلَ','يَسْتَفْعِلُ','اِسْتِفْعَالٌ','مُسْتَفْعِلٌ','اِسْتَفْعِلْ','لَا تَسْتَفْعِلْ','اُسْتُفْعِلَ','يُسْتَفْعَلُ','مُسْتَفْعَلٌ'],'sta',
    bi('نَزِيدُ هَمْزَةَ الْوَصْلِ وَالسِّينَ وَالتَّاءَ قَبْلَ الْجَذْرِ فِي الْمَاضِي.','Form X adds the initial pattern اِسْتَـ before the three radicals of the past.'),withWasl);
  derived('q1','quadriliteral','الرُّبَاعِيُّ الْمُجَرَّدُ · فَعْلَلَ','Four letters · faʿlala',
    ['فَعْلَلَ','يُفَعْلِلُ','فَعْلَلَةٌ','مُفَعْلِلٌ','فَعْلِلْ','لَا تُفَعْلِلْ','فُعْلِلَ','يُفَعْلَلُ','مُفَعْلَلٌ'],'four',
    bi('فِي الْجَذْرِ أَرْبَعَةُ حُرُوفٍ أَصْلِيَّةٍ؛ فَوَزْنُ الْمَاضِي فَعْلَلَ مِنْ غَيْرِ زِيَادَةٍ.','All four letters belong to the root. The unaugmented past follows فَعْلَلَ, not a triliteral pattern.'),noWasl);
  derived('q2','quadriliteral','الرُّبَاعِيُّ الْمَزِيدُ · تَفَعْلَلَ','Four letters + tāʾ',
    ['تَفَعْلَلَ','يَتَفَعْلَلُ','تَفَعْلُلٌ','مُتَفَعْلِلٌ','تَفَعْلَلْ','لَا تَتَفَعْلَلْ'],'taFour',
    bi('نَزِيدُ تَاءً فِي أَوَّلِ الْفِعْلِ ذِي الْحُرُوفِ الْأَرْبَعَةِ.','An initial tāʾ is added before the four original letters.'),noWasl);

  const verbs=[];
  // Parallel word/meaning lists use the exact order declared in "keys".
  // A selected meaning may take a direct object even when another use does not.
  function add(id,bab,root,type,transitive,senseAr,senseEn,words,meanings,notes={}){
    if(words.length!==meanings.length||words.length!==(transitive?9:6)) throw Error('Incomplete Ṣarf paradigm '+id);
    const forms=Object.fromEntries(words.map((ar,i)=>[keys[i],bi(ar,meanings[i])]));
    verbs.push({id,bab,root,type,transitive,sense:bi(senseAr,senseEn),forms,notes});
  }
  const stativeCommand=bi('تُسْتَعْمَلُ صِيغَتَا الْأَمْرِ وَالنَّهْيِ هُنَا لِلتَّدْرِيبِ الصَّرْفِيِّ؛ فَأَفْعَالُ الصِّفَاتِ لَا يَكْثُرُ فِيهَا الطَّلَبُ الْمُبَاشِرُ.','The command and prohibition here are morphology drills. Direct orders are less usual with these descriptions of a state or quality.');
  const resultCommand=bi('صِيغَتَا الطَّلَبِ مَعْرُوضَتَانِ لِلتَّدْرِيبِ عَلَى الْوَزْنِ، لَا لِلدَّلَالَةِ عَلَى أَنَّهُمَا كَثِيرَتَا الِاسْتِعْمَالِ.','The two instruction forms are shown for pattern practice; they are not necessarily common everyday commands.');
  const kasrAlternate=bi('نَتَّبِعُ هُنَا «يَحْسِبُ» بِالْكَسْرِ. وَيَرِدُ أَيْضًا «يَحْسَبُ» بِالْفَتْحِ، وَتَتْبَعُهُ صِيغَتَا الْأَمْرِ وَالنَّهْيِ.','We use the kasrah imperfect يَحْسِبُ here. The fatḥah variant يَحْسَبُ is also attested, with its corresponding command and prohibition.');

  // I · فَعَلَ يَفْعُلُ
  add('nasara','nasara','نصر','sound',true,'أَعَانَ غَيْرَهُ.','help / support',
    ['نَصَرَ','يَنْصُرُ','نَصْرٌ','نَاصِرٌ','اُنْصُرْ','لَا تَنْصُرْ','نُصِرَ','يُنْصَرُ','مَنْصُورٌ'],
    ['he supported','he supports','support; helping','supporter','support!','do not support','he was supported','he is supported','one supported']);
  add('kataba','nasara','كتب','sound',true,'خَطَّ الْكَلِمَاتِ.','write',
    ['كَتَبَ','يَكْتُبُ','كِتَابَةٌ','كَاتِبٌ','اُكْتُبْ','لَا تَكْتُبْ','كُتِبَ','يُكْتَبُ','مَكْتُوبٌ'],
    ['he wrote','he writes','writing','writer','write!','do not write','it was written','it is written','written thing']);
  add('dakhala','nasara','دخل','sound',false,'ذَهَبَ إِلَى دَاخِلِ الْمَكَانِ.','enter / go inside',
    ['دَخَلَ','يَدْخُلُ','دُخُولٌ','دَاخِلٌ','اُدْخُلْ','لَا تَدْخُلْ'],
    ['he entered','he enters','entering','one entering','enter!','do not enter'],
    {typeNote:bi('نَتَنَاوَلُ هُنَا مَعْنَى الذَّهَابِ إِلَى الدَّاخِلِ مِنْ غَيْرِ مَفْعُولٍ بِهِ؛ وَلِلْفِعْلِ تَرَاكِيبُ أُخْرَى.','Here we teach the go-inside use without a direct object, not every possible construction of this verb.')});
  add('qala','nasara','قول','hollow',true,'نَطَقَ بِكَلَامٍ.','say',
    ['قَالَ','يَقُولُ','قَوْلٌ','قَائِلٌ','قُلْ','لَا تَقُلْ','قِيلَ','يُقَالُ','مَقُولٌ'],
    ['he said','he says','saying','speaker','say!','do not say','it was said','it is said','what is said'],
    {weak:bi('وَاوُ الْجَذْرِ تَظْهَرُ أَلِفًا فِي «قَالَ» وَوَاوًا فِي «يَقُولُ». وَفِي «قُلْ» وَ«لَا تَقُلْ» يَذْهَبُ الْمَدُّ.','The middle wāw appears as ā in قَالَ and ū in يَقُولُ; the command and jussive lose that long vowel.'),
     actor:bi('فِي «قَائِلٌ» صَارَ حَرْفُ الْعِلَّةِ هَمْزَةً، وَفِي «مَقُولٌ» بَقِيَ الْمَدُّ بِالْوَاوِ.','The middle weak radical becomes hamza in قَائِلٌ. The object noun مَقُولٌ has a long ū.'),
     voice:bi('هَذَا أَجْوَفُ: الْمَاضِي الْمَبْنِيُّ لِلْمَجْهُولِ «قِيلَ»، وَالْمُضَارِعُ «يُقَالُ».','For this hollow verb the passive past has ī and the passive imperfect has ā.')});
  add('daa','nasara','دعو','defective',true,'طَلَبَ حُضُورَ شَخْصٍ.','invite / call someone',
    ['دَعَا','يَدْعُو','دَعْوَةٌ','دَاعٍ','اُدْعُ','لَا تَدْعُ','دُعِيَ','يُدْعَى','مَدْعُوٌّ'],
    ['he invited','he invites','invitation','inviter','invite!','do not invite','he was invited','he is invited','one invited'],
    {weak:bi('لَامُ الْفِعْلِ وَاوٌ. تَظْهَرُ فِي «يَدْعُو»، وَتُحْذَفُ فِي «اُدْعُ» وَ«لَا تَدْعُ»، وَتَبْقَى الضَّمَّةُ قَبْلَهَا.','The final radical is wāw. It appears in يَدْعُو; the command and jussive drop the long vowel but retain the preceding ḍammah.'),
     actor:bi('«دَاعٍ» اسْمٌ مَنْقُوصٌ نَكِرَةٌ، حُذِفَتْ يَاؤُهُ فِي الرَّفْعِ. وَفِي «مَدْعُوٌّ» وَاوٌ مُشَدَّدَةٌ.','In indefinite nominative دَاعٍ the final yāʾ drops. The object noun مَدْعُوٌّ ends in a doubled wāw.'),
     voice:bi('هَذَا نَاقِصٌ: «دُعِيَ» فِي الْمَاضِي، وَ«يُدْعَى» فِي الْمُضَارِعِ الْمَبْنِيِّ لِلْمَجْهُولِ.','The final weak radical changes to yāʾ in دُعِيَ and the passive imperfect ends in ā.')});
  add('madda','nasara','مدد','doubled',true,'بَسَطَ الشَّيْءَ أَوْ أَطَالَهُ.','stretch / extend something',
    ['مَدَّ','يَمُدُّ','مَدٌّ','مَادٌّ','مُدَّ','لَا تَمُدَّ','مُدَّ','يُمَدُّ','مَمْدُودٌ'],
    ['he stretched','he stretches','stretching','one stretching','stretch!','do not stretch','it was stretched','it is stretched','stretched thing'],
    {weak:bi('الْآخِرَانِ فِي الْجَذْرِ دَالَانِ. فِي «مَدَّ» تُمَثِّلُ الشَّدَّةُ الْحَرْفَيْنِ الْأَصْلِيَّيْنِ، وَلَيْسَ هَذَا مِنْ بَابِ التَّفْعِيلِ.','The last two radicals are both dāl. The shaddah joins those original letters; it is not the Form II addition.'),
     command:bi('أَثْبَتْنَا صِيغَةَ الْإِدْغَامِ: «مُدَّ، لَا تَمُدَّ». وَيَجُوزُ فَكُّ الْإِدْغَامِ: «اُمْدُدْ، لَا تَمْدُدْ».','We display the contracted command and prohibition. The uncontracted forms اُمْدُدْ and لَا تَمْدُدْ are also possible.'),
     same:bi('«مُدَّ» تَأْتِي أَمْرًا أَوْ مَاضِيًا مَبْنِيًّا لِلْمَجْهُولِ؛ يُبَيِّنُ السِّيَاقُ الْمَعْنَى.','مُدَّ has the same shape as a command and as the passive past. Context tells the meanings apart.')});

  // I · فَعَلَ يَفْعِلُ
  add('daraba','daraba','ضرب','sound',true,'أَصَابَ الشَّيْءَ بِضَرْبَةٍ.','strike / tap',
    ['ضَرَبَ','يَضْرِبُ','ضَرْبٌ','ضَارِبٌ','اِضْرِبْ','لَا تَضْرِبْ','ضُرِبَ','يُضْرَبُ','مَضْرُوبٌ'],
    ['he struck','he strikes','striking','one striking','strike!','do not strike','it was struck','it is struck','thing struck']);
  add('jalasa','daraba','جلس','sound',false,'قَعَدَ.','sit down',
    ['جَلَسَ','يَجْلِسُ','جُلُوسٌ','جَالِسٌ','اِجْلِسْ','لَا تَجْلِسْ'],
    ['he sat','he sits','sitting','one seated','sit!','do not sit']);
  add('waada','daraba','وعد','initial',true,'اِلْتَزَمَ لِغَيْرِهِ بِشَيْءٍ.','promise someone',
    ['وَعَدَ','يَعِدُ','وَعْدٌ','وَاعِدٌ','عِدْ','لَا تَعِدْ','وُعِدَ','يُوعَدُ','مَوْعُودٌ'],
    ['he promised','he promises','promise','one promising','promise!','do not promise','he was promised','he is promised','one given a promise'],
    {weak:bi('فَاءُ الْفِعْلِ وَاوٌ. تُحْذَفُ فِي «يَعِدُ» وَ«عِدْ» وَ«لَا تَعِدْ»، وَتَبْقَى فِي «وَعَدَ».','The first radical wāw is present in the past but drops in the active imperfect, command and prohibition.'),
     voice:bi('تَبْقَى الْوَاوُ فِي «وُعِدَ» وَ«يُوعَدُ» وَ«مَوْعُودٌ».','The wāw is retained in the passive forms and the object noun.')});
  add('baa','daraba','بيع','hollow',true,'أَعْطَى السِّلْعَةَ مُقَابِلَ ثَمَنٍ.','sell',
    ['بَاعَ','يَبِيعُ','بَيْعٌ','بَائِعٌ','بِعْ','لَا تَبِعْ','بِيعَ','يُبَاعُ','مَبِيعٌ'],
    ['he sold','he sells','selling; sale','seller','sell!','do not sell','it was sold','it is sold','thing sold'],
    {weak:bi('عَيْنُ الْفِعْلِ يَاءٌ. تَظْهَرُ أَلِفًا فِي «بَاعَ» وَيَاءً فِي «يَبِيعُ». وَفِي «بِعْ» وَ«لَا تَبِعْ» يَذْهَبُ الْمَدُّ.','The middle yāʾ appears as ā in the past and ī in the imperfect; the command and jussive shorten away that long vowel.'),
     actor:bi('«بَائِعٌ» فِيهِ هَمْزَةٌ مَكَانَ حَرْفِ الْعِلَّةِ، وَاسْمُ الْمَفْعُولِ الْمُسْتَعْمَلُ «مَبِيعٌ».','بَائِعٌ has a hamza in place of the weak radical. The object noun used here is مَبِيعٌ.'),
     voice:bi('فِي الْمَاضِي الْمَبْنِيِّ لِلْمَجْهُولِ «بِيعَ»، وَفِي الْمُضَارِعِ «يُبَاعُ».','The passive past has ī, while the passive imperfect has ā.')});
  add('rama','daraba','رمي','defective',true,'أَلْقَى الشَّيْءَ.','throw something',
    ['رَمَى','يَرْمِي','رَمْيٌ','رَامٍ','اِرْمِ','لَا تَرْمِ','رُمِيَ','يُرْمَى','مَرْمِيٌّ'],
    ['he threw','he throws','throwing','one throwing','throw!','do not throw','it was thrown','it is thrown','thing thrown'],
    {weak:bi('لَامُ الْفِعْلِ يَاءٌ. تَظْهَرُ فِي «يَرْمِي»، وَتُحْذَفُ فِي «اِرْمِ» وَ«لَا تَرْمِ»، وَتَبْقَى الْكَسْرَةُ.','The final yāʾ of يَرْمِي is dropped in the command and the jussive, leaving a kasrah.'),
     actor:bi('«رَامٍ» اسْمٌ مَنْقُوصٌ نَكِرَةٌ فِي الرَّفْعِ، وَ«مَرْمِيٌّ» فِيهِ يَاءٌ مُشَدَّدَةٌ.','Indefinite nominative رَامٍ loses its last yāʾ; the object noun has a doubled yāʾ.'),
     voice:bi('فِي الْمَجْهُولِ نَقُولُ «رُمِيَ»، وَ«يُرْمَى» بِالْأَلِفِ الْمَقْصُورَةِ.','The passive past is رُمِيَ and the passive imperfect ends in ā.')});
  add('waqa','daraba','وقي','lafifSplit',true,'حَفِظَ شَخْصًا مِنَ الضَّرَرِ.','protect someone',
    ['وَقَى','يَقِي','وِقَايَةٌ','وَاقٍ','قِ','لَا تَقِ','وُقِيَ','يُوقَى','مَوْقِيٌّ'],
    ['he protected','he protects','protection','protector','protect!','do not protect','he was protected','he is protected','one protected'],
    {weak:bi('فِي الْجَذْرِ وَاوٌ فِي الْأَوَّلِ وَيَاءٌ فِي الْآخِرِ. تَسْقُطُ الْوَاوُ فِي «يَقِي»، ثُمَّ تَسْقُطُ الْيَاءُ فِي «قِ» وَ«لَا تَقِ»، فَيَبْقَى حَرْفٌ أَصْلِيٌّ وَاحِدٌ فِي الْأَمْرِ.',
      'The first radical is wāw and the last is yāʾ. The wāw drops in يَقِي; the final yāʾ also drops in قِ and لَا تَقِ. The command retains just one radical.'),
     actor:bi('«وَاقٍ» اسْمٌ مَنْقُوصٌ نَكِرَةٌ فِي الرَّفْعِ، وَ«مَوْقِيٌّ» فِيهِ يَاءٌ مُشَدَّدَةٌ.','In the indefinite nominative, وَاقٍ loses the final yāʾ; مَوْقِيٌّ has a doubled yāʾ.'),
     voice:bi('تَبْقَى وَاوُ الْجَذْرِ فِي «وُقِيَ، يُوقَى».','In the passive forms وُقِيَ and يُوقَى the initial root wāw remains.')});
  add('tawa','daraba','طوي','lafifJoined',true,'ثَنَى الشَّيْءَ وَجَمَعَ بَعْضَهُ إِلَى بَعْضٍ.','fold something',
    ['طَوَى','يَطْوِي','طَيٌّ','طَاوٍ','اِطْوِ','لَا تَطْوِ','طُوِيَ','يُطْوَى','مَطْوِيٌّ'],
    ['he folded','he folds','folding','one folding','fold!','do not fold','it was folded','it is folded','folded thing'],
    {weak:bi('الْوَاوُ وَالْيَاءُ مُتَجَاوِرَتَانِ فِي الْجَذْرِ. تَبْقَى الْوَاوُ فِي «يَطْوِي»، وَتُحْذَفُ الْيَاءُ فِي «اِطْوِ» وَ«لَا تَطْوِ». وَفِي الْمَصْدَرِ «طَيٌّ» أُدْغِمَ الْحَرْفَانِ فِي يَاءٍ.',
      'The two weak radicals are adjacent. Wāw remains in يَطْوِي; the final yāʾ drops in اِطْوِ and لَا تَطْوِ. In the maṣdar طَيٌّ the weak letters merge as a doubled yāʾ.'),
     noun:bi('فِي «طَيٌّ» اجْتَمَعَتِ الْوَاوُ وَالْيَاءُ، فَقُلِبَتِ الْوَاوُ يَاءً وَأُدْغِمَتَا.','In طَيٌّ the two weak letters become the doubled yāʾ.'),
     actor:bi('«طَاوٍ» اسْمٌ مَنْقُوصٌ نَكِرَةٌ فِي الرَّفْعِ، وَ«مَطْوِيٌّ» فِيهِ يَاءٌ مُشَدَّدَةٌ.','Indefinite nominative طَاوٍ loses its last yāʾ; مَطْوِيٌّ has a doubled yāʾ.'),
     voice:bi('فِي الْمَجْهُولِ «طُوِيَ، يُطْوَى»، وَتَبْقَى الْوَاوُ ظَاهِرَةً.','The passive forms طُوِيَ and يُطْوَى retain the middle wāw.')});

  // I · فَعَلَ يَفْعَلُ
  add('fataha','fataha','فتح','sound',true,'أَزَالَ مَا يُغْلِقُ الشَّيْءَ.','open something',
    ['فَتَحَ','يَفْتَحُ','فَتْحٌ','فَاتِحٌ','اِفْتَحْ','لَا تَفْتَحْ','فُتِحَ','يُفْتَحُ','مَفْتُوحٌ'],
    ['he opened','he opens','opening','one opening','open!','do not open','it was opened','it is opened','opened thing']);
  add('dhahaba','fataha','ذهب','sound',false,'مَضَى مِنْ مَكَانِهِ.','go / leave',
    ['ذَهَبَ','يَذْهَبُ','ذَهَابٌ','ذَاهِبٌ','اِذْهَبْ','لَا تَذْهَبْ'],
    ['he went','he goes','going','one going','go!','do not go']);
  add('saala','fataha','سأل','hamza',true,'طَلَبَ جَوَابًا مِنْ شَخْصٍ.','ask someone',
    ['سَأَلَ','يَسْأَلُ','سُؤَالٌ','سَائِلٌ','اِسْأَلْ','لَا تَسْأَلْ','سُئِلَ','يُسْأَلُ','مَسْؤُولٌ'],
    ['he asked','he asks','asking; question','questioner','ask!','do not ask','he was asked','he is asked','one questioned'],
    {weak:bi('الْهَمْزَةُ حَرْفٌ أَصْلِيٌّ. وَفِي «سُئِلَ» تُكْتَبُ عَلَى نَبْرَةٍ لِكَسْرَتِهَا؛ لَمْ يَتَغَيَّرِ الْجَذْرُ.','Hamza is an original radical. In سُئِلَ its kasrah gives it a yāʾ-like seat; it is still the same radical.'),
     command:bi('«اِسْأَلْ» هِيَ الصِّيغَةُ الْمَعْرُوضَةُ؛ وَتَرِدُ «سَلْ» أَيْضًا.','We display اِسْأَلْ. The shortened command سَلْ is also used.')});
  add('qaraa','fataha','قرأ','hamza',true,'قَرَأَ كَلَامًا مَكْتُوبًا.','read',
    ['قَرَأَ','يَقْرَأُ','قِرَاءَةٌ','قَارِئٌ','اِقْرَأْ','لَا تَقْرَأْ','قُرِئَ','يُقْرَأُ','مَقْرُوءٌ'],
    ['he read','he reads','reading','reader','read!','do not read','it was read','it is read','what is read'],
    {weak:bi('الْهَمْزَةُ حَرْفٌ أَصْلِيٌّ. فِي «قُرِئَ» كُتِبَتْ عَلَى نَبْرَةٍ بِسَبَبِ الْكَسْرَةِ قَبْلَهَا.','The final hamza belongs to the root. In قُرِئَ its seat changes because of the preceding kasrah.')});

  // I · فَعِلَ يَفْعَلُ
  add('samia','samia','سمع','sound',true,'أَدْرَكَ الصَّوْتَ.','hear / listen to',
    ['سَمِعَ','يَسْمَعُ','سَمَاعٌ','سَامِعٌ','اِسْمَعْ','لَا تَسْمَعْ','سُمِعَ','يُسْمَعُ','مَسْمُوعٌ'],
    ['he heard','he hears','hearing; listening','listener','listen!','do not listen','it was heard','it is heard','what is heard']);
  add('laiba','samia','لعب','sound',false,'فَعَلَ شَيْئًا لِلتَّسَلِّي.','play',
    ['لَعِبَ','يَلْعَبُ','لَعِبٌ','لَاعِبٌ','اِلْعَبْ','لَا تَلْعَبْ'],
    ['he played','he plays','playing','player','play!','do not play']);
  add('rakiba','samia','ركب','sound',true,'عَلَا الدَّابَّةَ لِيَسِيرَ.','ride / mount',
    ['رَكِبَ','يَرْكَبُ','رُكُوبٌ','رَاكِبٌ','اِرْكَبْ','لَا تَرْكَبْ','رُكِبَ','يُرْكَبُ','مَرْكُوبٌ'],
    ['he rode','he rides','riding','rider','ride!','do not ride','it was ridden','it is ridden','thing ridden']);

  // I · فَعُلَ يَفْعُلُ — ṣifah mushabbahah rather than a forced فَاعِلٌ.
  add('karuma','karuma','كرم','sound',false,'اِتَّصَفَ بِالْكَرَمِ.','be generous / noble',
    ['كَرُمَ','يَكْرُمُ','كَرَمٌ','كَرِيمٌ','اُكْرُمْ','لَا تَكْرُمْ'],
    ['he was generous','he is generous','generosity','generous person','be generous!','do not be generous'],
    {command:stativeCommand});
  add('hasuna','karuma','حسن','sound',false,'صَارَ حَسَنًا.','be good / beautiful',
    ['حَسُنَ','يَحْسُنُ','حُسْنٌ','حَسَنٌ','اُحْسُنْ','لَا تَحْسُنْ'],
    ['it was good','it is good','goodness; beauty','good; beautiful','be good!','do not be good'],
    {command:stativeCommand});
  add('jamula','karuma','جمل','sound',false,'اِتَّصَفَ بِالْجَمَالِ.','be beautiful',
    ['جَمُلَ','يَجْمُلُ','جَمَالٌ','جَمِيلٌ','اُجْمُلْ','لَا تَجْمُلْ'],
    ['it was beautiful','it is beautiful','beauty','beautiful','be beautiful!','do not be beautiful'],
    {command:stativeCommand});

  // I · فَعِلَ يَفْعِلُ
  add('hasiba','hasiba','حسب','sound',true,'ظَنَّ الشَّيْءَ عَلَى صِفَةٍ.','suppose / think',
    ['حَسِبَ','يَحْسِبُ','حِسْبَانٌ','حَاسِبٌ','اِحْسِبْ','لَا تَحْسِبْ','حُسِبَ','يُحْسَبُ','مَحْسُوبٌ'],
    ['he supposed','he supposes','supposing','one supposing','suppose!','do not suppose','it was considered','it is considered','what is considered'],
    {variant:kasrAlternate});
  add('waritha','hasiba','ورث','initial',true,'آلَ إِلَيْهِ مِيرَاثٌ.','inherit something',
    ['وَرِثَ','يَرِثُ','إِرْثٌ','وَارِثٌ','رِثْ','لَا تَرِثْ','وُرِثَ','يُورَثُ','مَوْرُوثٌ'],
    ['he inherited','he inherits','inheritance','heir','inherit!','do not inherit','it was inherited','it is inherited','inherited thing'],
    {weak:bi('تُحْذَفُ وَاوُ الْجَذْرِ فِي «يَرِثُ» وَ«رِثْ» وَ«لَا تَرِثْ»، وَتَبْقَى فِي «وُرِثَ» وَ«يُورَثُ».','Initial wāw drops in the active imperfect, command and jussive, but is kept in the passive.'),
     command:resultCommand});
  add('wathiqa','hasiba','وثق','initial',false,'اِطْمَأَنَّ إِلَى شَخْصٍ.','trust (in someone)',
    ['وَثِقَ','يَثِقُ','ثِقَةٌ','وَاثِقٌ','ثِقْ','لَا تَثِقْ'],
    ['he trusted','he trusts','trust; confidence','one who trusts','trust!','do not trust'],
    {weak:bi('تُحْذَفُ وَاوُ الْجَذْرِ فِي «يَثِقُ» وَ«ثِقْ» وَ«لَا تَثِقْ». وَالْمَصْدَرُ الْمُسْتَعْمَلُ «ثِقَةٌ».','Initial wāw drops in these active forms. The verbal noun taught here is ثِقَةٌ.')});

  // II · فَعَّلَ
  add('allama','ii','علم','sound',true,'جَعَلَ غَيْرَهُ يَعْلَمُ شَيْئًا.','teach',
    ['عَلَّمَ','يُعَلِّمُ','تَعْلِيمٌ','مُعَلِّمٌ','عَلِّمْ','لَا تُعَلِّمْ','عُلِّمَ','يُعَلَّمُ','مُعَلَّمٌ'],
    ['he taught','he teaches','teaching','teacher','teach!','do not teach','it was taught','it is taught','what is taught']);
  add('rattaba','ii','رتب','sound',true,'جَعَلَ الْأَشْيَاءَ فِي تَرْتِيبٍ.','arrange',
    ['رَتَّبَ','يُرَتِّبُ','تَرْتِيبٌ','مُرَتِّبٌ','رَتِّبْ','لَا تُرَتِّبْ','رُتِّبَ','يُرَتَّبُ','مُرَتَّبٌ'],
    ['he arranged','he arranges','arranging','one arranging','arrange!','do not arrange','it was arranged','it is arranged','arranged thing']);

  // III · فَاعَلَ
  add('qabala','iii','قبل','sound',true,'لَقِيَ شَخْصًا.','meet someone',
    ['قَابَلَ','يُقَابِلُ','مُقَابَلَةٌ','مُقَابِلٌ','قَابِلْ','لَا تُقَابِلْ','قُوبِلَ','يُقَابَلُ','مُقَابَلٌ'],
    ['he met','he meets','meeting','one meeting','meet!','do not meet','he was met','he is met','person met']);
  add('saada','iii','سعد','sound',true,'أَعَانَ شَخْصًا.','help someone',
    ['سَاعَدَ','يُسَاعِدُ','مُسَاعَدَةٌ','مُسَاعِدٌ','سَاعِدْ','لَا تُسَاعِدْ','سُوعِدَ','يُسَاعَدُ','مُسَاعَدٌ'],
    ['he helped','he helps','helping; assistance','helper','help!','do not help','he was helped','he is helped','one helped']);

  // IV · أَفْعَلَ
  add('akrama','iv','كرم','sound',true,'أَحْسَنَ إِلَى شَخْصٍ وَعَظَّمَهُ.','honour someone',
    ['أَكْرَمَ','يُكْرِمُ','إِكْرَامٌ','مُكْرِمٌ','أَكْرِمْ','لَا تُكْرِمْ','أُكْرِمَ','يُكْرَمُ','مُكْرَمٌ'],
    ['he honoured','he honours','honouring','one honouring','honour!','do not honour','he was honoured','he is honoured','one honoured']);
  add('akhraja','iv','خرج','sound',true,'جَعَلَ الشَّيْءَ يَخْرُجُ.','bring something out',
    ['أَخْرَجَ','يُخْرِجُ','إِخْرَاجٌ','مُخْرِجٌ','أَخْرِجْ','لَا تُخْرِجْ','أُخْرِجَ','يُخْرَجُ','مُخْرَجٌ'],
    ['he brought out','he brings out','bringing out','one bringing out','bring out!','do not bring out','it was brought out','it is brought out','thing brought out']);
  add('aqama','iv','قوم','hollow',true,'أَثْبَتَ الشَّيْءَ وَأَنْشَأَهُ.','establish something',
    ['أَقَامَ','يُقِيمُ','إِقَامَةٌ','مُقِيمٌ','أَقِمْ','لَا تُقِمْ','أُقِيمَ','يُقَامُ','مُقَامٌ'],
    ['he established','he establishes','establishment','one establishing','establish!','do not establish','it was established','it is established','thing established'],
    {weak:bi('هَذَا أَجْوَفُ وَاوِيٌّ مِنْ بَابِ الْإِفْعَالِ. نَرَى الْمَدَّ فِي «أَقَامَ، يُقِيمُ»، وَيَذْهَبُ فِي «أَقِمْ، لَا تُقِمْ». وَتَبْقَى هَمْزَةُ الْقَطْعِ فِي الْأَمْرِ.','This Form IV hollow verb has long vowels in its past and imperfect. The command and jussive lose the long vowel, while the command retains hamzat qaṭʿ.'),
     noun:bi('مَصْدَرُ هَذَا الْفِعْلِ الْأَجْوَفِ «إِقَامَةٌ» بِتَاءٍ فِي آخِرِهِ، لَا عَلَى الصُّورَةِ السَّالِمَةِ لِوَزْنِ إِفْعَالٍ.','The attested verbal noun is إِقَامَةٌ, with final tāʾ, rather than the unchanged sound template إِفْعَالٌ.'),
     actor:bi('نُفَرِّقُ بَيْنَ «مُقِيمٌ» بِالْيَاءِ، وَ«مُقَامٌ» بِالْأَلِفِ.','The doer has long ī, while the object noun has long ā.'),
     voice:bi('مَعَ الْإِعْلَالِ نَقُولُ فِي الْمَجْهُولِ «أُقِيمَ، يُقَامُ».','The hollow passive shapes are أُقِيمَ and يُقَامُ.')});

  // V · تَفَعَّلَ
  add('taallama','v','علم','sound',true,'اِكْتَسَبَ الْعِلْمَ بِشَيْءٍ.','learn something',
    ['تَعَلَّمَ','يَتَعَلَّمُ','تَعَلُّمٌ','مُتَعَلِّمٌ','تَعَلَّمْ','لَا تَتَعَلَّمْ','تُعُلِّمَ','يُتَعَلَّمُ','مُتَعَلَّمٌ'],
    ['he learned','he learns','learning','learner','learn!','do not learn','it was learned','it is learned','what is learned']);
  add('takallama','v','كلم','sound',false,'نَطَقَ بِالْكَلَامِ.','speak',
    ['تَكَلَّمَ','يَتَكَلَّمُ','تَكَلُّمٌ','مُتَكَلِّمٌ','تَكَلَّمْ','لَا تَتَكَلَّمْ'],
    ['he spoke','he speaks','speaking','speaker','speak!','do not speak']);

  // VI · تَفَاعَلَ
  add('taawana','vi','عون','hollow',false,'أَعَانَ بَعْضُهُمْ بَعْضًا.','cooperate',
    ['تَعَاوَنَ','يَتَعَاوَنُ','تَعَاوُنٌ','مُتَعَاوِنٌ','تَعَاوَنْ','لَا تَتَعَاوَنْ'],
    ['he cooperated','he cooperates','cooperation','one cooperating','cooperate!','do not cooperate'],
    {typeNote:bi('عَيْنُ الْجَذْرِ وَاوٌ، وَهِيَ ظَاهِرَةٌ فِي هَذَا الْبَابِ.','The middle radical is wāw, retained in this Form VI paradigm.')});
  add('tabadala','vi','بدل','sound',true,'أَخَذَ وَأَعْطَى عَلَى وَجْهِ التَّبَادُلِ.','exchange things',
    ['تَبَادَلَ','يَتَبَادَلُ','تَبَادُلٌ','مُتَبَادِلٌ','تَبَادَلْ','لَا تَتَبَادَلْ','تُبُودِلَ','يُتَبَادَلُ','مُتَبَادَلٌ'],
    ['he exchanged','he exchanges','exchange','one exchanging','exchange!','do not exchange','it was exchanged','it is exchanged','thing exchanged']);

  // VII · اِنْفَعَلَ
  add('inkasara','vii','كسر','sound',false,'صَارَ الشَّيْءُ مَكْسُورًا.','become broken',
    ['اِنْكَسَرَ','يَنْكَسِرُ','اِنْكِسَارٌ','مُنْكَسِرٌ','اِنْكَسِرْ','لَا تَنْكَسِرْ'],
    ['it became broken','it breaks','breaking','thing breaking','break! (form)','do not break'],
    {command:resultCommand,typeNote:bi('«اِنْكَسَرَ» فِعْلٌ لَازِمٌ مَبْنِيٌّ لِلْمَعْلُومِ؛ لَيْسَ هُوَ نَفْسَ الْمَجْهُولِ «كُسِرَ».','اِنْكَسَرَ is an active intransitive verb describing a result, not the passive كُسِرَ.')});
  add('infataha','vii','فتح','sound',false,'صَارَ الشَّيْءُ مَفْتُوحًا.','open up / become open',
    ['اِنْفَتَحَ','يَنْفَتِحُ','اِنْفِتَاحٌ','مُنْفَتِحٌ','اِنْفَتِحْ','لَا تَنْفَتِحْ'],
    ['it opened','it opens','opening up','one opening up','open up!','do not open up'],
    {command:resultCommand,typeNote:bi('هَذِهِ صِيغَةٌ لَازِمَةٌ؛ نَقُولُ «اِنْفَتَحَ الْبَابُ» لِنَتِيجَةِ الْفَتْحِ.','This intransitive form describes the result: the door opened.')});

  // VIII · اِفْتَعَلَ
  add('iqtaraba','viii','قرب','sound',false,'صَارَ قَرِيبًا مِنْ شَيْءٍ.','come near',
    ['اِقْتَرَبَ','يَقْتَرِبُ','اِقْتِرَابٌ','مُقْتَرِبٌ','اِقْتَرِبْ','لَا تَقْتَرِبْ'],
    ['he came near','he comes near','approaching','one approaching','come near!','do not come near']);
  add('ihtarama','viii','حرم','sound',true,'قَدَّرَ شَخْصًا وَرَاعَى حُرْمَتَهُ.','respect someone',
    ['اِحْتَرَمَ','يَحْتَرِمُ','اِحْتِرَامٌ','مُحْتَرِمٌ','اِحْتَرِمْ','لَا تَحْتَرِمْ','اُحْتُرِمَ','يُحْتَرَمُ','مُحْتَرَمٌ'],
    ['he respected','he respects','respecting; respect','one respecting','respect!','do not respect','he was respected','he is respected','one respected']);
  add('ikhtara','viii','خير','hollow',true,'اِنْتَقَى شَيْئًا مِنْ أَشْيَاءَ.','choose',
    ['اِخْتَارَ','يَخْتَارُ','اِخْتِيَارٌ','مُخْتَارٌ','اِخْتَرْ','لَا تَخْتَرْ','اُخْتِيرَ','يُخْتَارُ','مُخْتَارٌ'],
    ['he chose','he chooses','choosing; choice','chooser','choose!','do not choose','it was chosen','it is chosen','chosen thing or person'],
    {weak:bi('عَيْنُ الْجَذْرِ يَاءٌ. يَظْهَرُ الْمَدُّ فِي «اِخْتَارَ، يَخْتَارُ»، وَيَذْهَبُ قَبْلَ الرَّاءِ فِي «اِخْتَرْ، لَا تَخْتَرْ».','This is a hollow Form VIII verb. The command and jussive lose the long middle vowel.'),
     actor:bi('تَتَّحِدُ صُورَةُ اسْمِ الْفَاعِلِ وَاسْمِ الْمَفْعُولِ هُنَا: «مُخْتَارٌ».','The active and object participles have the same surface form, مُخْتَارٌ.'),
     voice:bi('فِي الْمَجْهُولِ نَقُولُ «اُخْتِيرَ، يُخْتَارُ».','The passive past has long ī; in the passive imperfect the prefix changes to يُ.'),
     same:bi('لَفْظُ «مُخْتَارٌ» لِلَّذِي يَخْتَارُ وَلِمَا اخْتِيرَ؛ يَدُلُّ السِّيَاقُ عَلَى الْمَقْصُودِ.','مُخْتَارٌ can mean the chooser or what has been chosen. Its context, not a spelling difference, decides.')});
  add('ittasala','viii','وصل','initial',false,'تَوَاصَلَ مَعَ شَخْصٍ.','get in touch (with someone)',
    ['اِتَّصَلَ','يَتَّصِلُ','اِتِّصَالٌ','مُتَّصِلٌ','اِتَّصِلْ','لَا تَتَّصِلْ'],
    ['he got in touch','he gets in touch','contact; connection','one getting in touch','get in touch!','do not get in touch'],
    {assimilation:true,weak:bi('جَذْرُ الْفِعْلِ «و ص ل». أُبْدِلَتْ فَاءُ الْفِعْلِ الْوَاوُ تَاءً وَأُدْغِمَتْ فِي تَاءِ الِافْتِعَالِ. لِذَلِكَ نَقُولُ «اِتَّصَلَ» بِشَدَّةٍ عَلَى التَّاءِ.',
      'The root is w–ṣ–l. Its initial wāw changes to tāʾ and merges with the Form VIII tāʾ, producing the shaddah in اِتَّصَلَ.')});

  // IX · اِفْعَلَّ — colour/stative verbs, not direct-object paradigms.
  add('ihmarra','ix','حمر','sound',false,'صَارَ أَحْمَرَ.','become red',
    ['اِحْمَرَّ','يَحْمَرُّ','اِحْمِرَارٌ','مُحْمَرٌّ','اِحْمَرَّ','لَا تَحْمَرَّ'],
    ['it became red','it reddens','reddening','something reddening','become red! (form)','do not become red'],
    {command:bi('أَثْبَتْنَا الصِّيغَةَ الْمُدْغَمَةَ. وَتُمَاثِلُ صِيغَةُ الْأَمْرِ صِيغَةَ الْمَاضِي فِي اللَّفْظِ هُنَا.','We use the contracted form. Its imperative looks and sounds like the past here.'),typeNote:stativeCommand});
  add('isfarra','ix','صفر','sound',false,'صَارَ أَصْفَرَ.','become yellow',
    ['اِصْفَرَّ','يَصْفَرُّ','اِصْفِرَارٌ','مُصْفَرٌّ','اِصْفَرَّ','لَا تَصْفَرَّ'],
    ['it became yellow','it turns yellow','yellowing','something yellowing','become yellow! (form)','do not become yellow'],
    {command:bi('أَثْبَتْنَا الصِّيغَةَ الْمُدْغَمَةَ؛ فَيَتَّحِدُ لَفْظُ الْمَاضِي وَالْأَمْرِ هُنَا.','The contracted past and command have the same shape here.'),typeNote:stativeCommand});

  // X · اِسْتَفْعَلَ
  add('istakhraja','x','خرج','sound',true,'أَخْرَجَ شَيْئًا مِنْ مَوْضِعِهِ.','extract something',
    ['اِسْتَخْرَجَ','يَسْتَخْرِجُ','اِسْتِخْرَاجٌ','مُسْتَخْرِجٌ','اِسْتَخْرِجْ','لَا تَسْتَخْرِجْ','اُسْتُخْرِجَ','يُسْتَخْرَجُ','مُسْتَخْرَجٌ'],
    ['he extracted','he extracts','extraction','one extracting','extract!','do not extract','it was extracted','it is extracted','thing extracted']);
  add('istaamala','x','عمل','sound',true,'اِسْتَفَادَ مِنَ الشَّيْءِ فِي عَمَلٍ.','use something',
    ['اِسْتَعْمَلَ','يَسْتَعْمِلُ','اِسْتِعْمَالٌ','مُسْتَعْمِلٌ','اِسْتَعْمِلْ','لَا تَسْتَعْمِلْ','اُسْتُعْمِلَ','يُسْتَعْمَلُ','مُسْتَعْمَلٌ'],
    ['he used','he uses','use; using','user','use!','do not use','it was used','it is used','used thing']);

  // Unaugmented and tāʾ-augmented quadriliterals.
  add('dahraja','q1','دحرج','quadr',true,'جَعَلَ شَيْئًا يَتَدَحْرَجُ.','roll something',
    ['دَحْرَجَ','يُدَحْرِجُ','دَحْرَجَةٌ','مُدَحْرِجٌ','دَحْرِجْ','لَا تُدَحْرِجْ','دُحْرِجَ','يُدَحْرَجُ','مُدَحْرَجٌ'],
    ['he rolled it','he rolls it','rolling something','one rolling it','roll it!','do not roll it','it was rolled','it is rolled','thing rolled']);
  add('zalzala','q1','زلزل','quadr',true,'حَرَّكَ الشَّيْءَ حَرَكَةً شَدِيدَةً.','shake something',
    ['زَلْزَلَ','يُزَلْزِلُ','زَلْزَلَةٌ','مُزَلْزِلٌ','زَلْزِلْ','لَا تُزَلْزِلْ','زُلْزِلَ','يُزَلْزَلُ','مُزَلْزَلٌ'],
    ['he shook','he shakes','shaking','one shaking','shake!','do not shake','it was shaken','it is shaken','thing shaken']);
  add('tadahraja','q2','دحرج','quadr',false,'تَقَلَّبَ الشَّيْءُ فِي سَيْرِهِ.','roll along',
    ['تَدَحْرَجَ','يَتَدَحْرَجُ','تَدَحْرُجٌ','مُتَدَحْرِجٌ','تَدَحْرَجْ','لَا تَتَدَحْرَجْ'],
    ['it rolled along','it rolls along','rolling along','thing rolling','roll along!','do not roll along'],
    {command:resultCommand});
  add('tazalzala','q2','زلزل','quadr',false,'اِهْتَزَّ الشَّيْءُ شَدِيدًا.','tremble / quake',
    ['تَزَلْزَلَ','يَتَزَلْزَلُ','تَزَلْزُلٌ','مُتَزَلْزِلٌ','تَزَلْزَلْ','لَا تَتَزَلْزَلْ'],
    ['it trembled','it trembles','trembling','thing trembling','tremble! (form)','do not tremble'],
    {command:resultCommand});

  // These are attested usage examples, not machine-generated derivatives
  // and not part of the core paradigms or graded question bank.
  const related=[
    {verb:'fataha',kind:'instrument',word:bi('مِفْتَاحٌ','a key'),
      example:bi('فَتَحْتُ الْبَابَ بِالْمِفْتَاحِ.','I opened the door with the key.'),
      note:bi('وَمِنْهُ اسْمُ مَوْقِعِنَا: «مِفْتَاحُ الْعِلْمِ».','This is the key in our site name, Miftāḥ al-ʿIlm.')},
    {verb:'kataba',kind:'place',word:bi('مَكْتَبٌ','an office'),
      example:bi('كَتَبْتُ الرِّسَالَةَ فِي الْمَكْتَبِ.','I wrote the letter in the office.')},
    {verb:'jalasa',kind:'place',word:bi('مَجْلِسٌ','a sitting room'),
      example:bi('جَلَسْنَا فِي الْمَجْلِسِ.','We sat in the sitting room.')},
    {verb:'dakhala',kind:'place',word:bi('مَدْخَلٌ','an entrance'),
      example:bi('وَقَفْنَا عِنْدَ مَدْخَلِ الْبَيْتِ.','We stood at the entrance of the house.')},
    {verb:'waada',kind:'time',word:bi('مَوْعِدٌ','an appointed time'),
      example:bi('مَوْعِدُ اللِّقَاءِ السَّاعَةُ الثَّامِنَةُ.','The meeting is set for eight o’clock.')}
  ];
  window.MIFTAH_SARF_DATA={version:1,keys,types,groups,babs,verbs,related};
})();
