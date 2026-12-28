(() => {
  const book = window.MIFTAH_WARQAT;
  const panel = document.getElementById('warqatTopicPanel');
  const controls = document.getElementById('warqatTopicControls');
  const topic = document.getElementById('warqatTopic');
  const modes = document.querySelectorAll('[data-warqat-mode]');
  const topicsById = new Map(book.sections.map(section => [section.id, section]));
  const sharhByTopic = new Map();
  const sharhById = new Map();
  const currentSharhExample = new Map();
  const currentExampleSource = new Map();
  const currentBrief = new Map();
  const currentStudyNote = new Map();
  const studyTopics = new Map();
  const studyCards = new Map();
  for (const item of window.MIFTAH_SHARH_EXAMPLES ?? []) {
    sharhById.set(item.id, item);
    if (!sharhByTopic.has(item.topic)) sharhByTopic.set(item.topic, []);
    sharhByTopic.get(item.topic).push(item);
  }
  const topicKey = 'miftah.warqat.topic.v1';
  let selected = book.sections[0];
  // Preferences and exercise progress in Naḥw use their own storage.
  try { selected = topicsById.get(localStorage.getItem(topicKey)) || selected; } catch (_) {}
  let memorizing = false;
  let currentLanguage;
  let quizVisit;
  const fromQuiz = document.getElementById('warqatReaderQuizBack');
  const comparisonSelections = new Map();

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function arabic(tag, text, className = '') {
    const node = make(tag, ['arabic', className].filter(Boolean).join(' '), text);
    node.lang = 'ar';
    node.dir = 'rtl';
    return node;
  }

  function localized(tag, pair, english, className = '') {
    const node = make(tag, className);
    node.append(arabic('span', pair.ar));
    if (english) {
      const translation = make('span', 'warqat-en', pair.en);
      translation.lang = 'en';
      translation.dir = 'ltr';
      node.append(translation);
    }
    return node;
  }

  function pageReference(section, english) {
    const reference = make('p', 'warqat-ref');
    reference.lang = english ? 'en' : 'ar';
    reference.dir = english ? 'ltr' : 'rtl';
    const appendPages = (en, ar, pages) => {
      const printed = String(pages.printed);
      const digits = english ? printed : printed.replace(/\d/g, digit => '٠١٢٣٤٥٦٧٨٩'[digit]);
      const range = make('bdi', '', digits);
      range.dir = 'ltr';
      reference.append(english ? `${en} ${printed.includes('–') ? 'pp.' : 'p.'} ` : `${ar} ص `, range);
    };
    appendPages('Matn', 'الْمَتْنُ', section.matn);
    reference.append(' · ');
    appendPages('Sharḥ', 'الشَّرْحُ', section.sharh);
    return reference;
  }

  const matn = {ar: 'الْمَتْنُ', en: 'Matn'};
  const explanation = {ar: 'شَرْحٌ مُخْتَصَرٌ', en: 'Brief explanation'};
  const example = {ar: 'مِثَالٌ مَشْرُوحٌ', en: 'Worked example'};
  const examples = {ar: 'الْأَمْثِلَةُ', en: 'Examples'};
  const variants = {ar: 'فُرُوقُ الْأَلْفَاظِ وَالتَّرْتِيبِ', en: 'Textual and ordering differences'};
  const whyLabel = {ar: 'وَجْهُ الْمِثَالِ', en: 'Why this illustrates the rule'};
  const studyNotes = {ar:'مُلَاحَظَاتٌ دِرَاسِيَّةٌ',en:'Study Notes'};
  // Safe defaults also let an older entry page open the reader during cache
  // turnover; the current entry page always loads the complete versioned set.
  const witnesses = window.MIFTAH_WARQAT_WITNESSES ?? {sharh:{},brief:{}};
  const verified = window.MIFTAH_WARQAT_VERIFIED_EXAMPLES ?? {sharh:{},brief:{},contextOnlySharh:[],quizMinimum:{}};
  const contextOnly = new Set(verified.contextOnlySharh);

  // Only the study display receives these reading marks. The source strings and
  // the Matn/Memorize and Qurʾān/ḥadīth renderers stay verbatim.
  const inlineReading = new Map([
    ['الفاسد', 'الْفَاسِدُ'],
    ['الباطل', 'الْبَاطِلُ'],
    ['على خلاف ما هو به', 'عَلَى خِلَافِ مَا هُوَ بِهِ'],
    ['على خلاف ما هو عليه', 'عَلَى خِلَافِ مَا هُوَ عَلَيْهِ'],
    ['ما لم يقع', 'مَا لَمْ يَقَعْ'],
    ['الفكر في حال المنظور فيه', 'الْفِكْرُ فِي حَالِ الْمَنْظُورِ فِيهِ'],
    ['المؤوَّل', 'الْمُؤَوَّلُ'],
    ['التعارض', 'التَّعَارُضُ'],
    ['قام زيد', 'قَامَ زَيْدٌ'],
    ['لا تقم', 'لَا تَقُمْ'],
    ['وإذا فعله المأمور يخرج عن العهدة', 'وَإِذَا فَعَلَهُ الْمَأْمُورُ يَخْرُجُ عَنِ الْعُهْدَةِ'],
    ['من غير حصر', 'مِنْ غَيْرِ حَصْرٍ'],
    ['ما قام إلا زيدًا أحدٌ', 'مَا قَامَ إِلَّا زَيْدًا أَحَدٌ'],
    ['ولا يجوز نسخ الكتاب بالسنة', 'وَلَا يَجُوزُ نَسْخُ الْكِتَابِ بِالسُّنَّةِ'],
    ['هذه', 'هَذِهِ'],
    ['ورقات', 'وَرَقَاتٌ'],
    ['أصول', 'أُصُولٌ'],
    ['أصول الفقه', 'أُصُولُ الْفِقْهِ'],
    ['الأصل هو المحتاج إليه', 'الْأَصْلُ هُوَ الْمُحْتَاجُ إِلَيْهِ'],
    ['الأصل ما منه الشيء', 'الْأَصْلُ مَا مِنْهُ الشَّيْءُ'],
    ['لا أدري', 'لَا أَدْرِي'],
    ['فلان يعلم النحو', 'فُلَانٌ يَعْلَمُ النَّحْوَ'],
    ['أو بالتواتر', 'أَوْ بِالتَّوَاتُرِ'],
    ['اسْكُنْ', 'اُسْكُنْ'],
    ['ليت غدًا يجيء', 'لَيْتَ غَدًا يَجِيءُ'],
    ['الإنسان', 'الْإِنْسَانَ'],
    ['المشركين', 'الْمُشْرِكِينَ'],
    ['لا رجلَ في الدار', 'لَا رَجُلَ فِي الدَّارِ'],
    ['لا رجلٌ في الدار', 'لَا رَجُلٌ فِي الدَّارِ'],
    ['قام القوم إلا حمارًا', 'قَامَ الْقَوْمُ إِلَّا حِمَارًا'],
    ['إلى قوله تعالى', 'إِلَى قَوْلِهِ تَعَالَى'],
    ['يرث', 'يَرِثُ'],
    ['لا يقبل الله', 'لَا يَقْبَلُ اللَّهُ'],
    ['كنت نهيتكم', 'كُنْتُ نَهَيْتُكُمْ'],
    ['نهيتكم', 'نَهَيْتُكُمْ'],
    ['والقصد التمثيل', 'وَالْقَصْدُ التَّمْثِيلُ'],
    ['وقيل', 'وَقِيلَ'],
    ['حدّثني', 'حَدَّثَنِي'],
    ['أخبرني', 'أَخْبَرَنِي'],
    ['حدّثني قراءةً عليه', 'حَدَّثَنِي قِرَاءَةً عَلَيْهِ'],
    ['أجازني', 'أَجَازَنِي'],
    ['أخبرني إجازةً', 'أَخْبَرَنِي إِجَازَةً'],
    ['الملحدين', 'الْمُلْحِدِينَ'],
    ['فأصاب', 'فَأَصَابَ'],
    ['ثم أصاب', 'ثُمَّ أَصَابَ'],
  ]);
  const cardReading = new Map([
    ['s053-request', ['قُمْ. لا تَقُمْ.', 'قُمْ. لَا تَقُمْ.']],
    ['s054-report', ['جاء زيد. ما جاء زيد.', 'جَاءَ زَيْدٌ. مَا جَاءَ زَيْدٌ.']],
    ['s054-question', ['هل قام زيد؟', 'هَلْ قَامَ زَيْدٌ؟']],
    ['s054-wish', ['ليت الشباب يعود يومًا', 'لَيْتَ الشَّبَابَ يَعُودُ يَوْمًا']],
    ['s054-offer', ['ألا تنزل عندنا؟', 'أَلَا تَنْزِلُ عِنْدَنَا؟']],
    ['s054-oath', ['والله لأفعلنّ كذا.', 'وَاللَّهِ لَأَفْعَلَنَّ كَذَا.']],
    ['s056-mithl', ['مِثْلُكَ لا يَفْعَلُ كَذَا.', 'مِثْلُكَ لَا يَفْعَلُ كَذَا.']],
    ['s057-brother', ['ليس لأخي زيدٍ أخٌ.', 'لَيْسَ لِأَخِي زَيْدٍ أَخٌ.']],
    ['s061-imperative', ['اضرب، وأكرم، واستخرج.', 'اِضْرِبْ، وَأَكْرِمْ، وَاسْتَخْرِجْ.']],
    ['s072-time-place', ['أين تجلس أجلس؛ ومتى تقم أقم.', 'أَيْنَ تَجْلِسْ أَجْلِسْ؛ وَمَتَى تَقُمْ أَقُمْ.']],
    ['s075-bounded', ['رجل، ورجلان، وثلاثة رجال.', 'رَجُلٌ، وَرَجُلَانِ، وَثَلَاثَةُ رِجَالٍ.']],
    ['s076-connected', ['قام القوم إلا زيدًا؛ أكرم بني تميم إن جاءوك؛ أكرم بني تميم الفقهاء.', 'قَامَ الْقَوْمُ إِلَّا زَيْدًا؛ أَكْرِمْ بَنِي تَمِيمٍ إِنْ جَاءُوكَ؛ أَكْرِمْ بَنِي تَمِيمٍ الْفُقَهَاءَ.']],
    ['s078-front', ['ما قام إلا زيدًا أحدٌ.', 'مَا قَامَ إِلَّا زَيْدًا أَحَدٌ.']],
    ['s114-mursal', ['قال رسول الله ﷺ', 'قَالَ رَسُولُ اللَّهِ ﷺ']],
  ]);

  function studyArabic(text, excerpt) {
    const original = text;
    if (excerpt) text = text.replace(excerpt[0], excerpt[1]);
    text = text.replace(/«([^»]+)»/gu, (match, span) =>
      inlineReading.has(span) ? `«${inlineReading.get(span)}»` : match);
    return {text, hasReadingMarks: text !== original};
  }

  function studyProse(pair, english, excerpt) {
    const {text, hasReadingMarks} = studyArabic(pair.ar, excerpt);
    const node = localized('p', {...pair, ar: text}, english, 'warqat-prose');
    // Space long explanations at sentence breaks without changing their text.
    for (const span of node.children) {
      const original = span.textContent;
      if (original.length < 145) continue;
      const boundary = span.lang === 'ar' ? /(?<=[.!؟]) (?!\d)/u : /(?<=[!?]|\p{L}{3}\.) (?=\p{Lu})/u;
      const chunks = original.split(boundary);
      if (chunks.length < 2) continue;
      span.replaceChildren(...chunks.flatMap((chunk, i) => [
        ...(i ? [' '] : []), make('span', 'warqat-sentence', chunk)
      ]));
    }
    if (hasReadingMarks) node.append(arabic('small', 'ضَبْطٌ تَعْلِيمِيٌّ لِلْمَنْقُولِ', 'warqat-reading-mark'));
    return node;
  }

  function notes(title, items, english, className) {
    const group = make('section', className);
    group.append(localized('h3', title, english));
    for (const item of items) {
      const block = make('div', 'warqat-note');
      block.append(studyProse(item, english));
      group.append(block);
    }
    return group;
  }

  // Citation labels are inflected for the display, never written back to the records.
  const surahNames = {
    'البقرة':'الْبَقَرَةِ', 'الأنعام':'الْأَنْعَامِ', 'الإسراء':'الْإِسْرَاءِ',
    'الشورى':'الشُّورَى', 'يوسف':'يُوسُفَ', 'الكهف':'الْكَهْفِ',
    'الطلاق':'الطَّلَاقِ', 'الحج':'الْحَجِّ', 'النور':'النُّورِ',
    'المائدة':'الْمَائِدَةِ', 'المدثر':'الْمُدَّثِّرِ', 'فصلت':'فُصِّلَتْ',
    'الطور':'الطُّورِ', 'الأعراف':'الْأَعْرَافِ', 'العصر':'الْعَصْرِ',
    'التوبة':'التَّوْبَةِ', 'النساء':'النِّسَاءِ', 'الذاريات':'الذَّارِيَاتِ',
    'الأحزاب':'الْأَحْزَابِ', 'الجمعة':'الْجُمُعَةِ', 'المجادلة':'الْمُجَادَلَةِ',
    'الأنفال':'الْأَنْفَالِ', 'المؤمنون':'الْمُؤْمِنُونَ', 'يونس':'يُونُسَ', 'النجم':'النَّجْمِ',
    'العلق':'الْعَلَقِ', 'إبراهيم':'إِبْرَاهِيمَ', 'الإخلاص':'الْإِخْلَاصِ', 'القصص':'الْقَصَصِ',
    'طه':'طَهَ', 'النبأ':'النَّبَإِ', 'الحجر':'الْحِجْرِ', 'الزمر':'الزُّمَرِ', 'آل عمران':'آلِ عِمْرَانَ'
  };
  const narratorNames = {
    'سلمة بن الأكوع':'سَلَمَةَ بْنِ الْأَكْوَعِ',
    'ابن عباس':'ابْنِ عَبَّاسٍ',
    'عبد الله بن عمر عن بلال':'عَبْدُ اللَّهِ بْنُ عُمَرَ عَنْ بِلَالٍ',
    'عبد الله بن عمر':'عَبْدُ اللَّهِ بْنُ عُمَرَ',
    'خالد بن الوليد':'خَالِدُ بْنُ الْوَلِيدِ'
  };

  function evidenceReference(source, english, neutral = false) {
    const isQuran = source.kind === 'quran';
    const number = String(source.ayah ?? source.number);
    const digits = isQuran ? number.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : number;
    const collections = {
      muslim: {en: 'Ṣaḥīḥ Muslim', ar: 'صَحِيحُ مُسْلِمٍ'},
      bukhari: {en: 'Ṣaḥīḥ al-Bukhārī', ar: 'صَحِيحُ الْبُخَارِيِّ'},
      abudawud: {en: 'Sunan Abī Dāwūd', ar: 'سُنَنُ أَبِي دَاوُدَ'},
      tirmidhi: {en: 'Jāmiʿ al-Tirmidhī', ar: 'جَامِعُ التِّرْمِذِيِّ'},
      ibnmajah: {en: 'Sunan Ibn Mājah', ar: 'سُنَنُ ابْنِ مَاجَهْ'}
    };
    const collection = collections[source.collection]?.[english ? 'en' : 'ar'];
    let label;
    if (isQuran) label = `سُورَةُ ${surahNames[source.surah] ?? source.surah}، `;
    else if (source.narrator) {
      const attribution = {
        companion: {en:'Companion report', ar:'أَثَرُ'},
        'prophetic-act': {en:'Prophetic act', ar:'فِعْلٌ نَبَوِيٌّ'},
        'prophetic-approval': {en:'Prophetic tacit approval', ar:'إِقْرَارٌ نَبَوِيٌّ'},
        'prophetic-confirmation': {en:'Prophetic confirmation by word', ar:'إِقْرَارٌ نَبَوِيٌّ بِالْقَوْلِ'},
        prophetic: {en:'Prophetic report', ar:'حَدِيثٌ نَبَوِيٌّ'},
        'historical-report': {en:'Account of the incident', ar:'خَبَرٌ عَنِ الْوَاقِعَةِ'}
      }[source.kind];
      if (neutral) label = english ? `${collection} · ${source.narrator.en} `
        : `${collection} · ${narratorNames[source.narrator.ar] ?? source.narrator.ar} · `;
      else label = english ? `${attribution.en}: ${source.narrator.en} · ${collection} `
        : `${attribution.ar}${source.kind === 'companion' ? '' : ':'} ${narratorNames[source.narrator.ar] ?? source.narrator.ar} · ${collection} `;
    }
    else label = english ? `Prophetic hadith · ${collection} ` : `حَدِيثٌ نَبَوِيٌّ · ${collection} `;
    const link = make('a', 'warqat-evidence-ref', label);
    link.href = source.url;
    link.lang = isQuran || !english ? 'ar' : 'en';
    link.dir = link.lang === 'ar' ? 'rtl' : 'ltr';
    const numberSpan = make('bdi', '', digits);
    numberSpan.dir = 'ltr';
    link.append(numberSpan);
    return link;
  }

  const testimonyRoute='https://sunnah.com/bukhari:2651';
  const harmRoute='https://sunnah.com/ibnmajah:2340';
  const linkedPrimary=source=>source.provenance==='linked-route' || source.url===testimonyRoute;
  const quotationNotes = {
    [testimonyRoute]:{
      ar:'لَفْظُ الشَّرْحِ: «يَشْهَدُونَ قَبْلَ أَنْ يُسْتَشْهَدُوا». وَاللَّفْظُ الْمَعْرُوضُ أَعْلَاهُ مِنْ طَرِيقِ الْبُخَارِيِّ الْمَرْبُوطِ.',
      en:'The Sharḥ says “they testify before being called as witnesses.” The wording shown above is from the linked Bukhārī route.'
    },
    [harmRoute]:{
      ar:'تُضَعِّفُ دَارُ السَّلَامِ هَذَا الطَّرِيقَ (ابْنُ مَاجَهْ ٢٣٤٠). وَحَسَّنَ النَّوَوِيُّ الْحَدِيثَ بِمَجْمُوعِ طُرُقِهِ؛ فَبَعْضُهَا يُقَوِّي بَعْضًا.',
      en:'Darussalam grades this particular route (Ibn Mājah 2340) weak. Al-Nawawī calls the report ḥasan because its routes strengthen one another.'
    }
  };

  function evidenceQuote(source, english, neutral = false) {
    const verse = source.kind === 'quran';
    const quote = make('blockquote', 'warqat-evidence');
    quote.dir = 'rtl';
    quote.append(arabic('p', verse ? `﴿${source.ar}﴾` : `«${source.ar}»`,
      verse ? 'warqat-evidence-text quran-quote' : 'warqat-evidence-text'),
      evidenceReference(source, english, neutral));
    if (Object.hasOwn(quotationNotes,source.url)) {
      const footer=localized('footer',quotationNotes[source.url],english,'warqat-quotation-note');
      if(source.url===harmRoute) {
        const link=make('a','warqat-evidence-ref',english?'Al-Nawawī’s Forty Hadith, no. 32':'الْأَرْبَعُونَ النَّوَوِيَّةُ، ٣٢');
        link.href='https://sunnah.com/nawawi40:32';
        link.lang=english?'en':'ar';
        link.dir=english?'ltr':'rtl';
        footer.append(link);
      }
      quote.append(footer);
    }
    return quote;
  }

  function renderSource(source, english) {
    return source.ar ? evidenceQuote(source, english) : evidenceReference(source, english);
  }

  function evidenceStep(item, english) {
    const block = make('div', 'warqat-guided-step');
    if (item.title) block.append(localized('h4', item.title, english));
    if (item.quote) block.append(evidenceQuote(item.quote, english));
    if (item.note) block.append(studyProse(item.note, english));
    if (item.report) block.append(renderSource(item.report, english));
    return block;
  }

  function evidenceGroup(steps, title, english, provenance) {
    const group = make('div', 'warqat-evidence-group');
    if (provenance) group.dataset.evidenceProvenance = provenance;
    group.append(localized('p', title, english, 'warqat-evidence-label'));
    for (const step of steps) group.append(evidenceStep(step, english));
    return group;
  }

  function supportingEvidence(config, english) {
    if (!config) return null;
    const steps = config.steps ?? (config.from ?? []).flatMap(id =>
      (sharhById.get(id)?.quotes ?? []).map(quote => ({quote})));
    const title = config.editorial
      ? {ar:'شَوَاهِدُ الْحَاشِيَةِ وَأَثَرٌ يُوَضِّحُ التَّغْيِيرَ',en:'Verses cited in the edition’s note, with a Companion report'}
      : {ar:'شَوَاهِدُ أَضَافَهَا التَّطْبِيقُ لِتَوْضِيحِ الْمِثَالِ',en:'Supporting evidence added by the app'};
    return steps.length ? evidenceGroup(steps, title, english, config.editorial ? 'editorial-and-app' : 'app') : null;
  }

  // Use the same evidence objects in the new surfaces; omit explanatory notes
  // here because they can disclose the classification. Provenance stays visible.
  function cardEvidence(id) {
    const item = sharhById.get(id);
    if (!item) return [];
    const record = book.readingEvidence?.sharh[id];
    const supplemental = witnesses.sharh[id];
    const groups = [];
    const put = (key, ar, en, sources) => {
      if (sources.length) groups.push({key,label:{ar,en},sources});
    };
    const support = () => {
      if (record?.from) put('cross-reference','النُّصُوصُ الَّتِي أَحَالَ إِلَيْهَا الْحَطَّابُ','Texts from the case al-Ḥaṭṭāb refers back to',
        record.from.flatMap(from => sharhById.get(from)?.quotes ?? []));
      if (record?.editorial) {
        put('editorial','آيَاتٌ تُذْكَرُ فِي حَاشِيَةِ الطَّبْعَةِ','Verses cited in the edition’s note',record.steps.flatMap(({quote})=>quote ? [quote] : []));
        put('app','أَثَرٌ أَضَافَهُ التَّطْبِيقُ لِلتَّوْضِيحِ','Companion report added by the app for context',record.steps.flatMap(({report})=>report ? [report] : []));
      } else if (record?.steps) put('app','شَوَاهِدُ أَضَافَهَا التَّطْبِيقُ لِلتَّوْضِيحِ','Supporting evidence added by the app',
        record.steps.flatMap(({quote,report})=>[quote,report].filter(Boolean)));
    };
    groups.push(...witnessGroups(verified.sharh[id]),...witnessGroups(supplemental?.before));
    if (record?.before) support();
    for (const quote of item.quotes ?? []) {
      const linked = linkedPrimary(quote) ||
        (id==='s080-tayammum' && quote.kind!=='quran') ||
        id==='s097-graves' || (id==='s134-judge' && quote.collection==='bukhari');
      const key = linked ? 'linked-route' : 'commentary';
      if (groups.at(-1)?.key === key) groups.at(-1).sources.push(quote);
      else if (linked) put(key,'لَفْظُ الرِّوَايَةِ الْمَرْبُوطَةِ','Wording in the linked route',[quote]);
      else put(key,'النُّصُوصُ فِي الشَّرْحِ','Texts used in the commentary',[quote]);
    }
    if (!record?.before) support();
    groups.push(...witnessGroups(supplemental?.after));
    return contextOnly.has(id) ? groups.map(group=>({...group,contextOnly:true})) : groups;
  }

  function witnessGroups(records = []) {
    const labels = {
      'cross-reference':{ar:'شَاهِدٌ مِنْ مَوْضِعٍ آخَرَ فِي الشَّرْحِ',en:'Text from a related example in the commentary'},
      'app-cross-reference':{ar:'شَاهِدٌ مُرَاجَعٌ أَضَافَهُ التَّطْبِيقُ مِنْ مَوْضِعٍ آخَرَ',en:'Verified text reused by the app'},
      parallel:{ar:'شَاهِدٌ نَظِيرٌ أَضَافَهُ التَّطْبِيقُ',en:'Parallel text added by the app'},
      'linked-route':{ar:'لَفْظُ الرِّوَايَةِ الْمَرْبُوطَةِ',en:'Wording in the linked route'},
      'verse-context':{ar:'تَتِمَّةٌ مِنَ الْآيَةِ أَضَافَهَا التَّطْبِيقُ',en:'Continuation of the same verse, added by the app'},
      app:{ar:'شَاهِدٌ أَضَافَهُ التَّطْبِيقُ لِلتَّوْضِيحِ',en:'Supporting evidence added by the app'}
    };
    return records.flatMap(({ref,source,key='app',note})=>{
      const exact = source ?? (ref.guided ? book.guidedExamples[ref.guided]?.blocks[ref.index]?.quote :
        ref.supplied ? witnesses.sharh[ref.supplied]?.before?.[ref.index]?.source :
        sharhById.get(ref.id)?.quotes?.[ref.index]);
      return exact ? [{key,label:labels[key],sources:[exact],note}] : [];
    });
  }

  function renderStudyEvidence(groups, english, {neutral=false,notes=false} = {}) {
    return groups.map(({key,label,sources,note})=>{
      const group = make('div','warqat-evidence-group');
      group.dataset.evidenceProvenance = key;
      group.append(localized('p',label,english,'warqat-evidence-label'));
      for (const source of sources) group.append(source.ar
        ? evidenceQuote(source,english,neutral) : evidenceReference(source,english,neutral));
      if (notes && note) group.append(studyProse(note,english));
      return group;
    });
  }

  const reportKinds = new Set(['prophetic','prophetic-act','prophetic-approval','prophetic-confirmation','companion','historical-report']);
  function validQuotation(source) {
    if (typeof source?.ar!=='string' || !source.ar.trim() || typeof source.url!=='string') return false;
    return source.kind==='quran'
      ? /^https:\/\/quran\.com\//u.test(source.url) && Boolean(source.surah && source.ayah)
      : reportKinds.has(source.kind) && /^https:\/\/sunnah\.com\//u.test(source.url) && Boolean(source.collection && source.number);
  }

  // A citation-only link, or an attested passage that only supplies
  // background and does not demonstrate this case, cannot admit an example.
  function workedEvidence(groups) {
    return groups.flatMap(group=>{
      const sources=group.contextOnly ? [] : group.sources.filter(validQuotation);
      return sources.length ? [{...group,sources}] : [];
    });
  }

  function quizEvidence(item) {
    const matches = source => Boolean(item.defer?.includes(source.url));
    const qualifying = workedEvidence(cardEvidence(item.id));
    const phase = deferred => qualifying.flatMap(group=>{
      const sources=group.sources.filter(source=>matches(source)===deferred);
      return sources.length ? [{...group,sources}] : [];
    });
    const before=phase(false);
    const after=phase(true);
    const count=before.reduce((n,group)=>n+group.sources.length,0);
    const minimum=Math.max(item.minTexts ?? 1,verified.quizMinimum[item.id] ?? 1);
    return count>=minimum && (!item.defer || item.defer.every(url=>after.some(group=>group.sources.some(source=>source.url===url))))
      ? {before,after} : null;
  }

  function guidedEvidence(example) {
    return [{sources:[...(example.evidence ?? []),...example.blocks]
      .flatMap(step=>[step.quote,step.report].filter(Boolean)).concat(example.report ?? [])}];
  }

  function briefEvidence(id,index) {
    const config=book.readingEvidence?.brief[id];
    const steps=config?.steps ?? (config?.from ?? []).flatMap(from=>
      (sharhById.get(from)?.quotes ?? []).map(quote=>({quote})));
    return [{sources:steps.flatMap(step=>[step.quote,step.report].filter(Boolean))},
      ...witnessGroups(witnesses.brief[id]),
      ...witnessGroups(verified.brief[`${id}:${index}`])];
  }

  // Partition the original catalogue once. Every ID has exactly one visible
  // destination; opening a saved note can never promote it into Examples.
  function studyItems(id) {
    if(studyTopics.has(id)) return studyTopics.get(id);
    const section=topicsById.get(id);
    const records=[];
    const add=(entry,groups)=>records.push({...entry,topic:id,worked:workedEvidence(groups).length>0});
    const guided=book.guidedExamples[id];
    if(guided) add({id:`app-${id}`,lane:'app',title:guided.question,content:guided},guidedEvidence(guided));
    for(const item of sharhByTopic.get(id) ?? []) add({id:item.id,lane:'sharh',title:item.title,content:item},cardEvidence(item.id));
    for (const [index,content] of (section?.examples ?? []).entries()) {
      const title=id==='opening' ? [
        {ar:'أَسَاسُ الْجِدَارِ',en:'Foundation of a wall'}, {ar:'حُكْمُ الْوِتْرِ',en:'The ruling on witr'}
      ][index] : {ar:'مُلَخَّصُ الدَّرْسِ',en:'Lesson illustration'};
      add({id:`brief-${id}-${index}`,lane:'brief',title,content,index},briefEvidence(id,index));
    }
    for (const entry of records) studyCards.set(entry.id,entry);
    const result={worked:records.filter(entry=>entry.worked),notes:records.filter(entry=>!entry.worked)};
    studyTopics.set(id,result);
    return result;
  }
  for(const section of book.sections) studyItems(section.id);

  function guidedExample(example, english, isNote=false) {
    const group = make('section', 'warqat-guided');
    const appLabel = isNote ? {ar:'مُلَاحَظَةٌ تَعْلِيمِيَّةٌ مِنَ التَّطْبِيقِ',en:'Study note by the app'}
      : {ar: 'مِثَالٌ تَعْلِيمِيٌّ مِنْ إِعْدَادِ التَّطْبِيقِ', en: 'Worked example by the app'};
    group.setAttribute('aria-label', english ? appLabel.en : appLabel.ar);
    if (example.showAppLabel && example.question) group.append(localized('p', appLabel, english, 'warqat-evidence-label'));
    group.append(localized('h3', example.question ?? appLabel, english));
    if (example.evidence) group.append(evidenceGroup(example.evidence,
      {ar:'الدَّلِيلُ مِنَ الْقُرْآنِ وَالسُّنَّةِ',en:'Evidence from Qurʾān and Sunnah'}, english, 'guided'));
    const takeaway = make('div', 'warqat-guided-takeaway');
    takeaway.append(localized('h4', isNote ? {ar:'وَجْهُ التَّوْضِيحِ',en:'What this clarifies'} : whyLabel, english));
    if (example.report) takeaway.append(renderSource(example.report, english));
    takeaway.append(studyProse(example.takeaway, english));
    for (const item of example.blocks) {
      const block = evidenceStep(item, english);
      if (item.roles) {
        const roles = make('dl', 'warqat-guided-roles');
        for (const [label, value] of item.roles) {
          const row = make('div', 'warqat-guided-role');
          row.append(localized('dt', label, english), localized('dd', value, english));
          roles.append(row);
        }
        block.append(roles);
      }
      group.append(block);
    }
    group.append(takeaway);
    return group;
  }

  function renderSharhCard(item, english, isNote=false) {
    const card = make('div', 'warqat-sharh-card');
    card.dataset.studyCard = item.id;
    if (!isNote) card.dataset.example = item.id;
    card.append(localized('h4', item.title, english));
    const printed = String(item.printed) + (item.through ? '–' + item.through : '');
    const page = make('p', 'warqat-ref', english ? `Sharḥ ${item.through ? 'pp.' : 'p.'} ` : 'الشَّرْحُ ص ');
    page.dir = english ? 'ltr' : 'rtl';
    page.lang = english ? 'en' : 'ar';
    const digits = make('bdi', '', english ? printed : printed.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
    digits.dir = 'ltr';
    page.append(digits);
    const instance = make('div', 'warqat-example-instance');
    instance.append(localized('h5', isNote ? {ar:'مِنْ شَرْحِ الْحَطَّابِ',en:'From al-Ḥaṭṭāb’s commentary'} : {ar: 'الْمِثَالُ', en: 'The example'}, english), studyProse(item.example, english, cardReading.get(item.id)));
    card.append(page);
    const config = book.readingEvidence?.sharh[item.id];
    const additions = witnesses.sharh[item.id];
    card.append(...renderStudyEvidence(witnessGroups(verified.sharh[item.id]),english,{notes:true}));
    card.append(...renderStudyEvidence(witnessGroups(additions?.before),english,{notes:true}));
    const supporting = supportingEvidence(config, english);
    if (supporting && config.before) card.append(supporting);
    const commentary = (item.quotes ?? []).filter(quote => !linkedPrimary(quote));
    if (commentary.length) card.append(evidenceGroup(commentary.map(quote => ({quote})),
      {ar:'النُّصُوصُ فِي الشَّرْحِ',en:'Texts used in the commentary'}, english, 'commentary'));
    const linkedRoute = (item.quotes ?? []).filter(linkedPrimary);
    if (linkedRoute.length) card.append(evidenceGroup(linkedRoute.map(quote => ({quote})),
      linkedRoute.every(quote=>quote.collection==='tirmidhi')
        ? {ar:'لَفْظُ التِّرْمِذِيِّ فِي الرِّوَايَةِ الْمَرْبُوطَةِ',en:'Wording in the linked al-Tirmidhī route'}
        : {ar:'لَفْظُ الرِّوَايَةِ الْمَرْبُوطَةِ',en:'Wording in the linked route'}, english, 'linked-route'));
    if (supporting && !config.before) card.append(supporting);
    card.append(...renderStudyEvidence(witnessGroups(additions?.after),english,{notes:true}));
    card.append(instance);
    if (item.roles) {
      const roles = make('dl', 'warqat-guided-roles');
      for (const [label, value] of item.roles) {
        const row = make('div', 'warqat-guided-role');
        row.append(localized('dt', label, english), localized('dd', value, english));
        roles.append(row);
      }
      card.append(roles);
    }
    const why = make('div', 'warqat-guided-takeaway');
    why.append(localized('h5', isNote ? {ar:'وَجْهُ التَّوْضِيحِ',en:'What this clarifies'} : whyLabel, english), studyProse(item.takeaway, english));
    card.append(why);
    return card;
  }

  function sharhExamples(topicId, english, items) {
    if (!items?.length) return null;
    const group = make('section', 'warqat-sharh warqat-guided');
    group.setAttribute('aria-labelledby', 'warqatSharhHeading');
    const heading = localized('h3', {ar: 'أَمْثِلَةُ الْحَطَّابِ', en: 'Al-Ḥaṭṭāb’s examples'}, english);
    heading.id = 'warqatSharhHeading';
    group.append(heading);
    const display = make('div', 'warqat-sharh-display');
    const count = make('span', 'warqat-example-count');
    count.dir = 'ltr';
    if (!english) count.lang = 'ar';
    const digitsFor = n => english ? String(n) : String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

    function show(item) {
      const card=renderSharhCard(item,english);
      display.replaceChildren(card);
      count.textContent = digitsFor(items.indexOf(item) + 1) + ' / ' + digitsFor(items.length);
    }

    const selected = items.find(item => item.id === currentSharhExample.get(topicId)) ?? items[0];
    if (items.length > 1) {
      const label = make('label', 'warqat-sharh-picker');
      const pickerHeader = make('span', 'warqat-picker-header');
      const pickerName = localized('span', {ar: 'اِخْتَرْ مِثَالًا', en: 'Choose a sharḥ example'}, english);
      pickerName.id = 'warqatExamplePickerLabel';
      pickerHeader.append(pickerName, count);
      label.append(pickerHeader);
      const picker = make('select', 'chapter-select');
      picker.setAttribute('aria-labelledby', pickerName.id);
      picker.lang = english ? 'en' : 'ar';
      picker.dir = english ? 'ltr' : 'rtl';
      for (const item of items) {
        const option = make('option', '', english ? item.title.en : item.title.ar);
        option.value = item.id;
        picker.append(option);
      }
      picker.value = selected.id;
      picker.addEventListener('change', () => {
        const item = items.find(item => item.id === picker.value);
        if (!item) return;
        currentSharhExample.set(topicId, item.id);
        show(item);
      });
      label.append(picker);
      group.append(label);
    }
    group.append(display);
    show(selected);
    return group;
  }

  function jumpTo(node) {
    node.focus({preventScroll: true});
    node.scrollIntoView({block: 'start', inline: 'nearest', behavior: 'instant'});
  }

  function jumpButton(label, english, target, className) {
    const button = make('button', className, english ? label.en : label.ar);
    button.type = 'button';
    button.setAttribute('aria-controls', target.id);
    button.addEventListener('click', () => jumpTo(target));
    return button;
  }

  function markSection(node, id, headingLevel) {
    node.id = id;
    node.tabIndex = -1;
    node.classList.add('warqat-jump-target');
    const heading = node.querySelector(headingLevel);
    heading.id ||= id + 'Heading';
    node.setAttribute('aria-labelledby', heading.id);
    return node;
  }

  function renderBrief(entry, english) {
    const content = make('div');
    content.dataset.studyCard=entry.id;
    const evidence = supportingEvidence(book.readingEvidence?.brief[entry.topic], english);
    const supplied = renderStudyEvidence(witnessGroups([
      ...(witnesses.brief[entry.topic] ?? []),
      ...(verified.brief[`${entry.topic}:${entry.index}`] ?? [])
    ]),english,{notes:true});
    content.append(...(evidence ? [evidence] : []),...supplied,studyProse(entry.content,english));
    return content;
  }

  function recordPicker(group, entries, english, display, key, copy, render, positions, topicId) {
    const show = entry => {
      positions.set(topicId,entry.id);
      display.replaceChildren(render(entry,english));
    };
    const initial=entries.find(entry=>entry.id===positions.get(topicId)) ?? entries[0];
    if(entries.length>1) {
      const field = make('label','warqat-sharh-picker');
      field.append(localized('span',copy,english));
      const picker = make('select','chapter-select');
      picker.dataset[key]='';
      picker.lang = english ? 'en' : 'ar';
      picker.dir = english ? 'ltr' : 'rtl';
      for(const entry of entries) {
        const option=make('option','',english ? entry.title.en : entry.title.ar);
        option.value=entry.id;
        picker.append(option);
      }
      picker.value=initial.id;
      picker.addEventListener('change',()=>{
        const entry=entries.find(entry=>entry.id===picker.value);
        if(entry) show(entry);
      });
      field.append(picker);
      group.append(field);
    }
    group.append(display);
    show(initial);
  }

  function briefExamples(section, english, items) {
    const group = make('section', 'warqat-examples warqat-guided');
    group.append(localized('h3', example, english));
    recordPicker(group,items,english,make('div'),'warqatBriefPicker',
      {ar:'اِخْتَرْ مِثَالًا مُخْتَصَرًا',en:'Choose a quick example'},renderBrief,currentBrief,section.id);
    return group;
  }

  function studyNoteSection(section, english, items, hasWorked) {
    const group = make('section','warqat-study-notes');
    group.append(localized('h3',studyNotes,english));
    const intro = hasWorked
      ? {ar:'هُنَا مَوَادُّ الدَّرْسِ الَّتِي لَمْ يُثْبَتْ لَهَا شَاهِدٌ مُبَاشِرٌ فِي هَذَا الْقِسْمِ. تَبْقَى بِنَصِّهَا وَنِسْبَتِهَا.',
        en:'Original study material without a verified quotation directly illustrating its point.'}
      : {ar:'لَا أَمْثِلَةَ مَشْرُوحَةً مَعَ شَاهِدٍ مُبَاشِرٍ فِي هَذَا الْمَوْضُوعِ. يُمْكِنُكَ قِرَاءَةُ الْمَوَادِّ الْأَصْلِيَّةِ هُنَا.',
        en:'This topic has no worked examples with a direct verified quotation. Read its original study material here.'};
    group.append(localized('p',intro,english,'warqat-study-notes-intro'));
    recordPicker(group,items,english,make('div'),'warqatNotePicker',
      {ar:'اِخْتَرْ مُلَاحَظَةً',en:'Choose a study note'},(entry,english)=>{
        if(entry.lane==='sharh') return renderSharhCard(entry.content,english,true);
        const node=entry.lane==='app' ? guidedExample(entry.content,english,true) : renderBrief(entry,english);
        node.dataset.studyCard=entry.id;
        return node;
      },currentStudyNote,section.id);
    return group;
  }

  function exampleSection(section, english, items) {
    if(!items.length) return null;
    const guided=items.find(entry=>entry.lane==='app');
    const sharh=items.filter(entry=>entry.lane==='sharh');
    const brief=items.filter(entry=>entry.lane==='brief');
    const group = make('section', 'warqat-topic-examples');
    group.append(localized('h3', examples, english));

    const sources = [];
    if (guided) sources.push({key:'app', ar:'مِثَالُ التَّطْبِيقِ', en:'App example', render:() => {
      const view=guidedExample(guided.content,english);
      view.dataset.studyCard=guided.id;
      return view;
    }});
    if (sharh.length) sources.push({key:'sharh', ar:'أَمْثِلَةُ الْحَطَّابِ', en:'Al-Ḥaṭṭāb’s examples', render:() => sharhExamples(section.id, english,sharh.map(entry=>entry.content))});
    if (brief.length) sources.push({key:'brief', ar:'مِثَالٌ مُخْتَصَرٌ', en:'Quick example', render:() => briefExamples(section, english,brief)});
    const display = make('div', 'warqat-example-source');
    display.id = 'warqatExampleSource';
    const switches = new Map();
    const show = source => {
      currentExampleSource.set(section.id, source.key);
      display.dataset.studyLane=source.key;
      for (const [key, button] of switches) button.setAttribute('aria-pressed', String(key === source.key));
      display.replaceChildren(source.render());
    };
    if (sources.length > 1) {
      const bar = make('div', 'warqat-example-switch');
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', english ? 'Example source' : 'مَصْدَرُ الْمِثَالِ');
      for (const source of sources) {
        const button = make('button', '', english ? source.en : source.ar);
        button.type = 'button';
        button.dataset.warqatExampleSource = source.key;
        button.setAttribute('aria-controls', display.id);
        button.addEventListener('click', () => {
          if (currentExampleSource.get(section.id) !== source.key) show(source);
        });
        switches.set(source.key, button);
        bar.append(button);
      }
      group.append(bar);
    }
    group.append(display);
    show(sources.find(source => source.key === currentExampleSource.get(section.id)) ?? sources[0]);
    return group;
  }

  function renderPassage(section, memorizing) {
    const passage = make('div', 'warqat-matn-block');
    let definitions;
    for (const [index, line] of section.lines.entries()) {
      if (memorizing && line.memorize === false) continue;
      if (section.id === 'rulings' && index === 0) {
        passage.append(arabic('p', line.text, 'warqat-matn warqat-intro'));
        continue;
      }
      if (line.memorize === false) {
        passage.append(arabic('p', line.text, 'warqat-matn ' + (line.kind === 'closing' ? 'warqat-closing' : 'warqat-preamble')));
        definitions = null;
        continue;
      }
      if (!definitions) {
        definitions = make('ul', 'warqat-definition-list');
        definitions.setAttribute('role', 'list');
        passage.append(definitions);
      }
      const row = arabic('li', undefined, 'warqat-matn');
      const colon = line.text.indexOf(':');
      if (colon === -1 || line.text.slice(0, colon).split(' ').length > 6) row.textContent = line.text;
      else {
        // Wrap the existing term, including any attached conjunction. Do not rewrite the matn.
        row.append(make('strong', 'warqat-term', line.text.slice(0, colon)));
        const remainder = line.text.slice(colon);
        const secondTerm = 'وَالْعِلْمُ';
        const second = section.id === 'knowledge' ? remainder.indexOf(secondTerm + ':') : -1;
        if (second < 0) row.append(remainder);
        else row.append(remainder.slice(0, second), make('strong', 'warqat-term', secondTerm), remainder.slice(second + secondTerm.length));
      }
      definitions.append(row);
    }
    return passage;
  }

  function focusHeading(heading) {
    if (!heading) return;
    heading.tabIndex = -1;
    heading.classList.add('warqat-jump-target');
    jumpTo(heading);
  }

  function openStudyCard(id) {
    const entry=studyCards.get(id);
    if(!entry) return null;
    if(entry.worked) {
      currentExampleSource.set(entry.topic,entry.lane);
      if(entry.lane==='sharh') currentSharhExample.set(entry.topic,id);
      if(entry.lane==='brief') currentBrief.set(entry.topic,id);
    } else currentStudyNote.set(entry.topic,id);
    selectMode(false);
    selectTopic(topicsById.get(entry.topic));
    return panel.querySelector(entry.worked ? '#warqatExamplesHeading' : '#warqatStudyNotesHeading');
  }

  function comparisonEvidence(item) {
    if(item.steps) {
      const guided = book.guidedExamples[item.example];
      if (!guided || !studyCards.get(`app-${item.example}`)?.worked) return [];
      return workedEvidence([{sources:item.steps.map((step,index)=>guided.blocks[index]?.quote)}]);
    }
    return workedEvidence(cardEvidence(item.sharh));
  }

  function comparisonDisclosure(sectionId, groups, english) {
    const disclosure = make('details', 'warqat-rule-comparison');
    disclosure.id = 'warqatRuleComparison';
    const summary = localized('summary', groups.length === 1 ? groups[0].title
      : {ar:'مُقَارَنَةُ الْمَفَاهِيمِ',en:'Compare concepts'}, english, 'warqat-jump-target');
    disclosure.append(summary);
    const shell = make('div','warqat-comparison-body');
    if (groups.length > 1) {
      const label = make('label','warqat-comparison-picker');
      label.append(localized('span',{ar:'اِخْتَرْ مُقَارَنَةً',en:'Choose a comparison'},english));
      const picker = make('select','chapter-select');
      picker.lang = english ? 'en' : 'ar';
      for (const group of groups) {
        const option = make('option','',english ? group.title.en : group.title.ar);
        option.value = group.id;
        picker.append(option);
      }
      picker.value = groups.some(group=>group.id === comparisonSelections.get(sectionId)) ? comparisonSelections.get(sectionId) : groups[0].id;
      picker.addEventListener('change',()=>{
        comparisonSelections.set(sectionId,picker.value);
        renderGroup(groups.find(group=>group.id === picker.value));
      });
      label.append(picker);
      disclosure.append(label);
    }
    disclosure.append(shell);
    renderGroup(groups.find(group=>group.id === comparisonSelections.get(sectionId)) ?? groups[0]);
    return disclosure;

    function renderGroup({id,cases}) {
    shell.dataset.comparison = id;
    const lead = make('div', 'warqat-comparison-lead');
    const grid = make('div', 'warqat-comparison-grid');
    for (const item of cases) {
      const rule = make('div', 'warqat-comparison-rule');
      rule.append(localized('h3', item.title, english), studyProse(item.explanation, english));
      lead.append(rule);
      const evidence=comparisonEvidence(item);
      // A rule can still be compared. Its original illustration remains in
      // Study Notes and remains addressable without an example button.
      if(!evidence.length) {
        const entry=studyCards.get(item.sharh);
        if(entry && !entry.worked) {
          const button=make('button','warqat-back-to-sections warqat-comparison-note-link',
            english ? 'Open study note' : 'اِفْتَحِ الْمُلَاحَظَةَ الدِّرَاسِيَّةَ');
          button.type='button';
          button.dataset.warqatOpenNote=entry.id;
          button.setAttribute('aria-label',english ? `Open study note: ${entry.title.en}` :
            `اِفْتَحِ الْمُلَاحَظَةَ الدِّرَاسِيَّةَ: ${entry.title.ar}`);
          button.addEventListener('click',()=>focusHeading(openStudyCard(entry.id)));
          rule.append(button);
        }
        continue;
      }
      const card = make('section', 'warqat-comparison-card');
      card.dataset.comparisonCase=item.sharh ?? `app-${item.example}`;
      card.append(localized('h3', item.title, english));
      if (item.question) card.append(localized('p', item.question, english, 'warqat-comparison-question'));
      if (item.steps) {
        const example = book.guidedExamples[item.example];
        item.steps.forEach((step, index) => {
          const source = example.blocks[index];
          const block = evidenceStep({title:step.label, note:step.note, quote:source.quote}, english);
          // The full report remains in the existing worked example.
          if (source.report) block.append(evidenceReference(source.report, english));
          card.append(block);
        });
      } else {
        card.append(...renderStudyEvidence(evidence,english,{notes:true}));
        card.append(studyProse(item.exampleText,english));
      }
      if (item.fullLabel || item.sharh) {
        const more = make('div', 'warqat-comparison-more');
        const fullLabel = item.fullLabel ?? {ar:'اِقْرَأِ الْمِثَالَ فِي الشَّرْحِ',en:'Read the sharḥ example'};
        const button = make('button', 'warqat-back-to-sections', english ? fullLabel.en : fullLabel.ar);
        button.type = 'button';
        button.dataset.warqatFullExample = item.example ?? item.sharh;
        button.addEventListener('click', () => {
          focusHeading(openStudyCard(item.sharh ?? `app-${item.example}`));
        });
        if (item.context) more.append(studyProse(item.context, english));
        more.append(button);
        card.append(more);
      }
      grid.append(card);
    }
    shell.replaceChildren(lead,...(grid.childElementCount ? [grid] : []));
    }
  }

  function renderReader(section, english) {
    const article = make('article', 'warqat-lesson');
    article.id = 'warqat-lesson-' + section.id;
    article.append(localized('h2', section, english));
    article.append(pageReference(section, english));
    const passage = make('section', 'warqat-passage');
    passage.append(localized('h3', matn, english));
    passage.append(renderPassage(section, false));
    markSection(passage, 'warqatMatn', 'h3');
    const summary = markSection(notes(explanation, [section.explanation], english, 'warqat-explanation'), 'warqatExplanation', 'h3');
    const partition=studyItems(section.id);
    const worked = exampleSection(section, english, partition.worked);
    const originalNotes=partition.notes.length ? studyNoteSection(section,english,partition.notes,Boolean(worked)) : null;
    const nav = make('nav', 'warqat-topic-jumps warqat-jump-target');
    nav.id = 'warqatTopicJumps';
    nav.tabIndex = -1;
    nav.setAttribute('aria-label', english ? 'In this topic' : 'فِي هَذَا الْمَوْضُوعِ');
    nav.append(jumpButton(matn, english, passage), jumpButton({ar:'الشَّرْحُ',en:'Explanation'}, english, summary));
    if (worked) {
      markSection(worked, 'warqatExamples', 'h3');
      nav.append(jumpButton(examples, english, worked));
    }
    if (originalNotes) {
      markSection(originalNotes,'warqatStudyNotes','h3');
      nav.append(jumpButton(studyNotes,english,originalNotes));
    }
    const pilotEntry = book.ruleComparison?.entries[section.id];
    const comparisons = (window.MIFTAH_WARQAT_COMPARISONS ?? []).filter(group=>group.topics.includes(section.id));
    if (pilotEntry) comparisons.unshift({id:'specification-abrogation',...book.ruleComparison});
    const comparison = comparisons.length ? comparisonDisclosure(section.id,comparisons,english) : null;
    if (comparison) {
      const entry = comparisons.length === 1 && pilotEntry ? pilotEntry
        : {ar:'قَارِنِ الْمَفَاهِيمَ',en:'Compare concepts'};
      const button = make('button', '', english ? entry.en : entry.ar);
      button.type = 'button';
      button.setAttribute('aria-controls', comparison.id);
      button.addEventListener('click', () => {
        comparison.open = true;
        jumpTo(comparison.firstElementChild);
      });
      nav.append(button);
    }
    // A single disclosure keeps the reading links available without pushing the matn down.
    const menu=make('details','section-menu');
    const toggle=make('summary','',english?'Jump to':'اِنْتَقِلْ إِلَى');
    toggle.id='warqatSectionsToggle';
    menu.append(toggle,nav);
    nav.addEventListener('click',event=>{
      if(event.target.closest('button')) menu.open=false;
    },true);
    menu.addEventListener('keydown',event=>{
      if(event.key==='Escape' && menu.open) {
        event.preventDefault();
        menu.open=false;
        toggle.focus();
      }
    });
    document.getElementById('jumpShelf').replaceChildren(menu);
    if (section.id === 'rulings') {
      const lastSentence = text => text.slice(text.lastIndexOf('. ', text.length - 2) + 2);
      const cue = make('aside', 'warqat-reading-cue');
      cue.append(localized('p', {ar:'مِنَ الشَّرْحِ',en:'From the explanation'}, english, 'warqat-cue-label'),
        studyProse({ar:lastSentence(section.explanation.ar), en:lastSentence(section.explanation.en)}, english));
      passage.append(cue);
    }
    article.append(passage, summary);
    if (comparison) article.append(comparison);
    if (worked) article.append(worked);
    if (originalNotes) article.append(originalNotes);
    if (section.variants?.length) article.append(notes(variants, section.variants, english, 'warqat-variants'));
    article.append(jumpButton({ar:'الْعَوْدَةُ إِلَى أَقْسَامِ الْمَوْضُوعِ',en:'Back to topic sections'}, english, toggle, 'warqat-back-to-sections'));
    return article;
  }

  controls.addEventListener('focusout',event=>{
    const menu=controls.querySelector('.section-menu[open]');
    if (menu && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open=false;
  });
  document.addEventListener('click',event=>{
    const menu=controls.querySelector('.section-menu[open]');
    if (menu && !menu.contains(event.target)) menu.open=false;
  });

  function renderMemory(section, english) {
    const group = make('section', 'help-card warqat-memory-group');
    group.id = 'warqat-memory-' + section.id;
    group.append(localized('h2', section, english), pageReference(section, english), renderPassage(section, true));
    return group;
  }

  function renderSelected() {
    const english = currentLanguage === 'en';
    document.getElementById('jumpShelf').replaceChildren();
    const heading=localized('span',selected,english);
    document.getElementById('currentTopic').replaceChildren(...heading.childNodes);
    let content;
    if (!memorizing) content = renderReader(selected, english);
    else if (selected.lines.some(line => line.memorize !== false)) content = renderMemory(selected, english);
    else {
      content = make('section', 'help-card warqat-memory-group');
      const notice = english ? 'This topic is for reading only. Choose Read to see it.' : 'هَذَا الْمَوْضُوعُ لِلْقِرَاءَةِ فَقَطْ. اِخْتَرْ «قِرَاءَةٌ» لِعَرْضِهِ.';
      content.append(localized('h2', selected, english), make('p', 'warqat-read-only', notice));
    }
    content.firstElementChild.id = 'warqatTopicHeading';
    content.firstElementChild.classList.add('visually-hidden');
    panel.replaceChildren(content);
    addQuizContextReturn();
  }

  function addQuizContextReturn() {
    const heading = panel.querySelector('#warqatExamplesHeading');
    if (!quizVisit || !heading || panel.querySelector('.warqat-quiz-context-return')) return;
    const button = make('button','back-link warqat-quiz-context-return',
      currentLanguage==='en' ? 'Back to quiz' : 'الْعَوْدَةُ إِلَى الِاخْتِبَارِ');
    button.type='button';
    button.addEventListener('click',()=>fromQuiz.click());
    heading.after(button);
  }

  function selectTopic(next) {
    selected = next;
    topic.value = selected.id;
    if (!quizVisit) try { localStorage.setItem(topicKey, selected.id); } catch (_) {}
    renderSelected();
  }

  topic.addEventListener('change', () => {
    const next = topicsById.get(topic.value);
    if (!next || next === selected) return;
    selectTopic(next);
    // Keep the native picker focused for repeated keyboard selection.
    controls.scrollIntoView({block: 'start', inline: 'nearest', behavior: 'instant'});
  });

  function selectMode(memory) {
    memorizing = memory;
    modes.forEach(mode=>mode.setAttribute('aria-pressed',String((mode.dataset.warqatMode === 'memory') === memory)));
  }
  for (const button of modes) button.addEventListener('click', () => {
    const next = button.dataset.warqatMode === 'memory';
    if (next === memorizing) return;
    selectMode(next);
    renderSelected();
  });

  window.renderMiftahWarqat = lang => {
    if (lang === currentLanguage) return;
    currentLanguage = lang;
    const english = lang === 'en';
    topic.lang = lang;
    topic.dir = english ? 'ltr' : 'rtl';
    topic.replaceChildren(...book.sections.map(section => {
      const option = make('option', '', english ? section.ar + ' · ' + section.en : section.ar);
      option.value = section.id;
      return option;
    }));
    topic.value = selected.id;
    renderSelected();
  };

  function captureQuizOrigin() {
    return {topic:selected.id,memory:memorizing,examples:[...currentSharhExample],sources:[...currentExampleSource],
      briefs:[...currentBrief],notes:[...currentStudyNote],comparisons:[...comparisonSelections]};
  }

  // These are selection hints, not content. Resolve the saved IDs against the
  // current catalogue before restoring the origin of the temporary visit.
  function quizOrigin(saved) {
    const selected=topicsById.get(saved?.topic);
    if(!selected) return quizOrigin(captureQuizOrigin());
    const pairs=(name,valid)=>Array.isArray(saved[name]) ? saved[name].slice(0,topicsById.size)
      .filter(pair=>Array.isArray(pair) && pair.length===2 && topicsById.has(pair[0]) && valid(...pair)) : [];
    const matches=(topic,id,lane,worked)=> {
      const entry=studyCards.get(id);
      return entry?.topic===topic && entry.worked===worked && (!lane || entry.lane===lane);
    };
    return {selected,memory:saved.memory===true,
      examples:pairs('examples',(topic,id)=>matches(topic,id,'sharh',true)),
      sources:pairs('sources',(topic,lane)=>studyItems(topic).worked.some(entry=>entry.lane===lane)),
      briefs:pairs('briefs',(topic,id)=>matches(topic,id,'brief',true)),
      notes:pairs('notes',(topic,id)=>matches(topic,id,null,false)),
      comparisons:pairs('comparisons',(topic,id)=>id==='specification-abrogation' ? Boolean(book.ruleComparison?.entries[topic]) :
        (window.MIFTAH_WARQAT_COMPARISONS ?? []).some(group=>group.id===id && group.topics.includes(topic)))};
  }

  window.MIFTAH_WARQAT_READER = {
    make, localized, studyProse, renderStudyEvidence, cardEvidence, quizEvidence, focusHeading,
    studyItems, comparisonEvidence, briefEvidence, guidedEvidence, workedEvidence,
    hasCard:id=>studyCards.has(id),
    openStudyCard(id) {
      const target=openStudyCard(id);
      if (target) {
        target.tabIndex=-1;
        target.classList.add('warqat-jump-target');
      }
      return target;
    },
    caseProse:(item,english)=>studyProse(item.example,english,cardReading.get(item.id)),
    captureQuizOrigin,
    visitFromQuiz(id,origin) {
      if (!sharhById.has(id) || !studyCards.get(id)?.worked) return null;
      quizVisit = quizOrigin(origin);
      fromQuiz.hidden = false;
      const target = openStudyCard(id);
      addQuizContextReturn();
      target.tabIndex = -1;
      target.classList.add('warqat-jump-target');
      return target;
    },
    endQuizVisit() {
      if (!quizVisit) return;
      const snapshot = quizVisit;
      quizVisit = null;
      fromQuiz.hidden = true;
      selected = snapshot.selected;
      topic.value = selected.id;
      selectMode(snapshot.memory);
      for (const [current,stored] of [[currentSharhExample,snapshot.examples],[currentExampleSource,snapshot.sources],
        [currentBrief,snapshot.briefs],[currentStudyNote,snapshot.notes],[comparisonSelections,snapshot.comparisons]]) {
        current.clear();
        for (const [key,value] of stored) current.set(key,value);
      }
      renderSelected();
    }
  };
})();
