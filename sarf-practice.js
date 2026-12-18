/* Pure question, feedback, draw and state logic for the Ṣarf track. */
(() => {
  'use strict';
  const {babs,verbs}=window.MIFTAH_SARF_DATA;
  const bi=(ar,en)=>({ar,en});
  const combine=(...parts)=>{const list=parts.filter(Boolean);return bi(list.map(x=>x.ar).join(' '),list.map(x=>x.en).join(' '));};
  const byBab=new Map(babs.map(b=>[b.id,b]));
  const byVerb=new Map(verbs.map(v=>[v.id,v]));
  const labels={
    past:bi('الْمَاضِي','Past'),
    present:bi('الْمُضَارِعُ','Imperfect'),
    masdar:bi('الْمَصْدَرُ','Verbal noun'),
    actor:bi('اِسْمُ الْفَاعِلِ','Active participle'),
    quality:bi('صِفَةٌ مُشَبَّهَةٌ','Descriptive adjective'),
    command:bi('الْأَمْرُ','Command'),
    prohibition:bi('النَّهْيُ','Prohibition'),
    passivePast:bi('الْمَاضِي لِلْمَجْهُولِ','Passive past'),
    passivePresent:bi('الْمُضَارِعُ لِلْمَجْهُولِ','Passive imperfect'),
    object:bi('اِسْمُ الْمَفْعُولِ','Object participle'),
    second:bi('مُضَارِعُ الْمُخَاطَبِ','Imperfect · you (m. sg.)'),
    statement:bi('نَفْيٌ لَا نَهْيٌ','Negative statement'),
    root:bi('حُرُوفُ الْجَذْرِ','Root letters')
  };
  const role=(v,k)=>labels[k==='actor'&&byBab.get(v.bab).quality?'quality':k];
  const second=v=>'ت'+v.forms.present.ar.slice(1);
  const statement=v=>'لَا '+second(v);
  const pattern=(v,k)=>byBab.get(v.bab).stems[k];
  const actual=(v,k)=>v.forms[k].ar;
  const weak=v=>v.notes.weak&&['initial','hollow','defective','doubled','lafifSplit','lafifJoined'].includes(v.type);
  const template=(v,k)=>bi(
    `الْوَزْنُ السَّالِمُ فِي هَذَا الْبَابِ «${pattern(v,k)}».`,
    `The sound template for this bāb is ${pattern(v,k)}.`);
  function explain(v,k){
    const b=byBab.get(v.bab),f=v.forms,n=v.notes;
    let reason;
    switch(k){
      case 'past':
        reason=combine(bi(`«${f.past.ar}» تَدُلُّ عَلَى الْحَدَثِ فِي الزَّمَنِ الْمَاضِي لِلْغَائِبِ الْمُفْرَدِ.`,
          `${f.past.ar} is the past form for he or it.`),weak(v)?n.weak:template(v,'past'),n.variant);break;
      case 'present':
        reason=combine(bi(`«${f.present.ar}» صِيغَةُ الْمُضَارِعِ لِلْغَائِبِ الْمُفْرَدِ.`,`${f.present.ar} is the imperfect for he or it.`),
          weak(v)?combine(b.notice,n.weak):b.notice,n.variant);break;
      case 'masdar':
        reason=combine(bi(`«${f.masdar.ar}» اسْمُ الْحَدَثِ مِنْ غَيْرِ دَلَالَةٍ عَلَى الزَّمَنِ.`,
          `${f.masdar.ar} names the action or quality without a tense.`),b.group==='triliteral'
          ? combine(bi('لِلثُّلَاثِيِّ الْمُجَرَّدِ مَصَادِرُ كَثِيرَةُ الْأَوْزَانِ؛ نَتَعَلَّمُ الْمَصْدَرَ الْمَسْمُوعَ لِهَذَا الْفِعْلِ.','Form I has many verbal noun patterns. Learn this attested maṣdar with the verb.'),n.noun)
          : n.noun||combine(template(v,'masdar'),n.assimilation?n.weak:null));break;
      case 'actor':
        reason=b.quality
          ? bi(`«${f.actor.ar}» صِفَةٌ مُشَبَّهَةٌ تَدُلُّ عَلَى صِفَةٍ ثَابِتَةٍ نِسْبِيًّا، وَلَا نُلْزِمُ هَذَا الْمِثَالَ وَزْنَ «فَاعِلٌ».`,
            `${f.actor.ar} is the descriptive adjective for this quality, rather than a forced noun on فَاعِلٌ.`)
          : combine(bi(`«${f.actor.ar}» يَصِفُ مَنْ يَقُومُ بِالْفِعْلِ أَوْ مَا يَحْدُثُ لَهُ.`,
            `${f.actor.ar} describes the doer, or the thing undergoing the active verb.`),n.actor||combine(template(v,'actor'),n.assimilation?n.weak:null));
        break;
      case 'command':
        reason=combine(bi(`«${f.command.ar}» أَمْرٌ لِمُخَاطَبٍ مُذَكَّرٍ مُفْرَدٍ.`,`${f.command.ar} addresses one male listener.`),
          weak(v)?n.weak:combine(b.id==='iv'?null:bi('فِي الْوَزْنِ السَّالِمِ نَأْخُذُ الْمُضَارِعَ الْمَجْزُومَ لِلْمُخَاطَبِ وَنَحْذِفُ تَاءَ الْمُضَارَعَةِ.',
            'On the sound pattern, start from the second-person jussive and remove its imperfect tāʾ.'),b.commandNote),
          n.command,n.variant);break;
      case 'prohibition':
        reason=combine(bi(`«${statement(v)}» نَفْيٌ، أَمَّا «${f.prohibition.ar}» فَهُوَ نَهْيٌ؛ لَا النَّاهِيَةُ تَجْزِمُ الْمُضَارِعَ.`,
          `${statement(v)} is a statement of negation; ${f.prohibition.ar} tells someone not to do it. Prohibitive lā takes the jussive.`),
          weak(v)?n.weak:null,n.command,n.variant);break;
      case 'passivePast':
      case 'passivePresent':
        reason=combine(bi(`«${actual(v,k)}» صِيغَةٌ مَبْنِيَّةٌ لِلْمَجْهُولِ: لَا نُسَمِّي مَنْ فَعَلَ الْفِعْلَ.`,
          `${actual(v,k)} is a passive verb: the person doing the action is not named.`),n.voice||template(v,k));break;
      case 'object':
        reason=combine(bi(`«${f.object.ar}» يَصِفُ مَنْ أَوْ مَا وَقَعَ عَلَيْهِ الْفِعْلُ.`,
          `${f.object.ar} describes the person or thing that receives the action.`),n.actor||template(v,'object'));break;
      default:throw Error('Unknown Ṣarf explanation '+k);
    }
    const matches=Object.entries(f).filter(([name,form])=>name!==k && form.ar===f[k].ar);
    if(matches.length){
      reason=combine(reason,n.same||bi('هَذِهِ الصُّورَةُ اللَّفْظِيَّةُ مُشْتَرَكَةٌ هُنَا؛ نُمَيِّزُ الْوَظِيفَةَ مِنَ السِّيَاقِ.',
        'Another role has exactly this shape here. The context distinguishes the roles.'));
    }
    return reason;
  }

  const transitions={
    past:{from:'present',others:['passivePast','command','masdar','present'],ask:bi('حَوِّلْهُ إِلَى الْمَاضِي الْمَبْنِيِّ لِلْمَعْلُومِ (هُوَ).','Change to the active past (he/it).')},
    present:{from:'past',others:['passivePresent','second','command','past','actor'],ask:bi('مَا الْمُضَارِعُ الْمَبْنِيُّ لِلْمَعْلُومِ لِلْغَائِبِ الْمُفْرَدِ؟','Choose the active imperfect for he/it.')},
    masdar:{from:'past',others:['actor','object','past','present'],ask:bi('مَا الْمَصْدَرُ الَّذِي تَعَلَّمْنَاهُ لِهَذَا الْفِعْلِ؟','Choose the verbal noun taught for this verb.')},
    actor:{from:'past',others:['object','masdar','passivePresent','command','present'],ask:bi('اِخْتَرِ اسْمَ الْفَاعِلِ لِهَذَا الْفِعْلِ.','Choose the active participle of this verb.')},
    command:{from:'second',others:['second','prohibition','passivePast','past','masdar'],ask:bi('حَوِّلِ الْمُضَارِعَ إِلَى أَمْرٍ لِمُخَاطَبٍ وَاحِدٍ (أَنْتَ).','Turn the imperfect into a command to one male listener.')},
    prohibition:{from:'second',others:['statement','command','second','present'],ask:bi('كَيْفَ تَنْهَى مُخَاطَبًا وَاحِدًا عَنْ هَذَا الْفِعْلِ؟','Tell one male listener not to do this.')},
    passivePast:{from:'past',others:['past','passivePresent','object','masdar'],ask:bi('اِخْتَرِ الْمَاضِيَ الْمَبْنِيَّ لِلْمَجْهُولِ.','Choose the passive past, without naming the doer.')},
    passivePresent:{from:'present',others:['present','passivePast','second','object'],ask:bi('اِخْتَرِ الْمُضَارِعَ الْمَبْنِيَّ لِلْمَجْهُولِ.','Choose the passive imperfect.')},
    object:{from:'past',others:['actor','masdar','passivePast','passivePresent','command'],ask:bi('اِخْتَرِ اسْمَ الْمَفْعُولِ: مَنْ أَوْ مَا وَقَعَ عَلَيْهِ الْفِعْلُ.','Choose the object participle: the person or thing receiving the action.')}
  };
  function given(v,k){
    return {key:k,label:role(v,k),value:k==='root'?bi([...v.root].join(' · '),'Root letters'):
      k==='second'?bi(second(v),''):v.forms[k]};
  }
  function option(v,k){
    if(k==='second')return {id:k,copy:bi(second(v),'')};
    if(k==='statement')return {id:k,copy:bi(statement(v),'')};
    return v.forms[k]?{id:k,copy:bi(v.forms[k].ar,'')}:null;
  }
  function formQuestion(v,k){
    const t=transitions[k];
    const choices=[];
    const seen=new Set();
    for(const key of [k,...t.others,...Object.keys(v.forms)]){
      const c=option(v,key);
      if(!c||seen.has(c.copy.ar.normalize('NFC')))continue;
      seen.add(c.copy.ar.normalize('NFC'));
      choices.push(c);
      if(choices.length===3) break;
    }
    if(choices.length!==3)throw Error('Not enough distinct choices '+v.id+':'+k);
    const ask=k==='actor'&&byBab.get(v.bab).quality
      ?bi('مَا الصِّفَةُ الْمُشَبَّهَةُ الَّتِي تَعَلَّمْنَاهَا لِهَذَا الْفِعْلِ؟','Choose the descriptive adjective for this quality.'):t.ask;
    return {id:v.id+':'+k,verb:v.id,bab:v.bab,kind:k,given:[given(v,t.from)],ask,choices,answer:k,why:explain(v,k),meaning:v.forms[k].en,formAnswer:true};
  }

  const changes={
    middle:bi('تَضْعِيفُ عَيْنِ الْفِعْلِ فَقَطْ','Doubling only the middle radical'),
    alif:bi('زِيَادَةُ أَلِفٍ بَعْدَ الْفَاءِ فَقَطْ','Adding only alif after the first radical'),
    hamza:bi('زِيَادَةُ هَمْزَةِ قَطْعٍ فِي الْأَوَّلِ','Adding hamzat qaṭʿ at the beginning'),
    taMiddle:bi('زِيَادَةُ تَاءٍ فِي الْأَوَّلِ وَتَضْعِيفُ الْعَيْنِ','Initial tāʾ and a doubled middle radical'),
    taAlif:bi('تَاءٌ فِي الْأَوَّلِ وَأَلِفٌ بَعْدَ الْفَاءِ','Initial tāʾ and an alif after the first radical'),
    nun:bi('هَمْزَةُ وَصْلٍ وَنُونٌ قَبْلَ الْجَذْرِ','Hamzat waṣl and nūn before the root'),
    infixTa:bi('هَمْزَةُ وَصْلٍ وَتَاءٌ بَعْدَ الْفَاءِ','Hamzat waṣl and tāʾ after the first radical'),
    last:bi('هَمْزَةُ وَصْلٍ وَتَضْعِيفُ اللَّامِ','Hamzat waṣl and a doubled last radical'),
    sta:bi('زِيَادَةُ «اِسْتَـ» قَبْلَ الْجَذْرِ','Adding اِسْتَـ before the root'),
    four:bi('أَرْبَعَةُ حُرُوفٍ أَصْلِيَّةٍ مِنْ غَيْرِ زِيَادَةٍ','Four original letters, no added letter'),
    taFour:bi('تَاءٌ زَائِدَةٌ قَبْلَ أَرْبَعَةِ حُرُوفٍ أَصْلِيَّةٍ','Added tāʾ before four original letters'),
    loseInitial:bi('حُذِفَتِ الْوَاوُ الْأَصْلِيَّةُ فِي الْأَوَّلِ.','The original initial wāw dropped.'),
    loseMiddle:bi('حُذِفَ الْمَدُّ فِي وَسَطِ الْفِعْلِ.','The middle long vowel was lost.'),
    loseLast:bi('حُذِفَ حَرْفُ الْعِلَّةِ فِي الْآخِرِ.','The final weak letter dropped.'),
    loseBoth:bi('حُذِفَتْ وَاوُ الْجَذْرِ وَيَاؤُهُ فِي الْأَمْرِ.','Both the original wāw and yāʾ drop in the command.'),
    joinedLast:bi('بَقِيَتِ الْوَاوُ وَحُذِفَتْ يَاءُ الْآخِرِ.','The wāw remains and the final yāʾ drops.'),
    assimilated:bi('أُبْدِلَتِ الْوَاوُ تَاءً وَأُدْغِمَتْ فِي تَاءِ الِافْتِعَالِ.','Wāw becomes tāʾ and merges with the Form VIII tāʾ.'),
    addRadical:bi('زِيدَ حَرْفٌ أَصْلِيٌّ فِي الْجَذْرِ.','A new original radical was added to the root.'),
    originalDouble:bi('حَرْفَانِ أَصْلِيَّانِ مُتَمَاثِلَانِ.','Two identical original radicals.'),
    singleRoot:bi('حَرْفٌ وَاحِدٌ أَصْلِيٌّ لَا تَكْرَارَ فِيهِ.','One original letter without repetition.'),
    addedDouble:bi('تَضْعِيفٌ زَائِدٌ مِنْ بَابِ التَّفْعِيلِ.','An added Form II doubling.'),
    hamzaSeat:bi('تَغَيُّرُ الْحَرَكَاتِ وَمَقْعَدِ الْهَمْزَةِ مَعَ بَقَاءِ الْجَذْرِ.','The vowels and hamza seat change; the root stays the same.'),
    hamzaGone:bi('خُرُوجُ الْهَمْزَةِ مِنَ الْجَذْرِ.','Hamza is removed from the root.'),
    newHamza:bi('إِضَافَةُ حَرْفٍ أَصْلِيٍّ رَابِعٍ.','A fourth radical is added.')
  };
  const vowelWords={a:bi('فَتْحَةٌ','fatḥah (a)'),i:bi('كَسْرَةٌ','kasrah (i)'),u:bi('ضَمَّةٌ','ḍammah (u)')};
  function changeQuestion(v){
    const b=byBab.get(v.bab),n=v.notes;
    let answer, options, ask, why, givens, choiceMap=changes;
    if(n.assimilation){
      answer='assimilated';options=[answer,'loseInitial','addedDouble'];givens=['root','past'];
      ask=bi('مَا الَّذِي حَدَثَ لِوَاوِ الْجَذْرِ فِي صِيغَةِ الِافْتِعَالِ؟','What happened to the root’s wāw on this Form VIII pattern?');why=n.weak;
      choiceMap={...changes,loseInitial:bi('حُذِفَتِ الْوَاوُ فَقَطْ دُونَ إِبْدَالٍ.','The wāw simply drops, without substitution.')};
    }else if(v.type==='lafifSplit'){
      answer='loseBoth';options=[answer,'loseInitial','loseLast'];givens=['root','past','command'];
      ask=bi('مَا الَّذِي حُذِفَ مِنْ حُرُوفِ الْجَذْرِ فِي صِيغَةِ الْأَمْرِ؟','Which original letters drop in the command?');why=n.weak;
      choiceMap={...changes,loseInitial:bi('الْوَاوُ فَقَطْ.','Only wāw.'),loseLast:bi('الْيَاءُ فَقَطْ.','Only yāʾ.')};
    }else if(v.type==='lafifJoined'){
      answer='joinedLast';options=[answer,'loseBoth','loseMiddle'];givens=['root','present','command'];
      ask=bi('مَا حَالُ الْوَاوِ وَالْيَاءِ فِي صِيغَةِ الْأَمْرِ؟','What happens to the two weak radicals in the command?');why=n.weak;
      choiceMap={...changes,loseMiddle:bi('حُذِفَتِ الْوَاوُ وَبَقِيَتِ الْيَاءُ.','Wāw drops and yāʾ remains.')};
    }else if(v.type==='initial'&&n.weak){
      answer='loseInitial';options=[answer,'loseMiddle','addRadical'];givens=['past','present'];
      ask=bi('مَا الَّذِي حَدَثَ لِوَاوِ الْجَذْرِ؟','What happened to the root’s wāw?');why=n.weak;
    }else if(v.type==='hollow'&&n.weak){
      answer='loseMiddle';options=[answer,'loseLast','addRadical'];givens=['past','command'];
      ask=bi('مَا التَّغْيِيرُ الْوَاضِحُ مِنَ الْمَاضِي إِلَى الْأَمْرِ؟','What visible change occurs from past to command?');why=n.weak;
    }else if(v.type==='defective'&&n.weak){
      answer='loseLast';options=[answer,'loseInitial','loseMiddle'];givens=['present','command'];
      ask=bi('أَيْنَ حُذِفَ حَرْفُ الْعِلَّةِ عِنْدَ صِيَاغَةِ الْأَمْرِ؟','Where did the weak letter drop in the command?');why=n.weak;
    }else if(v.type==='doubled'){
      answer='originalDouble';options=[answer,'singleRoot','addedDouble'];givens=['root','past'];
      ask=bi('مَاذَا تُمَثِّلُ الشَّدَّةُ فِي هَذَا الْمَاضِي الْمُجَرَّدِ؟','What does the shaddah on this unaugmented past represent?');why=n.weak;
    }else if(v.type==='hamza'){
      answer='hamzaSeat';options=[answer,'hamzaGone','newHamza'];givens=['past','passivePast'];
      ask=bi('لِمَاذَا اخْتَلَفَ رَسْمُ الْهَمْزَةِ بَيْنَ الصِّيغَتَيْنِ؟','Why does the seat of the hamza look different in the two forms?');why=n.weak;
    }else if(b.vowels){
      const [a,i]=b.vowels;answer=a+i;
      const alternatives=babs.filter(bab=>bab.vowels).map(bab=>bab.vowels.join(''))
        .filter(id=>id!==answer&&!(v.id==='hasiba'&&id==='ia'))
        .sort((x,y)=>Number(y[0]===a)-Number(x[0]===a));
      options=[answer,...alternatives.slice(0,2)];
      choiceMap=Object.fromEntries(options.map(id=>{
        const l=vowelWords[id[0]],r=vowelWords[id[1]];
        return [id,bi(`الْمَاضِي: ${l.ar} · الْمُضَارِعُ: ${r.ar}`,`Past: ${l.en} · imperfect: ${r.en}`)];
      }));
      givens=['past','present'];
      ask=bi('مَا حَرَكَةُ عَيْنِ الْفِعْلِ (ثَانِي حُرُوفِ الْجَذْرِ) فِي كُلِّ صِيغَةٍ؟','What is the middle root letter’s vowel in each form?');
      why=combine(b.notice,n.variant);
    }else{
      answer=b.change;options=[answer,...['middle','alif','hamza','taMiddle','taAlif','nun','infixTa','last','sta','four','taFour'].filter(id=>id!==answer&&
        (b.group==='quadriliteral'?['four','taFour','taAlif'].includes(id):!['four','taFour'].includes(id))).slice(0,2)];
      givens=['root','past'];ask=bi('مَا الَّذِي نُلَاحِظُهُ فِي بِنْيَةِ الْمَاضِي عِنْدَ مُقَارَنَتِهِ بِالْجَذْرِ؟','What do you notice when comparing the past form with its root letters?');
      why=combine(b.notice,n.typeNote);
    }
    return {id:v.id+':change',verb:v.id,bab:v.bab,kind:'change',given:givens.map(k=>given(v,k)),ask,
      choices:options.map(id=>({id,copy:choiceMap[id]})),answer,why,formAnswer:false};
  }
  function contextQuestion(v){
    const pairs=v.id==='ikhtara'?['actor','object']:v.id==='madda'?['command','passivePast']:
      ['ihmarra','isfarra'].includes(v.id)?['command','past']:null;
    if(!pairs)return null;
    const [a,b]=pairs;
    const distinction=a==='actor'
      ? bi('قَدْ تَكُونُ لِلَّذِي يَخْتَارُ أَوْ لِمَا اخْتِيرَ، حَسَبَ السِّيَاقِ.','It can mean the chooser or the chosen, depending on context.')
      : b==='past'
        ?bi('قَدْ تَكُونُ أَمْرًا أَوْ مَاضِيًا مَبْنِيًّا لِلْمَعْلُومِ، حَسَبَ السِّيَاقِ.','It can be an imperative or an active past, depending on context.')
        :bi('قَدْ تَكُونُ أَمْرًا أَوْ مَاضِيًا مَبْنِيًّا لِلْمَجْهُولِ، حَسَبَ السِّيَاقِ.','It can be an imperative or a passive past, depending on context.');
    const only=(k)=>bi(`لَا تَصْلُحُ إِلَّا لِهَذِهِ الْوَظِيفَةِ: ${role(v,k).ar}.`,`It can only be: ${role(v,k).en}.`);
    return {id:v.id+':context',verb:v.id,bab:v.bab,kind:'context',given:[{label:bi('لَفْظٌ وَاحِدٌ','Word form'),value:bi(v.forms[a].ar,'')}],
      ask:bi('هَلْ يَكْفِي هَذَا اللَّفْظُ وَحْدَهُ لِتَعْيِينِ وَظِيفَتِهِ؟','Does the shape alone tell you its grammatical role?'),
      choices:[{id:'both',copy:distinction},{id:'first',copy:only(a)},{id:'last',copy:only(b)}],answer:'both',why:v.notes.same||distinction,formAnswer:false};
  }
  const questions=verbs.flatMap(v=>{
    const items=Object.keys(v.forms).map(k=>formQuestion(v,k));
    items.push(changeQuestion(v));
    const context=contextQuestion(v);if(context)items.push(context);
    return items;
  });
  const bank=new Map(questions.map(q=>[q.id,q]));
  if(bank.size!==questions.length)throw Error('Duplicate Ṣarf question ID');
  const questionsByVerb=new Map(verbs.map(v=>[v.id,questions.filter(q=>q.verb===v.id).map(q=>q.id)]));
  const questionsByBab=new Map(babs.map(b=>[b.id,questions.filter(q=>q.bab===b.id).map(q=>q.id)]));

  // All rounds keep an immutable list of stable question IDs. Choice keys
  // are independent of their shuffled visual position. No correctness flag
  // is taken from storage; it is derived from the current question.
  const storageKey='miftah.sarf.v1',maxRound=12;
  function shuffle(values,random=Math.random){
    const out=[...values];for(let i=out.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];
    }return out;
  }
  function rng(seed){
    let n=seed>>>0;
    return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
  }
  const babVerbs=id=>verbs.filter(v=>v.bab===id);
  function offered(q,seed){
    let n=seed>>>0;for(const c of q.id)n=Math.imul(n^c.charCodeAt(0),0x01000193)>>>0;
    return shuffle(q.choices,rng(n));
  }
  const fresh=()=>({version:1,view:'learn',bab:babs[0].id,verb:verbs[0].id,session:null,mistakes:[]});
  const arr=value=>Array.isArray(value)?value:[];
  function normalize(raw){
    if(!raw || typeof raw!=='object' || raw.version!==1) return fresh();
    const defaults=fresh();
    const bab=byBab.has(raw.bab)?raw.bab:defaults.bab;
    const verb=byVerb.get(raw.verb)?.bab===bab?raw.verb:babVerbs(bab)[0].id;
    const mistakes=[...new Set(arr(raw.mistakes).filter(id=>bank.has(id)))];
    let session=null;
    const s=raw.session;
    if(s&&['verb','bab','review','retry'].includes(s.scope)&&Array.isArray(s.queue)&&s.queue.length>0&&
      s.queue.length<=maxRound && new Set(s.queue).size===s.queue.length &&
      s.queue.every(id=>bank.has(id))&&Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=0xffffffff&&
      Number.isInteger(s.index)&&s.index>=0&&s.index<=s.queue.length&&Array.isArray(s.responses)){
      const scopeOk=s.scope==='review'||s.scope==='retry'||
        (byBab.has(s.bab)&&s.queue.every(id=>bank.get(id).bab===s.bab)&&
          (s.scope==='bab'||(byVerb.get(s.verb)?.bab===s.bab&&s.queue.every(id=>bank.get(id).verb===s.verb))));
      const prefixOk=(s.responses.length===s.index||
        s.index<s.queue.length&&s.responses.length===s.index+1)&&
        s.responses.every((choice,index)=>bank.get(s.queue[index])?.choices.some(c=>c.id===choice));
      if(scopeOk&&prefixOk)session={scope:s.scope,bab:byBab.has(s.bab)?s.bab:null,verb:byVerb.has(s.verb)?s.verb:null,
        queue:[...s.queue],seed:s.seed,index:s.index,responses:[...s.responses]};
    }
    const view=raw.view==='learn'?'learn':raw.view==='round'&&session?'round':raw.view==='setup'||raw.view==='round'?'setup':'learn';
    return {version:1,view,bab,verb,session,mistakes};
  }
  const completed=s=>s.index===s.queue.length;
  const result=(s,i)=>bank.get(s.queue[i])?.answer===s.responses[i];
  const summary=s=>({answered:s.responses.length,right:s.responses.reduce((n,_,i)=>n+Number(result(s,i)),0),
    missed:s.queue.filter((id,i)=>i<s.responses.length&&!result(s,i))});
  function start(state,scope,random=Math.random,retryIds=[]){
    let queue=[];
    if(scope==='verb')queue=shuffle(questionsByVerb.get(state.verb),random);
    else if(scope==='bab'){
      const selected=new Set();
      // Each verb in the chosen bāb gets a question, and at least one
      // question asks for a reason rather than just a word shape.
      const pool=shuffle(questionsByBab.get(state.bab),random);
      const notice=pool.find(id=>bank.get(id).kind==='change');if(notice)selected.add(notice);
      for(const v of shuffle(babVerbs(state.bab),random)){
        if([...selected].some(id=>bank.get(id).verb===v.id))continue;
        const id=pool.find(id=>bank.get(id).verb===v.id);if(id)selected.add(id);
      }
      for(const id of pool){if(selected.size>=10)break;selected.add(id);}
      queue=shuffle(selected,random);
    }else if(scope==='review'||scope==='retry'){
      const list=scope==='review'?state.mistakes:retryIds;
      queue=shuffle(new Set(arr(list).filter(id=>bank.has(id))),random).slice(0,maxRound);
    }
    if(!queue.length)return null;
    return {scope,bab:scope==='verb'||scope==='bab'?state.bab:null,verb:scope==='verb'?state.verb:null,
      queue:queue.slice(0,maxRound),seed:Math.floor(random()*4294967296)>>>0,index:0,responses:[]};
  }
  function answer(state,choice){
    const s=state.session;
    if(!s||completed(s)||s.responses.length!==s.index)return false;
    const q=bank.get(s.queue[s.index]);if(!q?.choices.some(c=>c.id===choice))return false;
    s.responses.push(choice);
    const mistakes=new Set(state.mistakes);
    if(choice===q.answer)mistakes.delete(q.id);else mistakes.add(q.id);
    state.mistakes=[...mistakes];return true;
  }
  function next(session){
    if(completed(session)||session.responses.length!==session.index+1)return false;
    session.index++;return true;
  }
  function restart(session,random=Math.random){
    return {...session,queue:shuffle(session.queue,random),seed:Math.floor(random()*4294967296)>>>0,index:0,responses:[]};
  }
  window.MIFTAH_SARF_CORE={byBab,byVerb,babVerbs,labels,role,second,statement,explain,questions,bank,questionsByVerb,questionsByBab,
    storageKey,maxRound,fresh,normalize,start,offered,answer,next,restart,completed,summary,result};
})();
