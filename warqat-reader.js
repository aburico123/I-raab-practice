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
    'الأنفال':'الْأَنْفَالِ', 'المؤمنون':'الْمُؤْمِنُونَ', 'يونس':'يُونُسَ', 'النجم':'النَّجْمِ'
  };
  const narratorNames = {
    'سلمة بن الأكوع':'سَلَمَةَ بْنِ الْأَكْوَعِ',
    'ابن عباس':'ابْنِ عَبَّاسٍ',
    'عبد الله بن عمر عن بلال':'عَبْدُ اللَّهِ بْنُ عُمَرَ عَنْ بِلَالٍ',
    'عبد الله بن عمر':'عَبْدُ اللَّهِ بْنُ عُمَرَ',
    'خالد بن الوليد':'خَالِدُ بْنُ الْوَلِيدِ'
  };

  function evidenceReference(source, english) {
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
        'prophetic-approval': {en:'Prophetic tacit approval', ar:'إِقْرَارٌ نَبَوِيٌّ'}
      }[source.kind];
      label = english ? `${attribution.en}: ${source.narrator.en} · ${collection} `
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

  function evidenceQuote(source, english) {
    const verse = source.kind === 'quran';
    const quote = make('blockquote', 'warqat-evidence');
    quote.dir = 'rtl';
    quote.append(arabic('p', verse ? `﴿${source.ar}﴾` : `«${source.ar}»`,
      verse ? 'warqat-evidence-text quran-quote' : 'warqat-evidence-text'),
      evidenceReference(source, english));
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

  function guidedExample(example, english) {
    const group = make('section', 'warqat-guided');
    const appLabel = {ar: 'مِثَالٌ تَعْلِيمِيٌّ مِنْ إِعْدَادِ التَّطْبِيقِ', en: 'Worked example by the app'};
    group.setAttribute('aria-label', english ? appLabel.en : appLabel.ar);
    if (example.showAppLabel && example.question) group.append(localized('p', appLabel, english, 'warqat-evidence-label'));
    group.append(localized('h3', example.question ?? appLabel, english));
    if (example.evidence) group.append(evidenceGroup(example.evidence,
      {ar:'الدَّلِيلُ مِنَ الْقُرْآنِ وَالسُّنَّةِ',en:'Evidence from Qurʾān and Sunnah'}, english, 'guided'));
    const takeaway = make('div', 'warqat-guided-takeaway');
    takeaway.append(localized('h4', whyLabel, english));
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

  function sharhExamples(topicId, english) {
    const items = sharhByTopic.get(topicId);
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
      const card = make('div', 'warqat-sharh-card');
      card.dataset.example = item.id;
      card.append(localized('h4', item.title, english));
      const printed = String(item.printed) + (item.through ? '–' + item.through : '');
      const page = make('p', 'warqat-ref', english ? `Sharḥ ${item.through ? 'pp.' : 'p.'} ` : 'الشَّرْحُ ص ');
      page.dir = english ? 'ltr' : 'rtl';
      page.lang = english ? 'en' : 'ar';
      const digits = make('bdi', '', english ? printed : printed.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
      digits.dir = 'ltr';
      page.append(digits);
      const instance = make('div', 'warqat-example-instance');
      instance.append(localized('h5', {ar: 'الْمِثَالُ', en: 'The example'}, english), studyProse(item.example, english, cardReading.get(item.id)));
      card.append(page);
      const config = book.readingEvidence?.sharh[item.id];
      const supporting = supportingEvidence(config, english);
      if (supporting && config.before) card.append(supporting);
      const commentary = (item.quotes ?? []).filter(quote => quote.provenance !== 'linked-route');
      if (commentary.length) card.append(evidenceGroup(commentary.map(quote => ({quote})),
        {ar:'النُّصُوصُ فِي الشَّرْحِ',en:'Texts used in the commentary'}, english, 'commentary'));
      const linkedRoute = (item.quotes ?? []).filter(quote => quote.provenance === 'linked-route');
      if (linkedRoute.length) card.append(evidenceGroup(linkedRoute.map(quote => ({quote})),
        {ar:'لَفْظُ التِّرْمِذِيِّ فِي الرِّوَايَةِ الْمَرْبُوطَةِ',en:'Wording in the linked al-Tirmidhī route'}, english, 'linked-route'));
      if (supporting && !config.before) card.append(supporting);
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
      why.append(localized('h5', whyLabel, english), studyProse(item.takeaway, english));
      card.append(why);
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

  function briefExamples(section, english) {
    const group = make('section', 'warqat-examples warqat-guided');
    group.append(localized('h3', example, english));
    const content = make('div');
    const show = index => {
      const evidence = supportingEvidence(book.readingEvidence?.brief[section.id], english);
      content.replaceChildren(...(evidence ? [evidence] : []), studyProse(section.examples[index], english));
    };
    if (section.examples.length > 1) {
      const label = make('label', 'warqat-sharh-picker');
      label.append(localized('span', {ar:'اِخْتَرْ مِثَالًا',en:'Choose a quick example'}, english));
      const menu = make('select', 'chapter-select');
      menu.dataset.warqatBriefPicker = '';
      menu.lang = english ? 'en' : 'ar';
      menu.dir = english ? 'ltr' : 'rtl';
      for (const [i] of section.examples.entries()) {
        const title = section.id === 'opening' ? [
          {ar:'أَسَاسُ الْجِدَارِ',en:'Foundation of a wall'}, {ar:'حُكْمُ الْوِتْرِ',en:'The ruling on witr'}
        ][i] : null;
        const option = make('option', '', title ? (english ? title.en : title.ar) : String(i + 1));
        option.value = String(i);
        menu.append(option);
      }
      menu.addEventListener('change', () => show(menu.selectedIndex));
      label.append(menu);
      group.append(label);
    }
    group.append(content);
    show(0);
    return group;
  }

  function exampleSection(section, english) {
    const guided = book.guidedExamples[section.id];
    const hasSharh = sharhByTopic.has(section.id);
    const hasBrief = Boolean(section.examples?.length);
    if (!guided && !hasSharh && !hasBrief) return null;
    const group = make('section', 'warqat-topic-examples');
    group.append(localized('h3', examples, english));

    const sources = [];
    if (guided) sources.push({key:'app', ar:'مِثَالُ التَّطْبِيقِ', en:'App example', render:() => guidedExample(guided, english)});
    if (hasSharh) sources.push({key:'sharh', ar:'أَمْثِلَةُ الْحَطَّابِ', en:'Al-Ḥaṭṭāb’s examples', render:() => sharhExamples(section.id, english)});
    if (hasBrief) sources.push({key:'brief', ar:'مِثَالٌ مُخْتَصَرٌ', en:'Quick example', render:() => briefExamples(section, english)});
    const display = make('div', 'warqat-example-source');
    display.id = 'warqatExampleSource';
    const switches = new Map();
    const show = source => {
      currentExampleSource.set(section.id, source.key);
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
    const worked = exampleSection(section, english);
    const nav = make('nav', 'warqat-topic-jumps warqat-jump-target');
    nav.id = 'warqatTopicJumps';
    nav.tabIndex = -1;
    nav.setAttribute('aria-label', english ? 'In this topic' : 'فِي هَذَا الْمَوْضُوعِ');
    nav.append(jumpButton(matn, english, passage), jumpButton({ar:'الشَّرْحُ',en:'Explanation'}, english, summary));
    if (worked) {
      markSection(worked, 'warqatExamples', 'h3');
      nav.append(jumpButton(examples, english, worked));
    }
    article.append(nav);
    if (section.id === 'rulings') {
      const lastSentence = text => text.slice(text.lastIndexOf('. ', text.length - 2) + 2);
      const cue = make('aside', 'warqat-reading-cue');
      cue.append(localized('p', {ar:'مِنَ الشَّرْحِ',en:'From the explanation'}, english, 'warqat-cue-label'),
        studyProse({ar:lastSentence(section.explanation.ar), en:lastSentence(section.explanation.en)}, english));
      article.append(cue);
    }
    article.append(passage, summary);
    if (worked) article.append(worked);
    if (section.variants?.length) article.append(notes(variants, section.variants, english, 'warqat-variants'));
    article.append(jumpButton({ar:'الْعَوْدَةُ إِلَى أَقْسَامِ الْمَوْضُوعِ',en:'Back to topic sections'}, english, nav, 'warqat-back-to-sections'));
    return article;
  }

  function renderMemory(section, english) {
    const group = make('section', 'help-card warqat-memory-group');
    group.id = 'warqat-memory-' + section.id;
    group.append(localized('h2', section, english), pageReference(section, english), renderPassage(section, true));
    return group;
  }

  function renderSelected() {
    const english = currentLanguage === 'en';
    let content;
    if (!memorizing) content = renderReader(selected, english);
    else if (selected.lines.some(line => line.memorize !== false)) content = renderMemory(selected, english);
    else {
      content = make('section', 'help-card warqat-memory-group');
      const notice = english ? 'This topic is for reading only. Choose Read to see it.' : 'هَذَا الْمَوْضُوعُ لِلْقِرَاءَةِ فَقَطْ. اِخْتَرْ «قِرَاءَةٌ» لِعَرْضِهِ.';
      content.append(localized('h2', selected, english), make('p', 'warqat-read-only', notice));
    }
    content.firstElementChild.id = 'warqatTopicHeading';
    panel.replaceChildren(content);
  }

  topic.addEventListener('change', () => {
    const next = topicsById.get(topic.value);
    if (!next || next === selected) return;
    selected = next;
    try { localStorage.setItem(topicKey, selected.id); } catch (_) {}
    renderSelected();
    // Keep the native picker focused for repeated keyboard selection.
    controls.scrollIntoView({block: 'start', inline: 'nearest', behavior: 'instant'});
  });

  for (const button of modes) {
    button.addEventListener('click', () => {
      const next = button.dataset.warqatMode === 'memory';
      if (next === memorizing) return;
      memorizing = next;
      modes.forEach(mode => mode.setAttribute('aria-pressed', String(mode === button)));
      renderSelected();
    });
  }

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
})();
