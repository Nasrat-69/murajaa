/* العربية بين يديك (Al-ʿArabiyya bayna yadayk) — 4 niveaux, organisés par unité (وحدة) et leçon (درس).
   Le vocabulaire vient du texte principal de chaque leçon et des exercices qui le suivent.
   Même format que data/tamhidi.js. IMPORTANT : ajouter les nouveaux mots À LA FIN d'une leçon (identifiants fixes). */
(() => {
const N = (w, fr, en, ru, o) => Object.assign({ t: 'noun', w, fr, fr_en: en, fr_ru: ru }, o || {});
const A = (w, fr, en, ru, o) => Object.assign({ t: 'adj', w, fr, fr_en: en, fr_ru: ru }, o || {});
const V = (madi, mud, amr, masdar, fr, en, ru, o) => Object.assign({ t: 'verb', madi, mud, amr, masdar, fr, fr_en: en, fr_ru: ru }, o || {});
const P = (...l) => ({
  prep: l.map(x => `${x[0]} = ${x[1]} : ${x[4]}`).join(' / '),
  prep_en: l.map(x => `${x[0]} = ${x[2]} : ${x[4]}`).join(' / '),
  prep_ru: l.map(x => `${x[0]} = ${x[3]} : ${x[4]}`).join(' / ')
});

// ---- Niveau 3 ----
const M3 = [];
// Unité 1 « العِنَايَةُ بِالصِّحَّةِ » · Leçon 1 « في العَسَلِ شِفَاءٌ » (pages 1 à 7)
M3.push({
  lid: 'bayna-m3-u1d1', ar: 'فِي العَسَلِ شِفَاءٌ', fr: 'Unité 1 · Leçon 1 · Le miel est une guérison',
  items: [
    N('العِنَايَةُ بِـ', 'le soin de, l’attention portée à', 'care for, attention to', 'забота о', { syn: 'الاِهْتِمَامُ بِـ', ant: 'الإِهْمَالُ', ex: 'العِنَايَةُ بِالصِّحَّةِ أَمْرٌ طَيِّبٌ' }),
    A('مُعْتَنٍ بِـ', 'qui prend soin de', 'taking care of, attentive to', 'заботящийся о', { syn: 'مُهْتَمٌّ بِـ', ant: 'مُهْمِلٌ لِـ', ex: 'أَنْتَ مُعْتَنٍ بِنَظَافَةِ مَلَابِسِكَ' }),
    A('مَرِيضٌ', 'malade', 'sick, ill', 'больной', { pl: 'مَرْضَى', ant: 'صَحِيحٌ', note: 'صَحِيحٌ (ج) أَصِحَّاءُ / صِحَاحٌ', ex: 'أَمَرِيضٌ أَنْتَ؟' }),
    N('أَلَمٌ', 'douleur', 'pain', 'боль', { pl: 'آلَامٌ', syn: 'وَجَعٌ', ex: 'أَشْعُرُ بِأَلَمٍ شَدِيدٍ فِي رَأْسِي' }),
    N('المَعِدَةُ', 'l’estomac', 'the stomach', 'желудок', { ex: 'أَشْعُرُ بِآلَامٍ شَدِيدَةٍ فِي المَعِدَةِ' }),
    N('مُصْرَانٌ', 'intestin, boyau', 'intestine, gut', 'кишка', { pl: 'مَصَارِينُ', syn: 'الأَمْعَاءُ' }),
    N('الأَمْعَاءُ الغَلِيظَةُ', 'le gros intestin (côlon)', 'the large intestine (colon)', 'толстая кишка', { syn: 'القُولُونُ' }),
    N('الأَمْعَاءُ الدَّقِيقَةُ', 'l’intestin grêle', 'the small intestine', 'тонкая кишка'),
    N('دَوَاءٌ', 'médicament', 'medicine', 'лекарство', { pl: 'أَدْوِيَةٌ', syn: 'العِلَاجُ', ex: 'يَتَنَاوَلُ المَرِيضُ الدَّوَاءَ بِانْتِظَامٍ' }),
    N('صَحَابِيٌّ', 'Compagnon (du Prophète ﷺ)', 'Companion (of the Prophet ﷺ)', 'сподвижник (Пророка ﷺ)', { pl: 'صَحَابَةٌ', ex: 'أَبُو بَكْرٍ أَفْضَلُ الصَّحَابَةِ' }),
    N('بَطْنٌ', 'ventre', 'belly, stomach', 'живот', { pl: 'بُطُونٌ', ant: 'ظَهْرٌ', note: 'ظَهْرٌ (ج) ظُهُورٌ', ex: 'اِشْتَكَى مِنْ بَطْنِهِ' }),
    N('السُّوقُ المَرْكَزِيُّ', 'le marché central', 'the central market', 'центральный рынок', { syn: 'السُّوقُ الكَبِيرُ', ex: 'تُوجَدُ مَحَلَّاتٌ كَثِيرَةٌ لِبَيْعِ العَسَلِ فِي السُّوقِ المَرْكَزِيِّ' }),
    N('هَدِيَّةٌ', 'cadeau', 'gift, present', 'подарок', { pl: 'هَدَايَا', ex: 'أَعْطَيْتُ هَدِيَّةً لِزَيْدٍ' }),
    V('اِعْتَنَى', 'يَعْتَنِي', 'اِعْتَنِ', 'اِعْتِنَاءً', 'prendre soin de, s’occuper de', 'to take care of, look after', 'заботиться о',
      Object.assign({ syn: 'اِهْتَمَّ بِـ', ant: 'أَهْمَلَ', ex: 'يَعْتَنِي زَيْدٌ بِأَهْلِهِ' }, P(['بِـ', 'prendre soin de', 'to take care of', 'заботиться о', 'يَعْتَنِي زَيْدٌ بِأَهْلِهِ']))),
    V('أَهْمَلَ', 'يُهْمِلُ', 'أَهْمِلْ', 'إِهْمَالًا', 'négliger', 'to neglect', 'пренебрегать',
      { ant: 'اِعْتَنَى بِـ', ex: 'أَهْمَلَ زَيْدٌ عَمَلَهُ فَغَضِبَ المُدِيرُ' }),
    V('تَأَلَّمَ', 'يَتَأَلَّمُ', 'تَأَلَّمْ', 'تَأَلُّمًا', 'souffrir, avoir mal', 'to suffer, be in pain', 'страдать, испытывать боль',
      Object.assign({ syn: 'شَعَرَ بِأَلَمٍ', ex: 'يَتَأَلَّمُ المَرِيضُ مِنْ بَطْنِهِ' }, P(['مِنْ', 'avoir mal à, souffrir de', 'to suffer from', 'страдать от', 'يَتَأَلَّمُ المَرِيضُ مِنْ بَطْنِهِ']))),
    V('عَالَجَ', 'يُعَالِجُ', 'عَالِجْ', 'مُعَالَجَةً / عِلَاجًا', 'soigner, traiter', 'to treat, cure', 'лечить',
      Object.assign({ syn: 'دَاوَى', ex: 'عَالَجَ الطَّبِيبُ المَرِيضَ بِالدَّوَاءِ' }, P(['بِـ', 'soigner avec', 'to treat with', 'лечить чем-то', 'عَالَجَ الطَّبِيبُ المَرِيضَ بِالدَّوَاءِ']))),
    V('اِشْتَكَى', 'يَشْتَكِي', 'اِشْتَكِ', 'اِشْتِكَاءً', 'se plaindre', 'to complain', 'жаловаться',
      Object.assign({ syn: 'قَالَ عَنْ مُشْكِلَتِهِ', ex: 'يَشْتَكِي المَرِيضُ مِنْ أَلَمٍ فِي رَأْسِهِ' }, P(
        ['مِنْ', 'se plaindre de (un mal)', 'to complain of', 'жаловаться на (боль)', 'يَشْتَكِي المَرِيضُ مِنْ أَلَمٍ فِي رَأْسِهِ'],
        ['إِلَى', 'se plaindre auprès de', 'to complain to', 'жаловаться кому-то', 'اِشْتَكَى المَرِيضُ إِلَى الطَّبِيبِ']))),
    V('سَقَى', 'يَسْقِي', 'اِسْقِ', 'سَقْيًا', 'donner à boire, abreuver', 'to give to drink', 'поить',
      { syn: 'أَعْطَاهُ مَاءً لِيَشْرَبَ', ex: 'سَقَيْتُ ابْنِي عَصِيرًا' })
  ]
});

const ORD = ['الأَوَّل', 'الثَّانِي', 'الثَّالِث', 'الرَّابِع'];
const LESSONS = { 3: M3 };
ORD.forEach((o, i) => {
  const n = i + 1, T = LESSONS[n] || [];
  (window.DECKS = window.DECKS || []).push({
    id: 'bayna-m' + n, center: 'bayna', title: 'المُسْتَوَى ' + o, subtitle: 'Niveau ' + n, order: n,
    lessons: T.map(t => {
      let k = 0;
      t.items.forEach(it => { if (!it.id) it.id = t.lid + ':' + (k++); });
      return { id: t.lid, title: t.fr, titleAr: t.ar, items: t.items };
    })
  });
});
})();
