(() => {
  const {families,groups,items:curated,motifs} = window.MIFTAH_WARQAT_QUIZ_DATA;
  const {make,localized,studyProse,renderStudyEvidence,quizEvidence,caseProse,focusHeading} = window.MIFTAH_WARQAT_READER;
  const pane = document.getElementById('warqatQuizPane');
  const sources = new Map(window.MIFTAH_SHARH_EXAMPLES.map(card=>[card.id,card]));
  const evidenceById = new Map(curated.filter(item=>sources.has(item.id)).flatMap(item=>{
    const phases=quizEvidence(item);
    return phases ? [[item.id,phases]] : [];
  }));
  const items=curated.filter(item=>evidenceById.has(item.id)); // No saved or new round can draw an unsourced case.
  const bank = new Map(items.map(item=>[item.id,item]));
  const motifById = new Map(motifs.flatMap((ids,index)=>ids.map(id=>[id,index])));
  const motif = item => motifById.get(item.id) ?? item.id;
  const mixed = 'mixed';
  const limit = 8;
  const storageKey = 'miftah.warqat.quiz.v1';
  const bi = (ar,en) => ({ar,en});
  const copy = {
    title:bi('صَنِّفِ الْمِثَالَ','Classify the example'),
    intro:bi('اِقْرَأْ مِثَالًا مِنْ شَرْحِ الْحَطَّابِ مَعَ شَاهِدِهِ مِنَ الْقُرْآنِ أَوِ السُّنَّةِ، ثُمَّ اخْتَرْ مَا يُنَاسِبُ السُّؤَالَ. بَعْدَ التَّحَقُّقِ تَرَى السَّبَبَ.',
      'Read a case from al-Ḥaṭṭāb’s commentary with its Qurʾān or Sunnah evidence. Choose the classification that fits the question, then check why.'),
    mixed:bi('مَوْضُوعَاتٌ مُتَنَوِّعَةٌ','Mixed topics'),
    pick:bi('مَجْمُوعَةُ الْأَسْئِلَةِ','Question pool'),
    poolHint:bi('تَجْمَعُ الْمَوْضُوعَاتُ الْمُتَنَوِّعَةُ أَمْثِلَةً مِنْ أَبْوَابٍ مُخْتَلِفَةٍ. وَالْمَجْمُوعَةُ الْمُحَدَّدَةُ تَحْصُرُ الْأَسْئِلَةَ فِي مَوْضُوعَاتِهَا.',
      'Mixed draws examples from across the book. Choose a specific group to practice just those topics.'),
    empty:bi('لَا تُوجَدُ أَسْئِلَةٌ فِي هَذِهِ الْمَجْمُوعَةِ. اِخْتَرْ مَجْمُوعَةً أُخْرَى.','There are no questions in this pool. Choose another group.'),
    start:bi('اِبْدَأِ الِاخْتِبَارَ','Start quiz'),
    new:bi('اِبْدَأِ اخْتِبَارًا جَدِيدًا','Start a new quiz'),
    resume:bi('تَابِعِ الِاخْتِبَارَ','Resume quiz'),
    change:bi('اِخْتَرْ مَجْمُوعَةً أُخْرَى','Choose a question pool'),
    check:bi('تَحَقَّقْ مِنَ الْإِجَابَةِ','Check answer'),
    next:bi('الْمِثَالُ التَّالِي','Next example'),
    finish:bi('أَنْهِ الِاخْتِبَارَ','Finish quiz'),
    source:bi('اِقْرَأِ الْمِثَالَ فِي الشَّرْحِ','Open the example in the sharḥ'),
    right:bi('إِجَابَةٌ صَحِيحَةٌ','Correct'),
    correction:bi('الِاخْتِيَارُ الْأَدَقُّ','A closer fit'),
    why:bi('وَجْهُ الْمِثَالِ','Why it fits'),
    done:bi('أَكْمَلْتَ الِاخْتِبَارَ','You finished this quiz'),
    retry:bi('جَرِّبْ مِرَّةً أُخْرَى','Try another round')
  };
  const familyOk = family => typeof family === 'string' && (family === mixed ||
    (Object.hasOwn(families,family) && items.some(item=>groups[item.group].family===family)));
  const list = family => items.filter(item=>family === mixed || groups[item.group].family === family);
  const poolSize = family => new Set(list(family).map(motif)).size;
  const choiceOk = (item,choice) => Boolean(item && typeof choice === 'string' && Object.hasOwn(groups[item.group].choices,choice));
  const fresh = () => ({view:'setup',pool:mixed,round:null});
  function checkedId(quiz) {
    const round=quiz.round;
    return quiz.view==='round' && round?.checked && !round.done ? round.ids[round.index] : null;
  }

  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (saved?.v !== 1) return fresh();
      const pool = familyOk(saved.pool) ? saved.pool : mixed;
      const round = saved.round;
      if (!round || !familyOk(round.family) || !Array.isArray(round.ids) || round.ids.length < 1 || round.ids.length > limit ||
          !Number.isSafeInteger(round.seed) || round.seed < 0 || round.seed > 0xffffffff ||
          !Number.isInteger(round.index) || round.index < 0 || round.index >= round.ids.length) return {...fresh(),pool};
      const allowed = new Set(list(round.family).map(item=>item.id));
      if (round.ids.some(id=>!allowed.has(id)) ||
          new Set(round.ids.map(id=>motif(bank.get(id)))).size !== round.ids.length) return {...fresh(),pool};
      const choice = choiceOk(bank.get(round.ids[round.index]),round.choice) ? round.choice : '';
      const checked = round.checked === true && choice !== '';
      const done = checked && round.index === round.ids.length - 1 && round.done === true;
      const next={view:saved.view === 'round' ? 'round' : 'setup',pool,
        round:{family:round.family,ids:round.ids,seed:round.seed,index:round.index,choice,checked,done}};
      if (checkedId(next) && saved.sourceVisit?.id===checkedId(next)) next.sourceVisit=saved.sourceVisit;
      return next;
    } catch (_) {return fresh();}
  }

  let state = restore();
  let language;
  const en = () => language === 'en';
  const word = pair => en() ? pair.en : pair.ar;
  const name = family => family === mixed ? copy.mixed : families[family];
  const digits = n => en() ? String(n) : String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  const save = () => {try {sessionStorage.setItem(storageKey,JSON.stringify({v:1,...state}));} catch (_) {}};
  const act = (label,handler,kind='secondary',id) => {
    const button=make('button',kind,word(label));
    if(id) button.id=id;
    button.type='button';
    button.addEventListener('click',handler);
    return button;
  };
  const progress = round => bi(
    `الْمِثَالُ ${digits(round.index+1)} مِنْ ${digits(round.ids.length)}`,
    `Example ${round.index+1} of ${round.ids.length}`);

  function shuffle(source, rand = Math.random) {
    const out = [...source];
    for (let i = out.length-1; i>0; i--) {
      const j = Math.floor(rand()*(i+1));
      [out[i],out[j]] = [out[j],out[i]];
    }
    return out;
  }

  function draw(family) {
    const pool = shuffle(list(family));
    const picked = [];
    const seen = new Set();
    const add = item => {
      if (!item || picked.length === limit || seen.has(motif(item))) return;
      picked.push(item.id);
      seen.add(motif(item));
    };
    if (family === mixed) {
      // Make a named-principle example easy to try. The remainder of a mixed
      // round starts with one draw per broad family and then fills at random.
      add(pool.find(item=>groups[item.group].namedMethod && evidenceById.has(item.id)));
      for (const key of shuffle(Object.keys(families))) {
        if (picked.some(id=>groups[bank.get(id).group].family === key)) continue;
        add(pool.find(item=>groups[item.group].family === key && !seen.has(motif(item))));
      }
    }
    for (const item of pool) add(item);
    return picked;
  }

  function answers(item,seed) {
    let n = seed;
    for (const ch of item.id) n = Math.imul(n ^ ch.charCodeAt(0),0x01000193);
    return shuffle(Object.entries(groups[item.group].choices),()=>{
      n = (Math.imul(n,1664525) + 1013904223) >>> 0;
      return n / 2**32;
    });
  }

  function start(family) {
    const ids = draw(family);
    if (!ids.length) return;
    state = {view:'round',pool:family,round:{family,ids,seed:Math.floor(Math.random()*2**32),index:0,choice:'',checked:false,done:false}};
    save();
    renderView(true);
  }

  function setup(focus) {
    const card = make('section','warqat-quiz-card warqat-quiz-setup');
    const heading = localized('h2',copy.title,en());
    card.append(heading,studyProse(copy.intro,en()));
    if (state.round && !state.round.done) {
      const resume = make('div','warqat-quiz-resume');
      const hint = progress(state.round);
      resume.append(localized('p',bi(
        `${hint.ar} · ${name(state.round.family).ar}`,`${hint.en} · ${name(state.round.family).en}`),en()),
        act(copy.resume,()=>{
          state.view='round';
          save();
          renderView(true);
        },'secondary','warqatQuizResume'));
      card.append(resume);
    }
    const label = make('label','picker-field warqat-quiz-pool');
    label.htmlFor = 'warqatQuizPool';
    label.append(localized('span',copy.pick,en()));
    const picker = make('select','chapter-select');
    picker.id = 'warqatQuizPool';
    picker.lang = language;
    picker.setAttribute('aria-describedby','warqatQuizPoolHint warqatQuizPoolCount');
    for (const family of [mixed,...Object.keys(families).filter(familyOk)]) {
      const option = make('option','',word(name(family)));
      option.value=family;
      picker.append(option);
    }
    picker.value=state.pool;
    label.append(picker);
    const hint = localized('p',copy.poolHint,en(),'warqat-quiz-note');
    hint.id = 'warqatQuizPoolHint';
    const summary = make('div','warqat-quiz-pool-summary');
    summary.id = 'warqatQuizPoolCount';
    summary.setAttribute('role','status');
    const begin = act(state.round && !state.round.done ? copy.new : copy.start,()=>start(picker.value),'primary','warqatQuizStart');
    const update = () => {
      const count = Math.min(limit,poolSize(picker.value));
      begin.disabled = count === 0;
      const countText = count === 1 ? bi('مِثَالٌ وَاحِدٌ فِي هَذِهِ الْجَوْلَةِ.','One example in this round.')
        : count === 2 ? bi('مِثَالَانِ فِي هَذِهِ الْجَوْلَةِ.','Two examples in this round.')
        : bi(`${digits(count)} أَمْثِلَةٍ فِي كُلِّ جَوْلَةٍ مِنْ هَذِهِ الْمَجْمُوعَةِ.`,`${count} examples per round from this pool.`);
      summary.replaceChildren(localized('p',count ? countText : copy.empty,en(),'warqat-quiz-note'));
    };
    picker.addEventListener('change',()=>{
      state.pool=picker.value;
      save();
      update();
    });
    update();
    card.append(label,hint,summary,begin);
    pane.replaceChildren(card);
    if(focus) focusHeading(heading);
  }

  function goSetup() {
    state.view='setup';
    delete state.sourceVisit;
    save();
    renderView(true);
  }

  function roundDone(round,focus) {
    const card = make('section','warqat-quiz-card warqat-quiz-setup');
    const heading = localized('h2',copy.done,en());
    const recap=bi(`رَاجَعْتَ أَمْثِلَةَ الْجَوْلَةِ كُلَّهَا. يُمْكِنُكَ أَنْ تُجَرِّبَ جَوْلَةً أُخْرَى أَوْ تَخْتَارَ مَجْمُوعَةً مُخْتَلِفَةً.`,
      'You reviewed every example in this round. Try another round or choose a different pool.');
    const controls = make('div','warqat-quiz-actions');
    controls.append(act(copy.retry,()=>start(round.family),'primary','warqatQuizRetry'),act(copy.change,goSetup));
    card.append(heading,studyProse(recap,en()),controls);
    pane.replaceChildren(card);
    if(focus) focusHeading(heading);
  }

  function showPrompt(round,focus) {
    const item = bank.get(round.ids[round.index]);
    const original = sources.get(item.id);
    const group = groups[item.group];
    const evidenceGroups = evidenceById.get(item.id);
    const card = make('article','warqat-quiz-card');
    const bar = make('div','warqat-quiz-status');
    const heading = localized('h2',progress(round),en(),'warqat-quiz-progress');
    heading.id = 'warqatQuizProgress';
    bar.append(heading,act(copy.change,goSetup,'back-link'));
    card.append(bar);
    const evidence = make('div','warqat-quiz-evidence');
    evidence.append(...renderStudyEvidence(evidenceGroups.before,en(),{neutral:item.neutralReport}));
    evidence.append(item.frame ? studyProse(item.frame,en()) : caseProse(original,en()));
    card.append(evidence);

    const form = make('form','warqat-quiz-choices');
    const fieldset=make('fieldset');
    const legend=localized('legend',group.ask,en());
    const check=make('button','primary',word(copy.check));
    check.type='submit';
    check.id='warqatQuizCheck';
    check.disabled=!round.choice;
    fieldset.append(legend);
    for (const [val,label] of answers(item,round.seed)) {
      const row=make('label','warqat-quiz-option');
      const input=make('input');
      input.type='radio';
      input.name='warqat-quiz-choice';
      input.value=val;
      input.checked=val===round.choice;
      input.disabled=round.checked;
      input.addEventListener('change',()=>{
        round.choice=val;
        check.disabled=false;
        save();
      });
      if(round.checked && item.answer===val) row.classList.add('answer-match');
      else if(round.checked && round.choice===val) row.classList.add('answer-selected');
      row.append(input,localized('span',label,en(),'warqat-quiz-option-copy'));
      fieldset.append(row);
    }
    form.append(fieldset);
    if (!round.checked) form.append(check);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(round.checked || !choiceOk(item,round.choice)) return;
      round.checked=true;
      save();
      renderView();
      focusHeading(document.getElementById('warqatQuizFeedbackHeading'));
    });
    card.append(form);
    if (round.checked) {
      const feedback=make('section','warqat-quiz-feedback');
      const result=localized('h3',round.choice===item.answer?copy.right:copy.correction,en());
      result.id='warqatQuizFeedbackHeading';
      result.tabIndex=-1;
      result.classList.add('warqat-jump-target');
      result.setAttribute('aria-describedby','warqatQuizFeedbackAnswer');
      const answer=localized('p',group.choices[item.answer],en(),'warqat-quiz-answer');
      answer.id='warqatQuizFeedbackAnswer';
      const printed=original.through ? `${digits(original.printed)}–${digits(original.through)}` : digits(original.printed);
      const credit=make('p','warqat-ref',en()? `Al-Ḥaṭṭāb’s Sharḥ ${original.through?'pp.':'p.'} ` : 'شَرْحُ الْحَطَّابِ، ص ');
      const page=make('bdi','',printed);
      page.dir='ltr';
      credit.append(page);
      const exactWhy=item.why ?? original.takeaway;
      feedback.append(result,answer,...renderStudyEvidence(evidenceGroups.after,en()),
        localized('h4',copy.why,en()),studyProse(exactWhy,en()),credit);
      const controls=make('div','warqat-quiz-actions');
      const last=round.index===round.ids.length-1;
      controls.append(act(last?copy.finish:copy.next,()=>{
        if (last) round.done=true;
        else {
          round.index++;
          round.choice='';
          round.checked=false;
        }
        save();
        renderView(true);
      },'primary','warqatQuizNext'),act(copy.source,()=>{
        pane.dispatchEvent(new CustomEvent('warqat-quiz-source',{detail:item.id}));
      },'secondary','warqatQuizSource'));
      feedback.append(controls);
      card.append(feedback);
    }
    pane.replaceChildren(card);
    if (focus) focusHeading(heading);
  }

  function renderView(focus=false) {
    if (state.view!=='round' || !state.round) setup(focus);
    else if (state.round.done) roundDone(state.round,focus);
    else showPrompt(state.round,focus);
  }

  function sourceVisit() {
    return checkedId(state) && state.sourceVisit?.id===checkedId(state) ? state.sourceVisit : null;
  }

  window.MIFTAH_WARQAT_QUIZ = {
    render(lang) {
      if (language===lang) return;
      language=lang;
      renderView();
    },
    startSourceVisit(id,origin) {
      if (!id || id!==checkedId(state)) return null;
      state.sourceVisit={id,origin};
      save();
      return sourceVisit();
    },
    sourceVisit,
    clearSourceVisit() {
      if(!state.sourceVisit) return;
      delete state.sourceVisit;
      save();
    }
  };
})();
