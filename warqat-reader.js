(() => {
  const book = window.MIFTAH_WARQAT;
  const panel = document.getElementById('warqatTopicPanel');
  const controls = document.getElementById('warqatTopicControls');
  const topic = document.getElementById('warqatTopic');
  const modes = document.querySelectorAll('[data-warqat-mode]');
  const topicsById = new Map(book.sections.map(section => [section.id, section]));
  const sharhByTopic = new Map();
  const currentSharhExample = new Map();
  for (const item of window.MIFTAH_SHARH_EXAMPLES ?? []) {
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
    appendPages('Matn', 'المتن', section.matn);
    reference.append(' · ');
    appendPages('Sharḥ', 'الشرح', section.sharh);
    return reference;
  }

  const matn = {ar: 'المتن', en: 'Matn'};
  const explanation = {ar: 'شرح مختصر', en: 'Brief explanation'};
  const example = {ar: 'مثال مشروح', en: 'Worked example'};
  const variants = {ar: 'فروق الألفاظ والترتيب', en: 'Textual and ordering differences'};

  function notes(title, items, english, className) {
    const group = make('section', className);
    group.append(localized('h3', title, english));
    for (const item of items) {
      const block = make('div', 'warqat-note');
      block.append(localized('p', item, english, 'warqat-prose'));
      group.append(block);
    }
    return group;
  }

  function evidenceReference(source, english) {
    const isQuran = source.kind === 'quran';
    const number = String(source.ayah ?? source.number);
    const digits = isQuran ? number.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : number;
    const collections = {
      muslim: {en: 'Ṣaḥīḥ Muslim', ar: 'صحيح مسلم'},
      bukhari: {en: 'Ṣaḥīḥ al-Bukhārī', ar: 'صحيح البخاري'},
      abudawud: {en: 'Sunan Abī Dāwūd', ar: 'سنن أبي داود'},
      tirmidhi: {en: 'Jāmiʿ al-Tirmidhī', ar: 'جامع الترمذي'},
      ibnmajah: {en: 'Sunan Ibn Mājah', ar: 'سنن ابن ماجه'}
    };
    const collection = collections[source.collection]?.[english ? 'en' : 'ar'];
    let label;
    if (isQuran) label = `سورة ${source.surah}، `;
    else if (source.kind === 'companion') label = english
      ? `Companion report: ${source.narrator.en} · ${collection} `
      : `أثر ${source.narrator.ar} · ${collection} `;
    else label = english ? `Prophetic hadith · ${collection} ` : `حديث نبوي · ${collection} `;
    const link = make('a', 'warqat-evidence-ref', label);
    link.href = source.url;
    link.lang = isQuran || !english ? 'ar' : 'en';
    link.dir = link.lang === 'ar' ? 'rtl' : 'ltr';
    const numberSpan = make('bdi', '', digits);
    numberSpan.dir = 'ltr';
    link.append(numberSpan);
    return link;
  }

  function guidedExample(example, english) {
    const group = make('section', 'warqat-guided');
    group.append(localized('h3', {ar: 'مثال تعليمي من إعداد التطبيق', en: 'Worked example by the app'}, english));
    for (const item of example.blocks) {
      const block = make('div', 'warqat-guided-step');
      if (item.title) block.append(localized('h4', item.title, english));
      if (item.quote) {
        const verse = item.quote.kind === 'quran';
        const quote = make('blockquote', 'warqat-evidence');
        quote.dir = 'rtl';
        quote.append(arabic('p', verse ? `﴿${item.quote.ar}﴾` : `«${item.quote.ar}»`,
          verse ? 'warqat-evidence-text quran-quote' : 'warqat-evidence-text'),
          evidenceReference(item.quote, english));
        block.append(quote);
      }
      if (item.roles) {
        const roles = make('dl', 'warqat-guided-roles');
        for (const [label, value] of item.roles) {
          const row = make('div', 'warqat-guided-role');
          row.append(localized('dt', label, english), localized('dd', value, english));
          roles.append(row);
        }
        block.append(roles);
      }
      if (item.note) block.append(localized('p', item.note, english, 'warqat-prose'));
      if (item.report) block.append(evidenceReference(item.report, english));
      group.append(block);
    }
    const takeaway = make('div', 'warqat-guided-takeaway');
    takeaway.append(localized('p', example.takeaway, english, 'warqat-prose'));
    if (example.report) takeaway.append(evidenceReference(example.report, english));
    group.append(takeaway);
    return group;
  }

  function sharhExamples(topicId, english) {
    const items = sharhByTopic.get(topicId);
    if (!items?.length) return null;
    const group = make('section', 'warqat-sharh warqat-guided');
    group.setAttribute('aria-labelledby', 'warqatSharhHeading');
    const heading = localized('h3', {ar: 'أمثلة الحطّاب', en: 'Al-Ḥaṭṭāb’s examples'}, english);
    heading.id = 'warqatSharhHeading';
    group.append(heading);
    const display = make('div', 'warqat-sharh-display');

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
      card.append(page, localized('p', item.example, english, 'warqat-prose'));
      for (const evidence of item.quotes ?? []) {
        const verse = evidence.kind === 'quran';
        const quote = make('blockquote', 'warqat-evidence');
        quote.dir = 'rtl';
        quote.append(arabic('p', verse ? `﴿${evidence.ar}﴾` : `«${evidence.ar}»`,
          verse ? 'warqat-evidence-text quran-quote' : 'warqat-evidence-text'), evidenceReference(evidence, english));
        card.append(quote);
      }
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
      why.append(localized('h5', {ar: 'وَجْهُ الْمِثَالِ', en: 'Why this illustrates the rule'}, english),
        localized('p', item.takeaway, english, 'warqat-prose'));
      card.append(why);
      display.replaceChildren(card);
    }

    const selected = items.find(item => item.id === currentSharhExample.get(topicId)) ?? items[0];
    if (items.length > 1) {
      const label = make('label', 'warqat-sharh-picker');
      label.append(localized('span', {ar: 'اخْتَرْ مِثَالًا', en: 'Choose a sharḥ example'}, english));
      const picker = make('select', 'chapter-select');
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
    const article = make('article', 'help-card warqat-lesson');
    article.id = 'warqat-lesson-' + section.id;
    article.append(localized('h2', section, english));
    const passage = make('section', 'warqat-passage');
    passage.append(localized('h3', matn, english));
    passage.append(renderPassage(section, false));
    article.append(passage);
    article.append(notes(explanation, [section.explanation], english, 'warqat-explanation'));
    const guided = book.guidedExamples[section.id];
    if (guided) article.append(guidedExample(guided, english));
    const authorExamples = sharhExamples(section.id, english);
    if (authorExamples) article.append(authorExamples);
    if (section.examples?.length) {
      if (!authorExamples) article.append(notes(example, section.examples, english, 'warqat-examples'));
      else {
        const earlier = make('details', 'warqat-examples warqat-earlier-example');
        earlier.append(localized('summary', {ar: 'مِثَالٌ مُخْتَصَرٌ', en: 'Earlier quick example'}, english));
        for (const item of section.examples) {
          earlier.append(localized('p', item, english, 'warqat-prose'));
        }
        article.append(earlier);
      }
    }
    if (section.variants?.length) article.append(notes(variants, section.variants, english, 'warqat-variants'));
    article.append(pageReference(section, english));
    return article;
  }

  function renderMemory(section, english) {
    const group = make('section', 'help-card warqat-memory-group');
    group.id = 'warqat-memory-' + section.id;
    group.append(localized('h2', section, english), renderPassage(section, true), pageReference(section, english));
    return group;
  }

  function renderSelected() {
    const english = currentLanguage === 'en';
    let content;
    if (!memorizing) content = renderReader(selected, english);
    else if (selected.lines.some(line => line.memorize !== false)) content = renderMemory(selected, english);
    else {
      content = make('section', 'help-card warqat-memory-group');
      const notice = english ? 'This topic is for reading only. Choose Read to see it.' : 'هذا الموضوع للقراءة فقط. اختر «قراءة» لعرضه.';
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
