/* Local-only-friendly study and practice UI for the Ṣarf al-Ṣaghīr subject. */
(() => {
  'use strict';
  const data=window.MIFTAH_SARF_DATA,core=window.MIFTAH_SARF_CORE;
  const pane=document.getElementById('sarfPane');
  const {byBab,byVerb,babVerbs,role,labels,explain,second,statement,bank,questionsByVerb,questionsByBab}=core;
  const bi=(ar,en)=>({ar,en});
  const copy={
    learn:bi('تَعَلَّمْ','Learn'),practice:bi('تَدَرَّبْ','Practice'),view:bi('طَرِيقَةُ الدِّرَاسَةِ','Study mode'),
    bab:bi('الْبَابُ','Bāb · pattern'),verb:bi('الْفِعْلُ','Choose a verb'),
    root:bi('حُرُوفُ الْجَذْرِ','Root letters'),sense:bi('الْمَعْنَى','Meaning'),
    trans:bi('مُتَعَدٍّ فِي هَذَا الِاسْتِعْمَالِ','Takes an object in this use'),
    intrans:bi('مِنْ غَيْرِ مَفْعُولٍ بِهِ فِي هَذَا الِاسْتِعْمَالِ','No direct object in this use'),
    compare:bi('لَاحِظْ تَغَيُّرَ الصِّيغَةِ','Watch the form change'),
    template:bi('الْوَزْنُ فِي الْفِعْلِ السَّالِمِ','Sound pattern'),
    personHe:bi('هُوَ · الْغَائِبُ الْمُفْرَدُ','He / it · third-person singular'),
    personYou:bi('أَنْتَ · الْمُخَاطَبُ الْمُفْرَدُ الْمُذَكَّرُ','You · masculine singular'),
    verbRound:bi('تَدَرَّبْ عَلَى هَذَا الْفِعْلِ','Practice this verb'),
    babRound:bi('تَدَرَّبْ عَلَى أَفْعَالِ الْبَابِ','Practice the bāb'),
    resume:bi('تَابِعِ الْجَوْلَةَ','Resume round'),
    priorRound:bi('الْجَوْلَةُ الْمَحْفُوظَةُ','Saved round'),
    resultRound:bi('نَتِيجَةُ الْجَوْلَةِ الْأَخِيرَةِ','Last round’s review'),
    moreForms:bi('صِيَغٌ مِنَ الْجَذْرِ نَفْسِهِ','More forms of this root'),
    event:bi('الْحَدَثُ وَمَنْ يَقُومُ بِهِ','Action and doer'),
    eventQuality:bi('الْحَدَثُ وَالصِّفَةُ','Action and quality'),
    instructions:bi('اُطْلُبِ الْفِعْلَ أَوِ التَّرْكَ','Give an instruction'),
    passive:bi('عِنْدَ عَدَمِ ذِكْرِ الْفَاعِلِ','When the doer is not named'),
    passiveNote:bi('فِي الْمَجْهُولِ تَتَغَيَّرُ صِيغَةُ الْفِعْلِ وَيُحْذَفُ ذِكْرُ الْفَاعِلِ؛ وَاسْمُ الْمَفْعُولِ يَصِفُ مَنْ أَوْ مَا وَقَعَ عَلَيْهِ الْفِعْلُ.',
      'The passive changes the verb without naming the doer. The object participle describes what receives the action.'),
    noPassive:bi('لَا نَعْرِضُ الْمَجْهُولَ وَاسْمَ الْمَفْعُولِ لِهَذَا الِاسْتِعْمَالِ؛ فَلَا مَفْعُولَ بِهِ مُبَاشِرًا فِي الْمِثَالِ.',
      'We do not supply passive and object forms for this use, because the example has no direct object.'),
    pause:bi('تَذَكَّرْ','Keep in mind'),
    why:bi('لِمَاذَا هَذِهِ الصِّيَغُ؟','Why these shapes?'),
    contrast:bi('فَرْقٌ صَغِيرٌ يُغَيِّرُ الْمَعْنَى','A small difference changes the meaning'),
    contrastNote:bi('«لَا» النَّافِيَةُ غَيْرُ «لَا» النَّاهِيَةِ الَّتِي تَجْزِمُ الْمُضَارِعَ.',
      'A negative statement uses the indicative. A prohibition uses the jussive.'),
    related:bi('أَسْمَاءُ الزَّمَانِ وَالْمَكَانِ وَالْآلَةِ','Explore time, place and instrument nouns'),
    relatedHint:bi('أَمْثِلَةٌ مُخْتَارَةٌ عَلَى الِاسْتِعْمَالِ، خَارِجَ صِيَغِ التَّدْرِيبِ.',
      'A few attested word-family examples for reading, separate from the graded forms.'),
    time:bi('اِسْمُ الزَّمَانِ','Time noun'),place:bi('اِسْمُ الْمَكَانِ','Place noun'),instrument:bi('اِسْمُ الْآلَةِ','Instrument noun'),
    seeVerb:bi('اِفْتَحِ الْفِعْلَ','Study this verb'),
    setup:bi('اِخْتَرْ تَدْرِيبَكَ','Choose your practice'),
    setupHint:bi('حَدِّدِ الْفِعْلَ أَوِ الْبَابَ. سَتُغَيِّرُ الصِّيَغَ وَتُلَاحِظُ سَبَبَ التَّغْيِيرِ.',
      'Choose a verb or a bāb. Change the forms and notice why they change.'),
    verbHint:bi('تَدْرِيبٌ عَلَى الصِّيَغِ وَالْمَعْنَى لِفِعْلٍ وَاحِدٍ.','A round covering the forms and changes of one verb.'),
    babHint:bi('أَسْئِلَةٌ مُتَنَوِّعَةٌ عَلَى أَفْعَالِ هَذَا الْبَابِ.','A varied set from verbs in this bāb.'),
    mistakes:bi('رَاجِعْ أَخْطَاءَكَ','Retry saved mistakes'),
    mistakesHint:bi('مَا أَخْطَأْتَ فِيهِ مِنْ جَوْلَاتِكَ؛ يُزَالُ مِنْ هَذِهِ الْقَائِمَةِ إِذَا أَجَبْتَ عَنْهُ صَحِيحًا.',
      'Questions missed in any Ṣarf round. A correct answer removes one from this list.'),
    emptyMistakes:bi('لَا أَخْطَاءَ مَحْفُوظَةً بَعْدُ.','No saved mistakes yet.'),
    choices:bi('خِيَارَاتُ التَّدْرِيبِ','Practice choices'),
    restart:bi('أَعِدِ الْجَوْلَةَ','Restart round'),
    from:bi('انْظُرْ إِلَى الصِّيغَةِ','Start here'),
    choose:bi('اِخْتَرْ إِجَابَةً وَاحِدَةً','Choose one answer'),
    correct:bi('أَحْسَنْتَ!','Correct'),
    incorrect:bi('لَاحِظِ الْفَرْقَ','Notice the difference'),
    correctChoice:bi('صَحِيحٌ','Correct'),
    yourChoice:bi('اِخْتِيَارُكَ','Your choice'),
    next:bi('السُّؤَالُ التَّالِي','Next question'),
    finish:bi('أَنْهِ الْجَوْلَةَ','Finish round'),
    complete:bi('أَكْمَلْتَ الْجَوْلَةَ','Round complete'),
    completeHint:bi('كُلُّ مَحَاوَلَةٍ تُسَاعِدُكَ عَلَى فَهْمِ الصِّيَغِ.','Each attempt helps you understand the patterns.'),
    missedRound:bi('أَعِدْ أَسْئِلَةَ هَذِهِ الْجَوْلَةِ الَّتِي أَخْطَأْتَ فِيهَا','Retry the questions missed in this round'),
    allRight:bi('لَمْ تُخْطِئْ فِي هَذِهِ الْجَوْلَةِ.','You answered every question correctly in this round.'),
    progress:bi('تَقَدُّمُ الْجَوْلَةِ','Round progress')
  };
  let language='en',mounted=false,state;
  try {state=core.normalize(JSON.parse(localStorage.getItem(core.storageKey)));}catch(_){state=core.fresh();}
  const english=()=>language==='en';
  const digits=value=>english()?String(value):String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  const arDigits=value=>String(value).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  function save(){try{localStorage.setItem(core.storageKey,JSON.stringify(state));}catch(_){}}
  const make=(tag,cls='',value)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value!==undefined)node.textContent=value;return node;};
  function ar(tag,value,cls=''){
    const node=make(tag,'arabic'+(cls?' '+cls:''),value);node.lang='ar';node.dir='rtl';return node;
  }
  function localized(tag,pair,cls=''){
    const node=make(tag,cls);node.append(ar('span',pair.ar,'sarf-ar'));
    if(english()&&pair.en){const en=make('span','sarf-en',pair.en);en.lang='en';en.dir='ltr';node.append(en);}
    return node;
  }
  function action(pair,handler,cls='secondary',id){
    const button=make('button',cls);button.type='button';if(id)button.id=id;
    button.append(localized('span',pair,'sarf-action-label'));
    button.addEventListener('click',handler);return button;
  }
  function localHeading(tag,pair,id,cls=''){
    const node=localized(tag,pair,cls);if(id){node.id=id;node.tabIndex=-1;}return node;
  }
  function move(focusId,scroll=true){
    const target=document.getElementById(focusId);
    if(!target)return;
    target.focus({preventScroll:true});
    if(scroll)target.scrollIntoView({block:'start',inline:'nearest'});
  }
  function commit(target,scroll=true){
    save();draw();if(target)move(target,scroll);
  }
  function setView(view,focusId){
    state.view=view;
    commit(focusId||((view==='learn')?'sarfLearnHeading':view==='round'?'sarfQuestion':'sarfSetupHeading'));
  }
  function pickVerb(id){
    const v=byVerb.get(id);if(!v)return;
    state.bab=v.bab;state.verb=id;state.view='learn';commit('sarfLearnHeading');
  }
  function tabs(){
    const row=make('div','sarf-tabs');row.setAttribute('role','group');
    row.setAttribute('aria-label',english()?copy.view.en:copy.view.ar);
    for(const [mode,pair] of [['learn',copy.learn],['practice',copy.practice]]){
      const selected=mode==='learn'?state.view==='learn':state.view!=='learn';
      const b=action(pair,()=>{if(!selected)setView(mode==='learn'?'learn':'setup',mode==='learn'?'sarfLearnMode':'sarfPracticeMode');},
        'sarf-tab',mode==='learn'?'sarfLearnMode':'sarfPracticeMode');
      b.setAttribute('aria-pressed',String(selected));row.append(b);
    }
    return row;
  }
  function pickerField(pair,id,optionGroups,onChange,current){
    const field=make('label','sarf-field');field.htmlFor=id;
    field.append(localized('span',pair,'sarf-field-label'));
    const select=make('select','sarf-select chapter-select');select.id=id;select.lang='ar';select.dir='rtl';
    const makeOptions=(parent,items)=>{for(const {id,label} of items){
      const option=make('option','',english()?label.ar+' — '+label.en:label.ar);
      option.value=id;parent.append(option);
    }};
    for(const g of optionGroups){
      if(g.title){const og=document.createElement('optgroup');og.label=english()?g.title.en:g.title.ar;makeOptions(og,g.items);select.append(og);}
      else makeOptions(select,g.items);
    }
    select.value=current;
    select.addEventListener('change',()=>onChange(select.value));
    // Keep the complete native menu; display the selected Arabic without truncating its gloss.
    const currentItem=optionGroups.flatMap(group=>group.items).find(option=>option.id===current);
    const display=ar('span',currentItem.label.ar,'sarf-choice-value');
    display.setAttribute('aria-hidden','true');
    field.append(display,select);return field;
  }
  function pickers(){
    const row=make('div','sarf-pickers');
    const groups=data.groups.map(g=>({title:g.title,items:data.babs.filter(b=>b.group===g.id).map(b=>({id:b.id,label:b.title}))}));
    row.append(pickerField(copy.bab,'sarfBab',groups,id=>{
      if(!byBab.has(id))return;
      state.bab=id;state.verb=babVerbs(id)[0].id;commit('sarfBab',false);
    },state.bab),pickerField(copy.verb,'sarfVerb',[{items:babVerbs(state.bab).map(v=>({id:v.id,label:bi(v.forms.past.ar,v.sense.en)}))}],id=>{
      if(byVerb.get(id)?.bab!==state.bab)return;
      state.verb=id;commit('sarfVerb',false);
    },state.verb));
    return row;
  }
  function rootLine(v){
    const wrapper=make('div','sarf-root');
    wrapper.append(localized('span',copy.root,'sarf-root-label'));
    const chips=make('span','sarf-radicals');
    chips.dir='rtl';chips.lang='ar';chips.setAttribute('aria-label',v.root.split('').join(' '));
    for(const radical of [...v.root]){const chip=ar('span',radical,'sarf-radical');chip.setAttribute('aria-hidden','true');chips.append(chip);}
    wrapper.append(chips);return wrapper;
  }
  function formTile(v,key,{large=false}={}){
    const form=v.forms[key],section=make('div','sarf-form-tile'+(large?' sarf-form-large':''));
    section.dataset.sarfForm=key;
    section.append(localized('span',role(v,key),'sarf-role'),ar('span',form.ar,'sarf-word'));
    if(english()){const en=make('span','sarf-gloss',form.en);en.lang='en';section.append(en);}
    return section;
  }
  function arrow(){const a=make('span','sarf-arrow',english()?'→':'←');a.setAttribute('aria-hidden','true');return a;}
  function compareTiles(v){
    const row=make('div','sarf-compare');
    row.append(formTile(v,'past',{large:true}),arrow(),formTile(v,'present',{large:true}));
    return row;
  }
  function note(pair,cls='sarf-note'){
    const p=localized('p',pair,cls);
    // Longer explanations are easier to read as short thoughts, especially
    // when fully vocalized. Preserve the exact text and sentence order.
    for(const span of p.children){
      const value=span.textContent;
      if(value.length<150)continue;
      const thoughts=value.split(/(?<=\.) (?=\S)/u);
      if(thoughts.length<2)continue;
      span.replaceChildren();
      thoughts.forEach((thought,i)=>{
        if(i)span.append(document.createTextNode(' '));
        span.append(make('span','sarf-thought',thought));
      });
    }
    return p;
  }
  function details(card,verb,fields){
    const disclosure=make('details','sarf-explanation');
    disclosure.append(localized('summary',copy.why));
    for(const k of fields){
      const block=make('div','sarf-explanation-row');
      block.append(localized('h4',role(verb,k),'sarf-mini-heading'),note(explain(verb,k)));
      disclosure.append(block);
    }
    card.append(disclosure);return card;
  }
  function formGroup(v,title,fields,{wide=false,hint,extra}={}){
    const card=make('section','sarf-group'+(wide?' sarf-group-wide':''));
    card.append(localHeading('h3',title,null,'sarf-group-title'));
    const tiles=make('div','sarf-tiles');
    for(const k of fields)tiles.append(formTile(v,k));
    card.append(tiles);if(hint)card.append(note(hint,'sarf-group-hint'));if(extra)card.append(extra);
    return details(card,v,fields);
  }
  function instructionContrast(v){
    const box=make('div','sarf-contrast');
    box.append(localized('h4',copy.contrast,'sarf-mini-heading'));
    const row=make('div','sarf-contrast-pair');
    for(const [label,word] of [[labels.statement,statement(v)],[labels.prohibition,v.forms.prohibition.ar]]){
      const item=make('div');
      item.append(localized('span',label,'sarf-role'),ar('span',word,'sarf-contrast-word'));row.append(item);
    }
    box.append(row,note(copy.contrastNote,'sarf-contrast-note'));
    if(v.notes.command)box.append(note(v.notes.command));
    return box;
  }
  function relatedWords(v){
    const list=make('details','sarf-extras');list.id='sarfRelated';
    list.append(localized('summary',copy.related,'sarf-extras-heading'),note(copy.relatedHint));
    const body=make('div','sarf-related-list');
    const arranged=[...data.related].sort((a,b)=>Number(b.verb===v.id)-Number(a.verb===v.id));
    for(const item of arranged){
      const entry=byVerb.get(item.verb),article=make('article','sarf-related-row');article.dataset.relatedVerb=item.verb;
      const content=make('div','sarf-related-content');
      content.append(localized('span',copy[item.kind],'sarf-role'));
      const word=make('div','sarf-related-word');
      word.append(ar('span',entry.forms.past.ar,'sarf-related-origin'),arrow(),ar('span',item.word.ar,'sarf-related-derived'));
      content.append(word);
      if(english())content.append(make('span','sarf-gloss',item.word.en));
      content.append(note(item.example,'sarf-related-example'));
      if(item.note)content.append(note(item.note,'sarf-related-note'));
      article.append(content,action(copy.seeVerb,()=>pickVerb(entry.id),'sarf-text-button'));
      body.append(article);
    }
    list.append(body);return list;
  }
  function begin(scope,ids=[]){
    const session=core.start(state,scope,Math.random,ids);
    if(!session)return;
    state.session=session;state.view='round';commit('sarfQuestion');
  }
  function resume(){if(!state.session)return;state.view='round';commit(core.completed(state.session)?'sarfCompleteHeading':state.session.responses.length>state.session.index?'sarfFeedbackHeading':'sarfQuestion');}
  function countLabel(n){
    const arabic=n===1?'سُؤَالٌ وَاحِدٌ':n===2?'سُؤَالَانِ':n<=10?arDigits(n)+' أَسْئِلَةٍ':arDigits(n)+' سُؤَالًا';
    return bi(arabic,n+' '+(n===1?'question':'questions'));
  }
  function renderLearn(){
    const v=byVerb.get(state.verb),b=byBab.get(state.bab);
    const page=make('div','sarf-learning');
    page.append(pickers());
    const hero=make('article','sarf-hero sarf-panel');
    const heading=localHeading('h2',copy.compare,'sarfLearnHeading','sarf-heading');
    hero.append(heading,compareTiles(v));
    const anatomy=make('div','sarf-anatomy');
    anatomy.append(rootLine(v));
    hero.append(anatomy,note(copy.personHe,'sarf-person'));
    const meta=make('div','sarf-meta');
    meta.append(localized('span',data.types[v.type],'sarf-badge'),localized('span',v.transitive?copy.trans:copy.intrans,'sarf-badge'));

    const sense=make('div','sarf-sense');
    sense.append(localized('span',copy.sense,'sarf-role'),localized('p',v.sense,'sarf-sense-value'));

    const patternRow=make('div','sarf-pattern');
    const patternPair=make('span','sarf-pattern-pair');
    patternPair.append(ar('span',b.stems.past),arrow(),ar('span',b.stems.present));
    patternRow.append(localized('span',copy.template,'sarf-role'),patternPair);
    anatomy.append(patternRow);
    hero.append(note(explain(v,'present'),'sarf-why-main'),sense,meta);
    if(v.notes.typeNote)hero.append(note(v.notes.typeNote));
    const buttons=make('div','sarf-actions');
    buttons.append(action(copy.verbRound,()=>begin('verb'),'primary','sarfPracticeVerb'),
      action(copy.babRound,()=>begin('bab'),'secondary','sarfPracticeBab'));
    if(state.session&&!core.completed(state.session))buttons.append(action(copy.resume,resume,'sarf-text-button','sarfLearnResume'));
    hero.append(buttons);page.append(hero);
    const family=make('section','sarf-family');
    family.append(localHeading('h2',copy.moreForms,null,'sarf-heading'));
    const grid=make('div','sarf-family-grid');
    grid.append(formGroup(v,b.quality?copy.eventQuality:copy.event,['masdar','actor'],
      {hint:b.quality?bi('هَذِهِ صِفَةٌ مُشَبَّهَةٌ لِلدَّلَالَةِ عَلَى الْخَصْلَةِ.','The adjective names the quality.'):null}),
      formGroup(v,copy.instructions,['command','prohibition'],{hint:copy.personYou,extra:instructionContrast(v)}));
    if(v.transitive)grid.append(formGroup(v,copy.passive,['passivePast','passivePresent','object'],{wide:true,hint:copy.passiveNote}));
    else {
      const box=make('div','sarf-no-passive');box.append(localized('span',copy.pause,'sarf-mini-heading'),note(copy.noPassive));
      grid.append(box);
    }
    if(v.notes.same){
      const box=make('div','sarf-same-note');box.append(localized('span',copy.pause,'sarf-mini-heading'),note(v.notes.same));
      grid.append(box);
    }
    family.append(grid);page.append(family,relatedWords(v));
    return page;
  }
  function scopedTitle(s,includeVerb=false){
    if(s.scope==='verb') {
      const v=byVerb.get(s.verb);
      return includeVerb?bi(v.forms.past.ar,v.sense.en):bi('فِعْلٌ وَاحِدٌ','One verb');
    }
    if(s.scope==='bab')return byBab.get(s.bab).title;
    return copy.mistakes;
  }
  function resumePanel(){
    if(!state.session)return null;
    const s=state.session,done=core.completed(s),sum=core.summary(s);
    const box=make('div','sarf-resume');
    const text=make('div');text.append(localized('p',done?copy.resultRound:copy.priorRound,'sarf-resume-kicker'),
      localized('p',scopedTitle(s,true),'sarf-resume-title'),
      localized('p',bi(`${arDigits(sum.answered)} / ${arDigits(s.queue.length)}`,`${sum.answered} of ${s.queue.length} answered`),'sarf-count'));
    box.append(text,action(done?copy.resultRound:copy.resume,resume,'secondary','sarfResume'));return box;
  }
  function scopeCard(title,description,count,handler,id){
    const button=make('button','sarf-scope-card');button.type='button';button.id=id;
    button.append(localized('span',title,'sarf-scope-title'),localized('span',description,'sarf-scope-copy'),localized('span',count,'sarf-scope-count'));
    button.addEventListener('click',handler);return button;
  }
  function renderSetup(){
    const page=make('section','sarf-setup');
    page.append(pickers());
    const card=make('div','sarf-panel');
    card.append(localHeading('h2',copy.setup,'sarfSetupHeading','sarf-heading'),note(copy.setupHint));
    const saved=resumePanel();if(saved)card.append(saved);
    const scopes=make('div','sarf-scopes');
    const v=byVerb.get(state.verb),b=byBab.get(state.bab);
    scopes.append(scopeCard(copy.verbRound,copy.verbHint,countLabel(questionsByVerb.get(v.id).length),()=>begin('verb'),'sarfStartVerb'),
      scopeCard(copy.babRound,copy.babHint,countLabel(Math.min(10,questionsByBab.get(b.id).length)),()=>begin('bab'),'sarfStartBab'));
    const missed=scopeCard(copy.mistakes,state.mistakes.length?copy.mistakesHint:copy.emptyMistakes,
      state.mistakes.length?countLabel(Math.min(core.maxRound,state.mistakes.length)):bi('٠','0'),()=>begin('review'),'sarfRetrySaved');
    missed.disabled=state.mistakes.length===0;
    scopes.append(missed);card.append(scopes);page.append(card);return page;
  }
  function restartRound(){
    if(!state.session)return;
    state.session=core.restart(state.session);state.view='round';commit('sarfQuestion');
  }
  function finish(s){
    const card=make('section','sarf-complete sarf-panel');
    const sum=core.summary(s);
    card.append(localHeading('h2',copy.complete,'sarfCompleteHeading','sarf-heading'),note(copy.completeHint));
    const metrics=make('div','sarf-metrics');
    const metricsItems=[
      {value:sum.right,label:bi('إِجَابَةٌ صَحِيحَةٌ','Correct')},
      {value:sum.missed.length,label:bi('لِلْمُرَاجَعَةِ','To review')},
      {value:s.queue.length,label:bi('مَجْمُوعُ الْأَسْئِلَةِ','Questions')}
    ];
    for(const item of metricsItems){
      const box=make('div','sarf-metric');box.append(make('strong','sarf-number',digits(item.value)),localized('span',item.label));metrics.append(box);
    }
    card.append(metrics);
    if(!sum.missed.length)card.append(note(copy.allRight,'sarf-positive-note'));
    const buttons=make('div','sarf-actions');
    if(sum.missed.length)buttons.append(action(copy.missedRound,()=>begin('retry',sum.missed),'primary','sarfRetryRound'));
    buttons.append(action(copy.restart,restartRound,sum.missed.length?'secondary':'primary','sarfRestart'),
      action(copy.choices,()=>setView('setup'),'secondary','sarfChoices'));
    card.append(buttons);return card;
  }
  function progress(s){
    const header=make('div','sarf-progress-head');
    const meter=make('progress','sarf-meter');
    meter.max=s.queue.length;meter.value=s.responses.length;
    meter.setAttribute('aria-label',english()?copy.progress.en:copy.progress.ar);
    const label=bi(`السُّؤَالُ ${arDigits(s.index+1)} مِنْ ${arDigits(s.queue.length)}`,`Question ${s.index+1} of ${s.queue.length}`);
    header.append(localized('span',label,'sarf-progress-label'),meter);
    return header;
  }
  function givenTile(item){
    const tile=make('div','sarf-given-tile');
    tile.append(localized('span',item.label,'sarf-role'),ar('strong',item.value.ar,'sarf-given-word'));
    if(english()&&item.value.en){const en=make('span','sarf-gloss',item.value.en);en.lang='en';tile.append(en);}
    return tile;
  }
  function choose(choice){
    if(!core.answer(state,choice))return;
    commit('sarfFeedbackHeading');
  }
  function next(){
    const s=state.session;
    if(!s||!core.next(s))return;
    commit(core.completed(s)?'sarfCompleteHeading':'sarfQuestion');
  }
  function answerFeedback(q,choice){
    const v=byVerb.get(q.verb),isCorrect=choice===q.answer,correct=q.choices.find(c=>c.id===q.answer);
    const panel=make('section','sarf-feedback'+(isCorrect?' sarf-feedback-right':' sarf-feedback-review'));
    panel.setAttribute('aria-labelledby','sarfFeedbackHeading');
    panel.append(localHeading('h3',isCorrect?copy.correct:copy.incorrect,'sarfFeedbackHeading','sarf-heading'));
    if(q.formAnswer){
      const line=make('div','sarf-feedback-word');
      line.append(ar('strong',correct.copy.ar,'sarf-word'));
      if(english())line.append(make('span','sarf-gloss',q.meaning));
      panel.append(line);
    }else panel.append(localized('p',correct.copy,'sarf-correct-meaning'));
    panel.append(note(q.why,'sarf-feedback-why'));
    const controls=make('div','sarf-actions');
    controls.append(action(state.session.index+1===state.session.queue.length?copy.finish:copy.next,next,'primary','sarfNext'),
      action(copy.seeVerb,()=>pickVerb(v.id),'secondary','sarfStudyQuestionVerb'));panel.append(controls);
    return panel;
  }
  function renderRound(){
    const s=state.session;if(!s)return renderSetup();if(core.completed(s))return finish(s);
    const q=bank.get(s.queue[s.index]),v=byVerb.get(q.verb),b=byBab.get(q.bab);
    const checked=s.responses.length>s.index,chosen=checked?s.responses[s.index]:null;
    const card=make('article','sarf-question-card sarf-panel');
    card.dataset.question=q.id;card.dataset.sarfBab=q.bab;
    // Don't reveal the template (or its name) while someone is identifying
    // the changes themselves. After an answer the pattern is a useful cue.
    const bar=make('div','sarf-question-bar');
    const shape=make('div','sarf-question-pattern');
    if(!checked){
      shape.append(localized('span',data.groups.find(g=>g.id===b.group).title,'sarf-role'));
    }else{
      shape.append(localized('span',b.title,'sarf-role'));
      shape.append(ar('span',b.stems.past+' · '+b.stems.present,'sarf-pattern-tag'));
    }
    bar.append(shape,action(copy.choices,()=>setView('setup'),'sarf-text-button','sarfChoices'),action(copy.restart,restartRound,'sarf-text-button','sarfRestart'));
    card.append(bar,progress(s),localHeading('h2',q.ask,'sarfQuestion','sarf-question-title'));
    if(!q.given.some(item=>item.key==='root'))card.append(rootLine(v));
    const givenRow=make('div','sarf-given');
    for(const item of q.given)givenRow.append(givenTile(item));
    card.append(givenRow);
    const field=make('fieldset','sarf-options');
    field.append(localized('legend',copy.choose,'sarf-role'));
    for(const opt of core.offered(q,s.seed)){
      const button=make('button','sarf-option');button.type='button';button.dataset.choice=opt.id;
      if(q.formAnswer)button.append(ar('span',opt.copy.ar,'sarf-option-word'));
      else button.append(localized('span',opt.copy,'sarf-option-description'));
      if(checked){
        button.disabled=true;
        if(opt.id===q.answer){button.classList.add('sarf-option-right');button.append(localized('span',copy.correctChoice,'sarf-option-status'));}
        else if(opt.id===chosen){button.classList.add('sarf-option-review');button.append(localized('span',copy.yourChoice,'sarf-option-status'));}
      }
      button.addEventListener('click',()=>choose(opt.id));
      field.append(button);
    }
    card.append(field);if(checked)card.append(answerFeedback(q,chosen));return card;
  }
  function draw(){
    pane.replaceChildren(tabs(),state.view==='learn'?renderLearn():state.view==='round'?renderRound():renderSetup());
    pane.dataset.sarfView=state.view;
  }
  window.MIFTAH_SARF_UI={render(lang){
    const nextLang=lang==='ar'?'ar':'en';
    if(mounted&&language===nextLang)return;
    const active=pane.contains(document.activeElement)?document.activeElement.id:'';
    language=nextLang;draw();mounted=true;
    if(active)move(active,false);
  }};
})();
