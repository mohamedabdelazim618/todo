    // ══════════════════════════════════════════════
    //  LANGUAGE DATA
    // ══════════════════════════════════════════════
    const LANGS = [
        { c: 'en', f: '🇬🇧', n: 'English', e: 'English', d: 'ltr' },
        { c: 'ar', f: '🇸🇦', n: 'العربية', e: 'Arabic', d: 'rtl' },
        { c: 'fr', f: '🇫🇷', n: 'Français', e: 'French', d: 'ltr' },
        { c: 'es', f: '🇪🇸', n: 'Español', e: 'Spanish', d: 'ltr' },
        { c: 'de', f: '🇩🇪', n: 'Deutsch', e: 'German', d: 'ltr' },
        { c: 'it', f: '🇮🇹', n: 'Italiano', e: 'Italian', d: 'ltr' },
        { c: 'pt', f: '🇵🇹', n: 'Português', e: 'Portuguese', d: 'ltr' },
        { c: 'nl', f: '🇳🇱', n: 'Nederlands', e: 'Dutch', d: 'ltr' },
        { c: 'pl', f: '🇵🇱', n: 'Polski', e: 'Polish', d: 'ltr' },
        { c: 'ru', f: '🇷🇺', n: 'Русский', e: 'Russian', d: 'ltr' },
        { c: 'uk', f: '🇺🇦', n: 'Українська', e: 'Ukrainian', d: 'ltr' },
        { c: 'sv', f: '🇸🇪', n: 'Svenska', e: 'Swedish', d: 'ltr' },
        { c: 'no', f: '🇳🇴', n: 'Norsk', e: 'Norwegian', d: 'ltr' },
        { c: 'da', f: '🇩🇰', n: 'Dansk', e: 'Danish', d: 'ltr' },
        { c: 'fi', f: '🇫🇮', n: 'Suomi', e: 'Finnish', d: 'ltr' },
        { c: 'el', f: '🇬🇷', n: 'Ελληνικά', e: 'Greek', d: 'ltr' },
        { c: 'tr', f: '🇹🇷', n: 'Türkçe', e: 'Turkish', d: 'ltr' },
        { c: 'cs', f: '🇨🇿', n: 'Čeština', e: 'Czech', d: 'ltr' },
        { c: 'ro', f: '🇷🇴', n: 'Română', e: 'Romanian', d: 'ltr' },
        { c: 'hu', f: '🇭🇺', n: 'Magyar', e: 'Hungarian', d: 'ltr' },
        { c: 'bg', f: '🇧🇬', n: 'Български', e: 'Bulgarian', d: 'ltr' },
        { c: 'hr', f: '🇭🇷', n: 'Hrvatski', e: 'Croatian', d: 'ltr' },
        { c: 'sk', f: '🇸🇰', n: 'Slovenčina', e: 'Slovak', d: 'ltr' },
        { c: 'lt', f: '🇱🇹', n: 'Lietuvių', e: 'Lithuanian', d: 'ltr' },
        { c: 'lv', f: '🇱🇻', n: 'Latviešu', e: 'Latvian', d: 'ltr' },
        { c: 'et', f: '🇪🇪', n: 'Eesti', e: 'Estonian', d: 'ltr' },
    ];

    const TX = {
        en: { hl: 'Do What\n*Matters.*', tg: 'Focus · Prioritize · Execute', tot: 'Total', opn: 'Open', dn: 'Done', ph: 'What needs doing today?', med: 'Medium', hi: 'High', lo: 'Low', add: '+ Add', fAll: 'All', fOpn: 'Open', fDn: 'Done', fHi: '● High', fMed: '● Medium', fLo: '● Low', clr: 'Clear completed', set: 'Settings', thm: 'Theme', lng: 'Language', drk: 'Dark', lgt: 'Light', eAll: 'Nothing yet — add a task above', eOth: 'Nothing here', pH: 'High', pM: 'Medium', pL: 'Low', dtBtn: 'Date & Time', confirm: 'Confirm', timeLbl: 'Time', timeOpt: 'Optional', timeOn: 'Enabled', calClear: '✕ Clear date & time', overdue: 'Overdue', today: 'Today', upcoming: 'Due', hr: 'Hour', mn: 'Min', subject: 'Subject', subNone: 'No subject', subAll: 'All subjects', subTitle: 'Subjects', subAddPh: 'New subject name…', subAdd: 'Add', subDel: 'Delete subject', subDelConfirm: 'Delete this subject? Your tasks will stay, but lose their subject tag.', thAll: 'All', thFav: 'Favorites', thDark: 'Dark', thLight: 'Light', favAdd: 'Add to favorites', favRem: 'Remove from favorites', favNone: 'No favorites yet — tap ☆ on any theme', favCycle: 'Next favorite theme', sub_math: 'Math', sub_arabic: 'Arabic', sub_english: 'English', sub_physics: 'Physics', sub_chemistry: 'Chemistry', sub_biology: 'Biology', sub_computer: 'Computer', sub_islamic: 'Islamic Education', sub_social: 'Social Studies', thDefault: 'App default' },
        ar: { hl: 'أنجز\n*ما يهمّك.*', tg: 'ركّز · رتّب · نفّذ', tot: 'الكل', opn: 'قيد التنفيذ', dn: 'منجزة', ph: 'ماذا تحتاج أن تفعل؟', med: 'متوسط', hi: 'عالية', lo: 'منخفضة', add: '+ أضف', fAll: 'الكل', fOpn: 'قيد التنفيذ', fDn: 'منجزة', fHi: '● عالية', fMed: '● متوسطة', fLo: '● منخفضة', clr: 'مسح المنجزة', set: 'الإعدادات', thm: 'المظهر', lng: 'اللغة', drk: 'داكن', lgt: 'فاتح', eAll: 'لا مهام — أضف مهمة', eOth: 'لا شيء هنا', pH: 'عالية', pM: 'متوسطة', pL: 'منخفضة', dtBtn: 'التاريخ والوقت', confirm: 'تأكيد', timeLbl: 'الوقت', timeOpt: 'اختياري', timeOn: 'مفعّل', calClear: '✕ مسح التاريخ', overdue: 'متأخرة', today: 'اليوم', upcoming: 'موعد', hr: 'ساعة', mn: 'دقيقة', subject: 'المادة', subNone: 'بدون مادة', subAll: 'كل المواد', subTitle: 'المواد الدراسية', subAddPh: 'اسم مادة جديدة…', subAdd: 'إضافة', subDel: 'حذف المادة', subDelConfirm: 'حذف هذه المادة؟ ستبقى المهام لكن بدون وسم المادة.', thAll: 'الكل', thFav: 'المفضلة', thDark: 'داكن', thLight: 'فاتح', favAdd: 'أضف إلى المفضلة', favRem: 'أزل من المفضلة', favNone: 'لا توجد ثيمات مفضلة — اضغط ☆ على أي ثيم', favCycle: 'الثيم المفضل التالي', sub_math: 'الرياضيات', sub_arabic: 'اللغة العربية', sub_english: 'اللغة الإنجليزية', sub_physics: 'الفيزياء', sub_chemistry: 'الكيمياء', sub_biology: 'الأحياء', sub_computer: 'الحاسوب', sub_islamic: 'التربية الإسلامية', sub_social: 'الدراسات الاجتماعية', thDefault: 'الافتراضي' },
        fr: { hl: 'Faites ce\n*qui compte.*', tg: 'Focus · Prioriser · Exécuter', tot: 'Total', opn: 'En cours', dn: 'Terminé', ph: 'Que faut-il faire ?', med: 'Moyenne', hi: 'Haute', lo: 'Basse', add: '+ Ajouter', fAll: 'Tout', fOpn: 'En cours', fDn: 'Terminé', fHi: '● Haute', fMed: '● Moyenne', fLo: '● Basse', clr: 'Supprimer terminées', set: 'Paramètres', thm: 'Thème', lng: 'Langue', drk: 'Sombre', lgt: 'Clair', eAll: 'Aucune tâche', eOth: 'Rien ici', pH: 'Haute', pM: 'Moyenne', pL: 'Basse', dtBtn: 'Date & Heure', confirm: 'Confirmer', timeLbl: 'Heure', timeOpt: 'Optionnel', timeOn: 'Activé', calClear: '✕ Effacer', overdue: 'En retard', today: "Aujourd'hui", upcoming: 'Échéance', hr: 'Heure', mn: 'Min' },
        es: { hl: 'Haz lo\n*que importa.*', tg: 'Enfoca · Prioriza · Ejecuta', tot: 'Total', opn: 'Pendiente', dn: 'Hecho', ph: '¿Qué hay que hacer hoy?', med: 'Media', hi: 'Alta', lo: 'Baja', add: '+ Añadir', fAll: 'Todo', fOpn: 'Pendiente', fDn: 'Hecho', fHi: '● Alta', fMed: '● Media', fLo: '● Baja', clr: 'Limpiar completadas', set: 'Ajustes', thm: 'Tema', lng: 'Idioma', drk: 'Oscuro', lgt: 'Claro', eAll: 'Sin tareas aún', eOth: 'Nada aquí', pH: 'Alta', pM: 'Media', pL: 'Baja', dtBtn: 'Fecha & Hora', confirm: 'Confirmar', timeLbl: 'Hora', timeOpt: 'Opcional', timeOn: 'Activo', calClear: '✕ Borrar fecha', overdue: 'Vencida', today: 'Hoy', upcoming: 'Vence', hr: 'Hora', mn: 'Min' },
        de: { hl: 'Tu was\n*wichtig ist.*', tg: 'Fokus · Priorisieren · Ausführen', tot: 'Gesamt', opn: 'Offen', dn: 'Erledigt', ph: 'Was muss heute erledigt werden?', med: 'Mittel', hi: 'Hoch', lo: 'Niedrig', add: '+ Hinzu', fAll: 'Alle', fOpn: 'Offen', fDn: 'Erledigt', fHi: '● Hoch', fMed: '● Mittel', fLo: '● Niedrig', clr: 'Erledigte löschen', set: 'Einstellungen', thm: 'Thema', lng: 'Sprache', drk: 'Dunkel', lgt: 'Hell', eAll: 'Keine Aufgaben', eOth: 'Nichts hier', pH: 'Hoch', pM: 'Mittel', pL: 'Niedrig', dtBtn: 'Datum & Zeit', confirm: 'Bestätigen', timeLbl: 'Uhrzeit', timeOpt: 'Optional', timeOn: 'Aktiv', calClear: '✕ Datum löschen', overdue: 'Überfällig', today: 'Heute', upcoming: 'Fällig', hr: 'Stunde', mn: 'Min' },
        it: { hl: 'Fai ciò\n*che conta.*', tg: 'Focus · Priorità · Esecuzione', tot: 'Totale', opn: 'Aperte', dn: 'Fatto', ph: "Cosa c'è da fare oggi?", med: 'Media', hi: 'Alta', lo: 'Bassa', add: '+ Aggiungi', fAll: 'Tutte', fOpn: 'Aperte', fDn: 'Fatto', fHi: '● Alta', fMed: '● Media', fLo: '● Bassa', clr: 'Cancella completate', set: 'Impostazioni', thm: 'Tema', lng: 'Lingua', drk: 'Scuro', lgt: 'Chiaro', eAll: 'Nessuna attività', eOth: 'Niente qui', pH: 'Alta', pM: 'Media', pL: 'Bassa', dtBtn: 'Data & Ora', confirm: 'Conferma', timeLbl: 'Ora', timeOpt: 'Opzionale', timeOn: 'Attivo', calClear: '✕ Cancella data', overdue: 'In ritardo', today: 'Oggi', upcoming: 'Scadenza', hr: 'Ora', mn: 'Min' },
        pt: { hl: 'Faça o\n*que importa.*', tg: 'Foco · Priorizar · Executar', tot: 'Total', opn: 'Aberta', dn: 'Feito', ph: 'O que precisa ser feito?', med: 'Média', hi: 'Alta', lo: 'Baixa', add: '+ Adicionar', fAll: 'Todas', fOpn: 'Abertas', fDn: 'Feitas', fHi: '● Alta', fMed: '● Média', fLo: '● Baixa', clr: 'Limpar concluídas', set: 'Definições', thm: 'Tema', lng: 'Idioma', drk: 'Escuro', lgt: 'Claro', eAll: 'Sem tarefas', eOth: 'Nada aqui', pH: 'Alta', pM: 'Média', pL: 'Baixa', dtBtn: 'Data & Hora', confirm: 'Confirmar', timeLbl: 'Hora', timeOpt: 'Opcional', timeOn: 'Ativo', calClear: '✕ Limpar data', overdue: 'Atrasada', today: 'Hoje', upcoming: 'Vence', hr: 'Hora', mn: 'Min' },
        nl: { hl: 'Doe wat\n*ertoe doet.*', tg: 'Focus · Prioriteren · Uitvoeren', tot: 'Totaal', opn: 'Open', dn: 'Klaar', ph: 'Wat moet er vandaag gedaan worden?', med: 'Midden', hi: 'Hoog', lo: 'Laag', add: '+ Toevoegen', fAll: 'Alle', fOpn: 'Open', fDn: 'Klaar', fHi: '● Hoog', fMed: '● Midden', fLo: '● Laag', clr: 'Voltooide wissen', set: 'Instellingen', thm: 'Thema', lng: 'Taal', drk: 'Donker', lgt: 'Licht', eAll: 'Geen taken', eOth: 'Niets hier', pH: 'Hoog', pM: 'Midden', pL: 'Laag', dtBtn: 'Datum & Tijd', confirm: 'Bevestigen', timeLbl: 'Tijd', timeOpt: 'Optioneel', timeOn: 'Actief', calClear: '✕ Datum wissen', overdue: 'Te laat', today: 'Vandaag', upcoming: 'Vervalt', hr: 'Uur', mn: 'Min' },
        pl: { hl: 'Rób to,\n*co ważne.*', tg: 'Skupienie · Priorytety · Działanie', tot: 'Łącznie', opn: 'Otwarte', dn: 'Zrobione', ph: 'Co trzeba zrobić dziś?', med: 'Średni', hi: 'Wysoki', lo: 'Niski', add: '+ Dodaj', fAll: 'Wszystkie', fOpn: 'Otwarte', fDn: 'Zrobione', fHi: '● Wysoki', fMed: '● Średni', fLo: '● Niski', clr: 'Usuń zakończone', set: 'Ustawienia', thm: 'Motyw', lng: 'Język', drk: 'Ciemny', lgt: 'Jasny', eAll: 'Brak zadań', eOth: 'Nic tutaj', pH: 'Wysoki', pM: 'Średni', pL: 'Niski', dtBtn: 'Data i czas', confirm: 'Potwierdź', timeLbl: 'Czas', timeOpt: 'Opcjonalny', timeOn: 'Włączony', calClear: '✕ Wyczyść datę', overdue: 'Po terminie', today: 'Dziś', upcoming: 'Termin', hr: 'Godzina', mn: 'Min' },
        ru: { hl: 'Делай\n*что важно.*', tg: 'Фокус · Приоритет · Действие', tot: 'Всего', opn: 'Открытые', dn: 'Готово', ph: 'Что нужно сделать сегодня?', med: 'Средний', hi: 'Высокий', lo: 'Низкий', add: '+ Добавить', fAll: 'Все', fOpn: 'Открытые', fDn: 'Готово', fHi: '● Высокий', fMed: '● Средний', fLo: '● Низкий', clr: 'Очистить готовые', set: 'Настройки', thm: 'Тема', lng: 'Язык', drk: 'Тёмная', lgt: 'Светлая', eAll: 'Нет задач', eOth: 'Здесь пусто', pH: 'Высокий', pM: 'Средний', pL: 'Низкий', dtBtn: 'Дата и время', confirm: 'Подтвердить', timeLbl: 'Время', timeOpt: 'Опционально', timeOn: 'Включено', calClear: '✕ Очистить дату', overdue: 'Просрочено', today: 'Сегодня', upcoming: 'Срок', hr: 'Час', mn: 'Мин' },
        uk: { hl: 'Роби\n*що важливо.*', tg: 'Фокус · Пріоритет · Дія', tot: 'Всього', opn: 'Відкриті', dn: 'Готово', ph: 'Що потрібно зробити сьогодні?', med: 'Середній', hi: 'Високий', lo: 'Низький', add: '+ Додати', fAll: 'Всі', fOpn: 'Відкриті', fDn: 'Готово', fHi: '● Високий', fMed: '● Середній', fLo: '● Низький', clr: 'Очистити виконані', set: 'Налаштування', thm: 'Тема', lng: 'Мова', drk: 'Темна', lgt: 'Світла', eAll: 'Немає завдань', eOth: 'Тут порожньо', pH: 'Високий', pM: 'Середній', pL: 'Низький', dtBtn: 'Дата і час', confirm: 'Підтвердити', timeLbl: 'Час', timeOpt: 'Опційно', timeOn: 'Увімкнено', calClear: '✕ Очистити дату', overdue: 'Прострочено', today: 'Сьогодні', upcoming: 'Термін', hr: 'Год', mn: 'Хв' },
        sv: { hl: 'Gör det\n*som spelar roll.*', tg: 'Fokus · Prioritera · Utföra', tot: 'Totalt', opn: 'Öppna', dn: 'Klart', ph: 'Vad behöver göras idag?', med: 'Medium', hi: 'Hög', lo: 'Låg', add: '+ Lägg till', fAll: 'Alla', fOpn: 'Öppna', fDn: 'Klara', fHi: '● Hög', fMed: '● Medium', fLo: '● Låg', clr: 'Rensa avklarade', set: 'Inställningar', thm: 'Tema', lng: 'Språk', drk: 'Mörkt', lgt: 'Ljust', eAll: 'Inga uppgifter', eOth: 'Ingenting här', pH: 'Hög', pM: 'Medium', pL: 'Låg', dtBtn: 'Datum & tid', confirm: 'Bekräfta', timeLbl: 'Tid', timeOpt: 'Valfritt', timeOn: 'Aktivt', calClear: '✕ Rensa datum', overdue: 'Försenad', today: 'Idag', upcoming: 'Förfaller', hr: 'Timme', mn: 'Min' },
        no: { hl: 'Gjør det\n*som betyr noe.*', tg: 'Fokus · Prioriter · Utfør', tot: 'Totalt', opn: 'Åpne', dn: 'Ferdig', ph: 'Hva må gjøres i dag?', med: 'Middels', hi: 'Høy', lo: 'Lav', add: '+ Legg til', fAll: 'Alle', fOpn: 'Åpne', fDn: 'Ferdige', fHi: '● Høy', fMed: '● Middels', fLo: '● Lav', clr: 'Fjern fullførte', set: 'Innstillinger', thm: 'Tema', lng: 'Språk', drk: 'Mørkt', lgt: 'Lyst', eAll: 'Ingen oppgaver', eOth: 'Ingenting her', pH: 'Høy', pM: 'Middels', pL: 'Lav', dtBtn: 'Dato & tid', confirm: 'Bekreft', timeLbl: 'Tid', timeOpt: 'Valgfritt', timeOn: 'Aktivert', calClear: '✕ Fjern dato', overdue: 'Forsinket', today: 'I dag', upcoming: 'Forfaller', hr: 'Time', mn: 'Min' },
        da: { hl: 'Gør det\n*der tæller.*', tg: 'Fokus · Prioriter · Udfør', tot: 'I alt', opn: 'Åbne', dn: 'Færdig', ph: 'Hvad skal der gøres i dag?', med: 'Middel', hi: 'Høj', lo: 'Lav', add: '+ Tilføj', fAll: 'Alle', fOpn: 'Åbne', fDn: 'Færdige', fHi: '● Høj', fMed: '● Middel', fLo: '● Lav', clr: 'Ryd fuldførte', set: 'Indstillinger', thm: 'Tema', lng: 'Sprog', drk: 'Mørkt', lgt: 'Lyst', eAll: 'Ingen opgaver', eOth: 'Intet her', pH: 'Høj', pM: 'Middel', pL: 'Lav', dtBtn: 'Dato & tid', confirm: 'Bekræft', timeLbl: 'Tid', timeOpt: 'Valgfrit', timeOn: 'Aktiveret', calClear: '✕ Ryd dato', overdue: 'Forsinket', today: 'I dag', upcoming: 'Forfalder', hr: 'Time', mn: 'Min' },
        fi: { hl: 'Tee se\n*mikä merkitsee.*', tg: 'Fokus · Priorisoida · Toteuttaa', tot: 'Yhteensä', opn: 'Avoimet', dn: 'Tehty', ph: 'Mitä pitää tehdä tänään?', med: 'Keski', hi: 'Korkea', lo: 'Matala', add: '+ Lisää', fAll: 'Kaikki', fOpn: 'Avoimet', fDn: 'Tehdyt', fHi: '● Korkea', fMed: '● Keski', fLo: '● Matala', clr: 'Tyhjennä tehdyt', set: 'Asetukset', thm: 'Teema', lng: 'Kieli', drk: 'Tumma', lgt: 'Vaalea', eAll: 'Ei tehtäviä', eOth: 'Ei mitään', pH: 'Korkea', pM: 'Keski', pL: 'Matala', dtBtn: 'Päivämäärä & aika', confirm: 'Vahvista', timeLbl: 'Aika', timeOpt: 'Valinnainen', timeOn: 'Käytössä', calClear: '✕ Tyhjennä', overdue: 'Myöhässä', today: 'Tänään', upcoming: 'Erääntyy', hr: 'Tunti', mn: 'Min' },
        el: { hl: 'Κάνε αυτό\n*που μετράει.*', tg: 'Εστίαση · Προτεραιότητα · Εκτέλεση', tot: 'Σύνολο', opn: 'Ανοιχτά', dn: 'Ολοκλ.', ph: 'Τι πρέπει να γίνει σήμερα;', med: 'Μεσαία', hi: 'Υψηλή', lo: 'Χαμηλή', add: '+ Προσθήκη', fAll: 'Όλα', fOpn: 'Ανοιχτά', fDn: 'Ολοκλ.', fHi: '● Υψηλή', fMed: '● Μεσαία', fLo: '● Χαμηλή', clr: 'Διαγραφή ολοκλ.', set: 'Ρυθμίσεις', thm: 'Θέμα', lng: 'Γλώσσα', drk: 'Σκοτεινό', lgt: 'Φωτεινό', eAll: 'Δεν υπάρχουν εργασίες', eOth: 'Τίποτα εδώ', pH: 'Υψηλή', pM: 'Μεσαία', pL: 'Χαμηλή', dtBtn: 'Ημ/νία & Ώρα', confirm: 'Επιβεβαίωση', timeLbl: 'Ώρα', timeOpt: 'Προαιρετικό', timeOn: 'Ενεργό', calClear: '✕ Διαγραφή', overdue: 'Εκπρόθεσμο', today: 'Σήμερα', upcoming: 'Λήγει', hr: 'Ώρα', mn: 'Λεπτά' },
        tr: { hl: 'Önemli\n*olanı yap.*', tg: 'Odak · Öncelik · Uygulama', tot: 'Toplam', opn: 'Açık', dn: 'Tamam', ph: 'Bugün ne yapılmalı?', med: 'Orta', hi: 'Yüksek', lo: 'Düşük', add: '+ Ekle', fAll: 'Hepsi', fOpn: 'Açık', fDn: 'Tamam', fHi: '● Yüksek', fMed: '● Orta', fLo: '● Düşük', clr: 'Tamamlananları sil', set: 'Ayarlar', thm: 'Tema', lng: 'Dil', drk: 'Koyu', lgt: 'Açık', eAll: 'Görev yok', eOth: 'Burada hiçbir şey yok', pH: 'Yüksek', pM: 'Orta', pL: 'Düşük', dtBtn: 'Tarih & Saat', confirm: 'Onayla', timeLbl: 'Saat', timeOpt: 'İsteğe bağlı', timeOn: 'Etkin', calClear: '✕ Tarihi temizle', overdue: 'Gecikmiş', today: 'Bugün', upcoming: 'Son tarih', hr: 'Saat', mn: 'Dak' },
        cs: { hl: 'Dělej to,\n*na čem záleží.*', tg: 'Soustředění · Priority · Akce', tot: 'Celkem', opn: 'Otevřené', dn: 'Hotovo', ph: 'Co je třeba dnes udělat?', med: 'Střední', hi: 'Vysoká', lo: 'Nízká', add: '+ Přidat', fAll: 'Vše', fOpn: 'Otevřené', fDn: 'Hotové', fHi: '● Vysoká', fMed: '● Střední', fLo: '● Nízká', clr: 'Vymazat dokončené', set: 'Nastavení', thm: 'Téma', lng: 'Jazyk', drk: 'Tmavé', lgt: 'Světlé', eAll: 'Žádné úkoly', eOth: 'Nic zde', pH: 'Vysoká', pM: 'Střední', pL: 'Nízká', dtBtn: 'Datum & čas', confirm: 'Potvrdit', timeLbl: 'Čas', timeOpt: 'Volitelné', timeOn: 'Zapnuto', calClear: '✕ Vymazat datum', overdue: 'Po termínu', today: 'Dnes', upcoming: 'Termín', hr: 'Hodina', mn: 'Min' },
        ro: { hl: 'Fă ceea\n*ce contează.*', tg: 'Focus · Prioritizare · Execuție', tot: 'Total', opn: 'Deschise', dn: 'Gata', ph: 'Ce trebuie făcut azi?', med: 'Medie', hi: 'Înaltă', lo: 'Scăzută', add: '+ Adaugă', fAll: 'Toate', fOpn: 'Deschise', fDn: 'Gata', fHi: '● Înaltă', fMed: '● Medie', fLo: '● Scăzută', clr: 'Șterge finalizate', set: 'Setări', thm: 'Temă', lng: 'Limbă', drk: 'Întunecat', lgt: 'Luminos', eAll: 'Nicio sarcină', eOth: 'Nimic aici', pH: 'Înaltă', pM: 'Medie', pL: 'Scăzută', dtBtn: 'Dată & Oră', confirm: 'Confirmă', timeLbl: 'Oră', timeOpt: 'Opțional', timeOn: 'Activ', calClear: '✕ Șterge data', overdue: 'Depășit', today: 'Azi', upcoming: 'Termen', hr: 'Oră', mn: 'Min' },
        hu: { hl: 'Tedd,\n*ami számít.*', tg: 'Fókusz · Prioritás · Végrehajtás', tot: 'Összes', opn: 'Nyitott', dn: 'Kész', ph: 'Mit kell ma elvégezni?', med: 'Közepes', hi: 'Magas', lo: 'Alacsony', add: '+ Hozzáad', fAll: 'Mind', fOpn: 'Nyitott', fDn: 'Kész', fHi: '● Magas', fMed: '● Közepes', fLo: '● Alacsony', clr: 'Kész törlése', set: 'Beállítások', thm: 'Téma', lng: 'Nyelv', drk: 'Sötét', lgt: 'Világos', eAll: 'Nincsenek feladatok', eOth: 'Semmi itt', pH: 'Magas', pM: 'Közepes', pL: 'Alacsony', dtBtn: 'Dátum & idő', confirm: 'Megerősít', timeLbl: 'Idő', timeOpt: 'Opcionális', timeOn: 'Aktív', calClear: '✕ Dátum törlése', overdue: 'Lejárt', today: 'Ma', upcoming: 'Határidő', hr: 'Óra', mn: 'Perc' },
        bg: { hl: 'Прави\n*което има значение.*', tg: 'Фокус · Приоритет · Действие', tot: 'Общо', opn: 'Отворени', dn: 'Готово', ph: 'Какво трябва да се направи днес?', med: 'Средно', hi: 'Висок', lo: 'Нисък', add: '+ Добави', fAll: 'Всички', fOpn: 'Отворени', fDn: 'Готово', fHi: '● Висок', fMed: '● Среден', fLo: '● Нисък', clr: 'Изчисти готовите', set: 'Настройки', thm: 'Тема', lng: 'Език', drk: 'Тъмна', lgt: 'Светла', eAll: 'Няма задачи', eOth: 'Нищо тук', pH: 'Висок', pM: 'Среден', pL: 'Нисък', dtBtn: 'Дата и час', confirm: 'Потвърди', timeLbl: 'Час', timeOpt: 'По избор', timeOn: 'Включено', calClear: '✕ Изчисти дата', overdue: 'Просрочена', today: 'Днес', upcoming: 'Краен срок', hr: 'Час', mn: 'Мин' },
        hr: { hl: 'Radi ono\n*što je važno.*', tg: 'Fokus · Prioriteti · Akcija', tot: 'Ukupno', opn: 'Otvoreni', dn: 'Gotovo', ph: 'Što treba napraviti danas?', med: 'Srednja', hi: 'Visoka', lo: 'Niska', add: '+ Dodaj', fAll: 'Svi', fOpn: 'Otvoreni', fDn: 'Gotovi', fHi: '● Visoka', fMed: '● Srednja', fLo: '● Niska', clr: 'Obriši završene', set: 'Postavke', thm: 'Tema', lng: 'Jezik', drk: 'Tamna', lgt: 'Svijetla', eAll: 'Nema zadataka', eOth: 'Ništa ovdje', pH: 'Visoka', pM: 'Srednja', pL: 'Niska', dtBtn: 'Datum i vrijeme', confirm: 'Potvrdi', timeLbl: 'Vrijeme', timeOpt: 'Neobavezno', timeOn: 'Uključeno', calClear: '✕ Obriši datum', overdue: 'Zakašnjela', today: 'Danas', upcoming: 'Rok', hr: 'Sat', mn: 'Min' },
        sk: { hl: 'Rob to,\n*na čom záleží.*', tg: 'Sústredenie · Priority · Akcia', tot: 'Celkom', opn: 'Otvorené', dn: 'Hotovo', ph: 'Čo treba urobiť dnes?', med: 'Stredná', hi: 'Vysoká', lo: 'Nízka', add: '+ Pridať', fAll: 'Všetky', fOpn: 'Otvorené', fDn: 'Hotové', fHi: '● Vysoká', fMed: '● Stredná', fLo: '● Nízka', clr: 'Vymazať dokončené', set: 'Nastavenia', thm: 'Téma', lng: 'Jazyk', drk: 'Tmavé', lgt: 'Svetlé', eAll: 'Žiadne úlohy', eOth: 'Nič tu', pH: 'Vysoká', pM: 'Stredná', pL: 'Nízka', dtBtn: 'Dátum a čas', confirm: 'Potvrdiť', timeLbl: 'Čas', timeOpt: 'Voliteľné', timeOn: 'Zapnuté', calClear: '✕ Vymazať dátum', overdue: 'Po termíne', today: 'Dnes', upcoming: 'Termín', hr: 'Hodina', mn: 'Min' },
        lt: { hl: 'Daryk tai,\n*kas svarbu.*', tg: 'Dėmesys · Prioritetai · Veiksmas', tot: 'Viso', opn: 'Atidaryti', dn: 'Atlikta', ph: 'Ką reikia padaryti šiandien?', med: 'Vidutinis', hi: 'Aukštas', lo: 'Žemas', add: '+ Pridėti', fAll: 'Visi', fOpn: 'Atidaryti', fDn: 'Atlikti', fHi: '● Aukštas', fMed: '● Vidutinis', fLo: '● Žemas', clr: 'Išvalyti atliktus', set: 'Nustatymai', thm: 'Tema', lng: 'Kalba', drk: 'Tamsi', lgt: 'Šviesi', eAll: 'Nėra užduočių', eOth: 'Čia nieko nėra', pH: 'Aukštas', pM: 'Vidutinis', pL: 'Žemas', dtBtn: 'Data ir laikas', confirm: 'Patvirtinti', timeLbl: 'Laikas', timeOpt: 'Neprivaloma', timeOn: 'Įjungta', calClear: '✕ Išvalyti datą', overdue: 'Vėluoja', today: 'Šiandien', upcoming: 'Terminas', hr: 'Valanda', mn: 'Min' },
        lv: { hl: 'Dari to,\n*kas nozīmē.*', tg: 'Fokuss · Prioritātes · Darbība', tot: 'Kopā', opn: 'Atvērti', dn: 'Gatavs', ph: 'Kas jādara šodien?', med: 'Vidējs', hi: 'Augsts', lo: 'Zems', add: '+ Pievienot', fAll: 'Visi', fOpn: 'Atvērti', fDn: 'Gatavi', fHi: '● Augsts', fMed: '● Vidējs', fLo: '● Zems', clr: 'Dzēst paveiktos', set: 'Iestatījumi', thm: 'Tēma', lng: 'Valoda', drk: 'Tumšs', lgt: 'Gaišs', eAll: 'Nav uzdevumu', eOth: 'Šeit nekā nav', pH: 'Augsts', pM: 'Vidējs', pL: 'Zems', dtBtn: 'Datums un laiks', confirm: 'Apstiprināt', timeLbl: 'Laiks', timeOpt: 'Neobligāts', timeOn: 'Iespējots', calClear: '✕ Dzēst datumu', overdue: 'Nokavēts', today: 'Šodien', upcoming: 'Termiņš', hr: 'Stunda', mn: 'Min' },
        et: { hl: 'Tee seda,\n*mis loeb.*', tg: 'Fookus · Prioriteedid · Tegevus', tot: 'Kokku', opn: 'Avatud', dn: 'Tehtud', ph: 'Mida on vaja täna teha?', med: 'Keskmine', hi: 'Kõrge', lo: 'Madal', add: '+ Lisa', fAll: 'Kõik', fOpn: 'Avatud', fDn: 'Tehtud', fHi: '● Kõrge', fMed: '● Keskmine', fLo: '● Madal', clr: 'Eemalda tehtud', set: 'Seaded', thm: 'Teema', lng: 'Keel', drk: 'Tume', lgt: 'Hele', eAll: 'Ülesandeid pole', eOth: 'Siin pole midagi', pH: 'Kõrge', pM: 'Keskmine', pL: 'Madal', dtBtn: 'Kuupäev ja kellaaeg', confirm: 'Kinnita', timeLbl: 'Kellaaeg', timeOpt: 'Valikuline', timeOn: 'Lubatud', calClear: '✕ Tühjenda kuupäev', overdue: 'Hilinenud', today: 'Täna', upcoming: 'Tähtaeg', hr: 'Tund', mn: 'Min' },
    };

    // ══════════════════════════════════════════════
    //  APP STATE
    // ══════════════════════════════════════════════
    let tasks = JSON.parse(localStorage.getItem('tk4_tasks') || '[]');
    let filter = 'all';
    let selP = 'medium';
    let lang = localStorage.getItem('tk4_lang') || 'en';
    let theme = localStorage.getItem('tk4_theme') || 'dark';
    let focusMode = localStorage.getItem('tk4_focus_mode') === 'true';
    let focusTheme = ['light', 'dark'].includes(localStorage.getItem('tk4_focus_theme'))
        ? localStorage.getItem('tk4_focus_theme')
        : 'light';
    let favs = (() => { try { const f = JSON.parse(localStorage.getItem('tk4_favs')); return Array.isArray(f) ? f : []; } catch (e) { return []; } })();
    let themeTab = 'all';
    let appliedKeys = [];

    // Study subjects
    const DEFAULT_SUBJECTS = [
        { id: 'math', key: 'math', color: '#4f8cff' },
        { id: 'arabic', key: 'arabic', color: '#e0a030' },
        { id: 'english', key: 'english', color: '#e25c8a' },
        { id: 'physics', key: 'physics', color: '#8a6cf0' },
        { id: 'chemistry', key: 'chemistry', color: '#2fb59a' },
        { id: 'biology', key: 'biology', color: '#5cb85c' },
        { id: 'computer', key: 'computer', color: '#3fa7d6' },
        { id: 'islamic', key: 'islamic', color: '#c28b4a' },
        { id: 'social', key: 'social', color: '#d9694a' },
    ];
    const SUBJ_COLORS = ['#4f8cff', '#e0a030', '#e25c8a', '#8a6cf0', '#2fb59a', '#5cb85c', '#3fa7d6', '#c28b4a', '#d9694a', '#9aa5b1'];
    let subjects = (() => { try { const s = JSON.parse(localStorage.getItem('tk4_subjects')); if (Array.isArray(s)) return s; } catch (e) { } return DEFAULT_SUBJECTS.map(s => ({ ...s })); })();
    let selSubj = null;
    let subjFilter = 'all';

    // DateTime
    let calY, calM;
    let selDate = null;   // {y,m,d}
    let selHour = 9;
    let selMin = 0;
    let selAmPm = 'AM';
    let timeOn = false;
    let popOpen = false;

    const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    const FOCUS_TX = {
        en: {
            title: 'My Tasks', placeholder: 'What needs to be done?', add: 'Add',
            settings: 'Focus settings', theme: 'Theme', light: 'Light', dark: 'Dark',
            return: 'Back to full mode', enter: 'Focus mode',
            complete: 'Mark task as complete', reopen: 'Mark task as active', delete: 'Delete task',
        },
        ar: {
            title: 'مهامي', placeholder: 'ما الذي ينبغي إنجازه؟', add: 'إضافة',
            settings: 'إعدادات وضع التركيز', theme: 'المظهر', light: 'فاتح', dark: 'غامق',
            return: 'العودة إلى الوضع الأساسي', enter: 'وضع التركيز',
            complete: 'إنجاز المهمة', reopen: 'إعادة فتح المهمة', delete: 'حذف المهمة',
        },
    };

    function tr(k) { return (TX[lang] || TX.en)[k] || TX.en[k] || k; }
    function focusTr(k) { return (FOCUS_TX[lang] || FOCUS_TX.en)[k] || FOCUS_TX.en[k] || k; }
    function save() { localStorage.setItem('tk4_tasks', JSON.stringify(tasks)); }

    function updateFocusLabels() {
        document.getElementById('focus-title').textContent = focusTr('title');
        document.getElementById('focus-input').placeholder = focusTr('placeholder');
        document.getElementById('focus-add').textContent = focusTr('add');
        document.getElementById('focus-theme-label').textContent = focusTr('theme');
        document.getElementById('focus-theme-light').textContent = focusTr('light');
        document.getElementById('focus-theme-dark').textContent = focusTr('dark');
        document.getElementById('focus-return').textContent = focusTr('return');
        document.getElementById('focus-settings-btn').title = focusTr('settings');
        document.getElementById('focus-settings-btn').setAttribute('aria-label', focusTr('settings'));
        document.getElementById('focus-mode-btn').title = focusTr('enter');
        document.getElementById('focus-mode-btn').setAttribute('aria-label', focusTr('enter'));
    }

    function setFocusTheme(nextTheme) {
        if (nextTheme !== 'light' && nextTheme !== 'dark') return;
        focusTheme = nextTheme;
        localStorage.setItem('tk4_focus_theme', focusTheme);
        document.documentElement.setAttribute('data-focus-theme', focusTheme);
        document.getElementById('focus-theme-light').setAttribute('aria-pressed', String(focusTheme === 'light'));
        document.getElementById('focus-theme-dark').setAttribute('aria-pressed', String(focusTheme === 'dark'));
    }

    function toggleFocusSettings() {
        const panel = document.getElementById('focus-settings');
        const isOpen = panel.hidden;
        panel.hidden = !isOpen;
        document.getElementById('focus-settings-btn').setAttribute('aria-expanded', String(isOpen));
    }

    function setFocusMode(enabled, moveFocus = true) {
        const focusView = document.getElementById('focus-view');
        const page = document.querySelector('.page');
        const focusHadFocus = focusView.contains(document.activeElement);
        const pageHadFocus = page.contains(document.activeElement);
        focusMode = enabled;
        localStorage.setItem('tk4_focus_mode', String(enabled));
        document.body.classList.toggle('focus-mode', enabled);
        if (enabled) {
            focusView.setAttribute('aria-hidden', 'false');
            if (moveFocus || pageHadFocus) document.getElementById('focus-input').focus();
            page.setAttribute('aria-hidden', 'true');
        } else {
            page.setAttribute('aria-hidden', 'false');
            document.getElementById('focus-settings').hidden = true;
            document.getElementById('focus-settings-btn').setAttribute('aria-expanded', 'false');
            if (moveFocus || focusHadFocus) document.getElementById('focus-mode-btn').focus();
            focusView.setAttribute('aria-hidden', 'true');
        }
        renderFocusTasks();
    }

    // ══════════════════════════════════════════════
    //  THEME
    // ══════════════════════════════════════════════
    // Palettes are real Color Hunt palettes (colorhunt.co). p = the 4 hex codes in Color Hunt's order (the palette
    // page is colorhunt.co/palette/<the 4 codes joined>), cat = the Color Hunt category it is listed under.
    // r = which palette color plays each role: [background, card, accent, text]. A role is a palette index, or a
    // shade built from the palette's own colors: ['mix', i, j, t] blends p[i] toward p[j]; ['shade', i, t] darkens p[i].
    // a2 = optional palette index used as the lighter accent (hover). 'dark' and 'light' are the app's original themes.
    const THEMES = [
        { id: 'dark', builtin: true, m: 'dark', c: ['#0a0a0a', '#1e1e1e', '#d4a843', '#f2efe8'] },
        { id: 'coalteal', n: 'Coal Teal', na: 'فحم وفيروزي', cat: 'Popular', m: 'dark', p: '222831 393E46 00ADB5 EEEEEE', r: [0, 1, 2, 3] },
        { id: 'coalsand', n: 'Coal & Sand', na: 'فحم ورمل', cat: 'Dark', m: 'dark', p: '222831 393E46 948979 DFD0B8', r: [0, 1, 2, 3] },
        { id: 'navykhaki', n: 'Deep Navy Khaki', na: 'كحلي وكاكي', cat: 'Dark', m: 'dark', p: '021526 03346E 6EACDA E2E2B6', r: [0, 1, 2, 3] },
        { id: 'forestnoir', n: 'Forest Noir', na: 'غابة داكنة', cat: 'Dark', m: 'dark', p: '181C14 3C3D37 697565 ECDFCC', r: [0, ['mix', 0, 1, 0.5], 2, 3] },
        { id: 'deepteal', n: 'Deep Teal Night', na: 'ليل فيروزي', cat: 'Trending', m: 'dark', p: '131B2B 2F4A63 5B91A3 CFEAE0', r: [0, ['mix', 0, 1, 0.7], 2, 3] },
        { id: 'oceanblue', n: 'Ocean Blue', na: 'أزرق المحيط', cat: 'Trending', m: 'dark', p: '1B365D 005A9C 60C1E5 A0E0EF', r: [0, 1, 2, 3] },
        { id: 'mintsaber', n: 'Mint Saber', na: 'نعناع نيون', cat: 'Neon', m: 'dark', p: '211951 836FFF 15F5BA F0F3FF', r: [0, ['mix', 0, 1, 0.28], 2, 3], a2: 1 },
        { id: 'espresso', n: 'Espresso', na: 'إسبريسو', cat: 'Vintage', m: 'dark', p: 'FFF8F0 C08552 8C5A3C 4B2E2B', r: [3, ['mix', 3, 2, 0.3], 1, 0], a2: 2 },
        { id: 'orangeslate', n: 'Orange Slate', na: 'برتقالي وأردوازي', cat: 'Retro', m: 'dark', p: 'FE7743 273F4F 447D9B D7D7D7', r: [1, ['mix', 1, 2, 0.3], 0, 3] },
        { id: 'olivevintage', n: 'Olive Vintage', na: 'زيتوني قديم', cat: 'Vintage', m: 'dark', p: '41431B AEB784 E3DBBB F8F3E1', r: [0, ['mix', 0, 1, 0.2], 1, 3] },
        { id: 'navymustard', n: 'Navy & Mustard', na: 'كحلي وخردل', cat: 'Vintage', m: 'dark', p: '1A3263 547792 FAB95B E8E2DB', r: [0, ['mix', 0, 1, 0.35], 2, 3] },
        { id: 'light', builtin: true, m: 'light', c: ['#f4efe5', '#ffffff', '#8a5c0e', '#18140d'] },
        { id: 'blueprint', n: 'Blueprint Navy', na: 'أزرق هندسي', cat: 'Popular', m: 'light', p: 'F9F7F7 DBE2EF 3F72AF 112D4E', r: [1, 0, 2, 3] },
        { id: 'tealfrost', n: 'Teal Frost', na: 'صقيع فيروزي', cat: 'Trending', m: 'light', p: '071B2B 167D8D B9E4E8 EEEEEE', r: [2, 3, 1, 0] },
        { id: 'warmsand', n: 'Warm Sand', na: 'رمل دافئ', cat: 'Popular', m: 'light', p: 'AD8B73 CEAB93 E3CAA5 FFFBE9', r: [2, 3, ['shade', 0, 0.25], ['shade', 0, 0.62]], a2: 1 },
        { id: 'lavtwilight', n: 'Lavender Twilight', na: 'غسق لافندر', cat: 'Popular', m: 'light', p: 'F4EEFF DCD6F7 A6B1E1 424874', r: [1, 0, 3, ['shade', 3, 0.45]], a2: 2 },
        { id: 'rosemaroon', n: 'Rose & Maroon', na: 'وردي وعنابي', cat: 'Warm', m: 'light', p: 'FCF5EE FFC4C4 EE6983 850E35', r: [1, 0, 3, ['shade', 3, 0.5]], a2: 2 },
        { id: 'khaki', n: 'Khaki Parchment', na: 'رق كاكي', cat: 'Vintage', m: 'light', p: '8A7650 8E977D ECE7D1 DBCEA5', r: [3, 2, ['shade', 0, 0.1], ['shade', 0, 0.6]], a2: 1 },
        { id: 'matcha', n: 'Matcha & Moss', na: 'ماتشا وطحلب', cat: 'Pastel', m: 'light', p: 'F1F3E0 D2DCB6 A1BC98 778873', r: [1, 0, ['shade', 3, 0.12], ['shade', 3, 0.62]], a2: 2 },
    ];

    THEMES.forEach(t => {
        if (t.builtin) return;
        t.p = t.p.split(' ').map(h => '#' + h);
        const role = x => typeof x === 'number' ? t.p[x] : x[0] === 'mix' ? mix(t.p[x[1]], t.p[x[2]], x[3]) : mix(t.p[x[1]], '#000000', x[2]);
        t.c = t.r.map(role);
        t.acc2 = t.a2 !== undefined ? t.p[t.a2] : null;
        t.code = t.p.map(h => h.slice(1).toLowerCase()).join('');
    });
    favs = favs.filter(id => THEMES.some(t => t.id === id));  // drop favorites of themes that no longer exist
    const CAT_AR = { Popular: 'الأكثر شعبية', Dark: 'داكن', Neon: 'نيون', Retro: 'ريترو', Vintage: 'فينتج', Warm: 'دافئ', Pastel: 'باستيل', Trending: 'رائج' };
    function catName(t) { return lang === 'ar' ? CAT_AR[t.cat] || t.cat : t.cat; }

    function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    function rgb2hex(a) { return '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join(''); }
    function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); }
    function rgba(h, a) { const [r, g, b] = hex2rgb(h); return `rgba(${r}, ${g}, ${b}, ${a})`; }
    function lum(h) { const [r, g, b] = hex2rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }

    function themeVars(t) {
        const [bg, card, acc, txt] = t.c, dark = t.m === 'dark';
        return {
            '--bg': bg,
            '--bg2': mix(bg, card, 0.35),
            '--surface': mix(bg, card, 0.6),
            '--card': card,
            '--border': mix(card, txt, dark ? 0.14 : 0.12),
            '--border2': mix(card, txt, dark ? 0.28 : 0.25),
            '--accent': acc,
            '--accent2': t.acc2 || mix(acc, '#ffffff', 0.18),
            '--accent-dim': rgba(acc, dark ? 0.12 : 0.09),
            '--accent-dim2': rgba(acc, dark ? 0.2 : 0.16),
            '--cal-today': rgba(acc, dark ? 0.18 : 0.14),
            '--text': txt,
            '--text2': mix(txt, bg, 0.22),
            '--muted': mix(txt, bg, 0.55),
            '--pop-bg': card,
            '--shadow': dark ? '0 24px 64px rgba(0, 0, 0, 0.7)' : '0 24px 64px rgba(0, 0, 0, 0.14)',
            '--grain': dark ? '0.055' : '0.035',
            '--on-accent': lum(acc) > 0.179 ? '#0a0a0a' : '#ffffff',
        };
    }

    function themeName(t) { return t.id === 'dark' ? tr('drk') : t.id === 'light' ? tr('lgt') : (lang === 'ar' && t.na ? t.na : t.n); }
    function isFav(id) { return favs.includes(id); }

    function setTheme(id) {
        const t = THEMES.find(x => x.id === id) || THEMES[0];
        theme = t.id; localStorage.setItem('tk4_theme', t.id);
        const root = document.documentElement;
        appliedKeys.forEach(k => root.style.removeProperty(k)); appliedKeys = [];
        root.setAttribute('data-theme', t.m);
        if (!t.builtin) {
            const v = themeVars(t);
            Object.entries(v).forEach(([k, val]) => root.style.setProperty(k, val));
            appliedKeys = Object.keys(v);
        }
        buildThemeGrid();
    }

    function setThemeTab(k) { themeTab = k; buildThemeGrid(); }

    function toggleFav(id, e) {
        if (e) e.stopPropagation();
        favs = isFav(id) ? favs.filter(x => x !== id) : [...favs, id];
        localStorage.setItem('tk4_favs', JSON.stringify(favs));
        buildThemeGrid();
    }

    function buildThemeGrid() {
        const tabs = [['all', 'thAll'], ['fav', 'thFav'], ['dark', 'thDark'], ['light', 'thLight']];
        document.getElementById('theme-tabs').innerHTML = tabs.map(([k, l]) =>
            `<button class="t-tab${themeTab === k ? ' active' : ''}" onclick="setThemeTab('${k}')">${k === 'fav' ? '★ ' : ''}${tr(l)}</button>`).join('');
        let list = THEMES;
        if (themeTab === 'fav') list = THEMES.filter(t => isFav(t.id));
        else if (themeTab === 'dark' || themeTab === 'light') list = THEMES.filter(t => t.m === themeTab);
        const g = document.getElementById('theme-grid');
        if (!list.length) { g.innerHTML = `<p class="theme-empty">${tr('favNone')}</p>`; return; }
        g.innerHTML = list.map(t => {
            const v = themeVars(t), f = isFav(t.id);
            return `<div class="theme-card${t.id === theme ? ' on' : ''}" onclick="setTheme('${t.id}')">
  <div class="theme-prev tp" style="--pb:${t.c[0]};--pa:${t.c[2]};--pt:${t.c[3]};--pbd:${v['--border']}"></div>
  <div class="theme-row"><span class="theme-name">${themeName(t)}</span>
    <button class="fav-star${f ? ' on' : ''}" title="${tr(f ? 'favRem' : 'favAdd')}" onclick="toggleFav('${t.id}',event)">${f ? '★' : '☆'}</button></div>
  ${t.builtin ? `<span class="theme-cat">${tr('thDefault')}</span>` : `<a class="theme-cat" href="https://colorhunt.co/palette/${t.code}" target="_blank" rel="noopener" title="Color Hunt" onclick="event.stopPropagation()">${catName(t)} ↗</a>`}
</div>`;
        }).join('');
    }

    // ══════════════════════════════════════════════
    //  STUDY SUBJECTS
    // ══════════════════════════════════════════════
    function saveSubjects() { localStorage.setItem('tk4_subjects', JSON.stringify(subjects)); }
    function subjById(id) { return id ? subjects.find(s => s.id === id) || null : null; }
    function subjName(s) { return s.name || tr('sub_' + s.key); }
    function subjChip(t) { const s = subjById(t.subject); return s ? `<span class="subj-chip" style="--sc:${s.color}">${esc(subjName(s))}</span>` : ''; }

    function updateSubjBtn() {
        const s = subjById(selSubj);
        document.getElementById('subj-btn').classList.toggle('has-dt', !!s);
        document.getElementById('subj-btn-txt').textContent = s ? subjName(s) : tr('subject');
    }
    function buildSubjPop() {
        document.getElementById('subj-pop').innerHTML =
            `<button class="subj-opt${selSubj === null ? ' on' : ''}" onclick="selectSubject(null)"><span class="subj-dot"></span>${tr('subNone')}</button>` +
            subjects.map(s => `<button class="subj-opt${selSubj === s.id ? ' on' : ''}" style="--sc:${s.color}" onclick="selectSubject('${s.id}')"><span class="subj-dot"></span>${esc(subjName(s))}</button>`).join('');
    }
    function toggleSubjPop(e) {
        e.stopPropagation();
        const p = document.getElementById('subj-pop'), wasOpen = p.classList.contains('open');
        closePop(); buildSubjPop();
        p.classList.toggle('open', !wasOpen);
    }
    function closeSubjPop() { document.getElementById('subj-pop').classList.remove('open'); }
    function selectSubject(id) { selSubj = id; updateSubjBtn(); buildSubjPop(); closeSubjPop(); }

    function renderSubjList() {
        document.getElementById('sub-list').innerHTML = subjects.map(s =>
            `<span class="sub-item" style="--sc:${s.color}"><span class="subj-dot"></span>${esc(subjName(s))}<button title="${tr('subDel')}" onclick="delSubject('${s.id}')">✕</button></span>`).join('');
    }
    function addSubject() {
        const inp = document.getElementById('sub-input'), name = inp.value.trim();
        if (!name) { inp.focus(); return; }
        if (subjects.some(s => subjName(s).toLowerCase() === name.toLowerCase())) { inp.select(); return; }
        subjects.push({ id: 'c' + Date.now(), name, color: SUBJ_COLORS[subjects.length % SUBJ_COLORS.length] });
        saveSubjects(); inp.value = '';
        renderSubjList(); buildSubjPop(); render();
    }
    function delSubject(id) {
        if (!confirm(tr('subDelConfirm'))) return;
        subjects = subjects.filter(s => s.id !== id);
        tasks.forEach(t => { if (t.subject === id) t.subject = null; });
        if (selSubj === id) selSubj = null;
        if (subjFilter === id) subjFilter = 'all';
        saveSubjects(); save();
        renderSubjList(); buildSubjPop(); updateSubjBtn(); render();
    }
    function setSubjFilter(id) { subjFilter = id; render(); }
    function renderSubjFilters() {
        const el = document.getElementById('subj-filters'), counts = {};
        tasks.forEach(t => { if (subjById(t.subject)) counts[t.subject] = (counts[t.subject] || 0) + 1; });
        const used = subjects.filter(s => counts[s.id]);
        if (subjFilter !== 'all' && !counts[subjFilter]) subjFilter = 'all';
        if (!used.length) { el.innerHTML = ''; return; }
        el.innerHTML = `<button class="sf-btn${subjFilter === 'all' ? ' active' : ''}" onclick="setSubjFilter('all')">${tr('subAll')}</button>` +
            used.map(s => `<button class="sf-btn${subjFilter === s.id ? ' active' : ''}" style="--sc:${s.color}" onclick="setSubjFilter('${s.id}')"><span class="subj-dot"></span>${esc(subjName(s))} <span class="sf-n">${counts[s.id]}</span></button>`).join('');
    }

    // ══════════════════════════════════════════════
    //  LANGUAGE
    // ══════════════════════════════════════════════
    function applyLang(code) {
        lang = code; localStorage.setItem('tk4_lang', code);
        const L = LANGS.find(l => l.c === code) || LANGS[0];
        document.documentElement.lang = code;
        document.documentElement.dir = L.d;
        updateFocusLabels();
        const raw = tr('hl');
        document.getElementById('hl').innerHTML = raw.replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
        document.getElementById('tg').textContent = tr('tg');
        document.getElementById('l-total').textContent = tr('tot');
        document.getElementById('l-open').textContent = tr('opn');
        document.getElementById('l-done').textContent = tr('dn');
        document.getElementById('task-input').placeholder = tr('ph');
        document.getElementById('pill-med').textContent = tr('med');
        document.getElementById('pill-high').textContent = tr('hi');
        document.getElementById('pill-low').textContent = tr('lo');
        document.getElementById('btn-add').textContent = tr('add');
        document.getElementById('f-all').textContent = tr('fAll');
        document.getElementById('f-open').textContent = tr('fOpn');
        document.getElementById('f-done').textContent = tr('fDn');
        document.getElementById('f-high').textContent = tr('fHi');
        document.getElementById('f-medium').textContent = tr('fMed');
        document.getElementById('f-low').textContent = tr('fLo');
        document.getElementById('btn-clr').textContent = tr('clr');
        document.getElementById('d-title').textContent = tr('set');
        document.getElementById('d-thm-lbl').childNodes[0].textContent = tr('thm') + ' ';
        document.getElementById('d-lng-lbl').childNodes[0].textContent = tr('lng') + ' ';
        document.getElementById('d-sub-lbl').childNodes[0].textContent = tr('subTitle') + ' ';
        document.getElementById('sub-input').placeholder = tr('subAddPh');
        document.getElementById('sub-add-btn').textContent = tr('subAdd');
        buildThemeGrid();
        buildSubjPop(); renderSubjList(); updateSubjBtn();
        document.getElementById('time-lbl').textContent = tr('timeLbl');
        document.getElementById('time-chk-lbl').textContent = timeOn ? tr('timeOn') : tr('timeOpt');
        document.getElementById('cal-clear-btn').textContent = tr('calClear');
        document.getElementById('dt-confirm').textContent = tr('confirm');
        document.getElementById('lbl-hr').textContent = tr('hr');
        document.getElementById('lbl-min').textContent = tr('mn');
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('on', b.dataset.c === code));
        updateDtBtn();
        buildCal();
        render();
    }

    // ══════════════════════════════════════════════
    //  DRAWER
    // ══════════════════════════════════════════════
    function buildGrid() {
        document.getElementById('lang-grid').innerHTML = LANGS.map(l => `
<button class="lang-btn ${l.c === lang ? 'on' : ''}" data-c="${l.c}" onclick="applyLang('${l.c}')">
  <span class="lang-flag">${l.f}</span>
  <span class="lang-info"><span class="lang-nat">${l.n}</span><span class="lang-en">${l.e}</span></span>
</button>`).join('');
    }
    function openDrawer() { buildGrid(); document.getElementById('overlay').classList.add('open'); }
    function closeDrawer() { document.getElementById('overlay').classList.remove('open'); }
    function bgClose(e) { if (e.target === e.currentTarget) closeDrawer(); }
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeDrawer(); closePop(); closeSubjPop();
            if (!document.getElementById('focus-settings').hidden) {
                document.getElementById('focus-settings').hidden = true;
                document.getElementById('focus-settings-btn').setAttribute('aria-expanded', 'false');
            }
        }
    });

    // ══════════════════════════════════════════════
    //  CALENDAR
    // ══════════════════════════════════════════════
    function initCal() { const n = new Date(); calY = n.getFullYear(); calM = n.getMonth(); }

    function shiftMonth(d) {
        calM += d;
        if (calM > 11) { calM = 0; calY++; }
        if (calM < 0) { calM = 11; calY--; }
        buildCal();
    }

    function buildCal() {
        const now = new Date();
        const tY = now.getFullYear(), tM = now.getMonth(), tD = now.getDate();
        document.getElementById('cal-lbl').textContent = MON[calM] + ' ' + calY;
        document.getElementById('cal-dow').innerHTML = DOW.map(d => `<span>${d}</span>`).join('');
        const first = new Date(calY, calM, 1).getDay();
        const total = new Date(calY, calM + 1, 0).getDate();
        let html = '';
        for (let i = 0; i < first; i++) html += `<div class="cc cc-empty"></div>`;
        for (let d = 1; d <= total; d++) {
            const isToday = d === tD && calM === tM && calY === tY;
            const isPast = new Date(calY, calM, d) < new Date(tY, tM, tD);
            const isSel = selDate && selDate.y === calY && selDate.m === calM && selDate.d === d;
            let cls = 'cc';
            if (isToday) cls += ' cc-today';
            if (isPast) cls += ' cc-past';
            if (isSel) cls += ' cc-sel';
            const click = isPast ? '' : `onclick="pickDay(${d})"`;
            html += `<div class="${cls}" ${click}>${d}</div>`;
        }
        document.getElementById('cal-cells').innerHTML = html;
        document.getElementById('cal-clear-btn').classList.toggle('show', !!selDate);
    }

    function pickDay(d) {
        selDate = { y: calY, m: calM, d };
        buildCal();
    }

    function clearDT() {
        selDate = null;
        timeOn = false;
        document.getElementById('time-chk').checked = false;
        document.getElementById('clock-display').classList.remove('show');
        document.getElementById('time-chk-lbl').textContent = tr('timeOpt');
        updateDtBtn();
        buildCal();
    }

    // ══════════════════════════════════════════════
    //  TIME SPINNER  (fixed +/− buttons)
    // ══════════════════════════════════════════════
    function spinHour(dir) {
        selHour += dir;
        if (selHour > 12) selHour = 1;
        if (selHour < 1) selHour = 12;
        document.getElementById('val-hour').textContent = String(selHour).padStart(2, '0');
    }
    function spinMin(dir) {
        selMin += dir * 5;
        if (selMin >= 60) selMin = 0;
        if (selMin < 0) selMin = 55;
        document.getElementById('val-min').textContent = String(selMin).padStart(2, '0');
    }
    function setAmPm(v) {
        selAmPm = v;
        document.getElementById('ampm-am').classList.toggle('on', v === 'AM');
        document.getElementById('ampm-pm').classList.toggle('on', v === 'PM');
    }
    function onTimeToggle() {
        timeOn = document.getElementById('time-chk').checked;
        document.getElementById('clock-display').classList.toggle('show', timeOn);
        document.getElementById('time-chk-lbl').textContent = timeOn ? tr('timeOn') : tr('timeOpt');
    }

    // ══════════════════════════════════════════════
    //  POPOVER
    // ══════════════════════════════════════════════
    function togglePop(e) { e.stopPropagation(); popOpen ? closePop() : openPop(); }
    function openPop() { closeSubjPop(); popOpen = true; buildCal(); document.getElementById('dt-pop').classList.add('open'); }
    function closePop() { popOpen = false; document.getElementById('dt-pop').classList.remove('open'); }
    document.addEventListener('click', e => {
        if (!popOpen) return;
        const pop = document.getElementById('dt-pop');
        const btn = document.getElementById('dt-btn');
        if (!pop.contains(e.target) && !btn.contains(e.target)) closePop();
    });

    document.addEventListener('click', e => {
        const pop = document.getElementById('subj-pop'), btn = document.getElementById('subj-btn');
        if (!pop.contains(e.target) && !btn.contains(e.target)) closeSubjPop();
    });

    function confirmDT() { updateDtBtn(); closePop(); }

    function fmtDueFull() {
        if (!selDate) return null;
        let s = selDate.d + ' ' + MON[selDate.m].slice(0, 3) + ' ' + selDate.y;
        if (timeOn) {
            s += ' · ' + String(selHour).padStart(2, '0') + ':' + String(selMin).padStart(2, '0') + ' ' + selAmPm;
        }
        return s;
    }

    function getDueTs() {
        if (!selDate) return null;
        if (timeOn) {
            let h = selHour;
            if (selAmPm === 'PM' && h < 12) h += 12;
            if (selAmPm === 'AM' && h === 12) h = 0;
            return new Date(selDate.y, selDate.m, selDate.d, h, selMin).getTime();
        }
        return new Date(selDate.y, selDate.m, selDate.d, 23, 59, 59).getTime();
    }

    function updateDtBtn() {
        const btn = document.getElementById('dt-btn');
        const txt = document.getElementById('dt-btn-txt');
        if (selDate) {
            btn.classList.add('has-dt');
            let lbl = selDate.d + ' ' + MON[selDate.m].slice(0, 3);
            if (timeOn) lbl += ' ' + String(selHour).padStart(2, '0') + ':' + String(selMin).padStart(2, '0') + ' ' + selAmPm;
            txt.textContent = lbl;
        } else {
            btn.classList.remove('has-dt');
            txt.textContent = tr('dtBtn');
        }
    }

    // ══════════════════════════════════════════════
    //  PRIORITY
    // ══════════════════════════════════════════════
    function selectPriority(p) {
        selP = p;
        const map = { medium: 'pill-med', high: 'pill-high', low: 'pill-low' };
        Object.entries(map).forEach(([v, id]) => {
            document.getElementById(id).className = 'pill' + (v === p ? ' sel-' + v : '');
        });
    }

    // ══════════════════════════════════════════════
    //  TASKS
    // ══════════════════════════════════════════════
    function addTask() {
        const inp = document.getElementById(focusMode ? 'focus-input' : 'task-input');
        const txt = inp.value.trim();
        if (!txt) { inp.focus(); return; }
        tasks.unshift({
            id: Date.now(), text: txt, priority: selP, done: false,
            created: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
            dueLabel: fmtDueFull(),
            dueTs: getDueTs(),
            subject: selSubj,
        });
        save(); render();
        inp.value = ''; inp.focus();
        selDate = null; timeOn = false;
        document.getElementById('time-chk').checked = false;
        document.getElementById('clock-display').classList.remove('show');
        document.getElementById('time-chk-lbl').textContent = tr('timeOpt');
        updateDtBtn(); buildCal();
    }

    function toggleDone(id) {
        const t = tasks.find(t => t.id === id);
        if (t) { t.done = !t.done; save(); render(); }
    }
    function delTask(id) {
        if (focusMode) {
            tasks = tasks.filter(t => t.id !== id);
            save(); render();
            return;
        }
        const el = document.querySelector(`#task-list [data-id="${id}"]`);
        if (!el) return;
        el.classList.add('removing');
        el.addEventListener('animationend', () => { tasks = tasks.filter(t => t.id !== id); save(); render(); }, { once: true });
    }
    function setFilter(f, btn) {
        filter = f;
        document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); render();
    }
    function clearDone() { tasks = tasks.filter(t => !t.done); save(); render(); }
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function pLabel(p) { return p === 'high' ? tr('pH') : p === 'medium' ? tr('pM') : tr('pL'); }

    function dueBadge(t) {
        if (!t.dueTs || t.done) return '';
        const now = Date.now();
        const todayEnd = new Date(); todayEnd.setHours(23, 59, 59, 999);
        const dueD = new Date(t.dueTs);
        if (t.dueTs < now) return `<span class="due-chip overdue-c">⚠ ${tr('overdue')}: ${t.dueLabel}</span>`;
        if (dueD <= todayEnd) return `<span class="due-chip today-c">◷ ${tr('today')}: ${t.dueLabel}</span>`;
        return `<span class="due-chip upcoming">◷ ${tr('upcoming')}: ${t.dueLabel}</span>`;
    }
    function isOverdue(t) { return t.dueTs && !t.done && t.dueTs < Date.now(); }

    function renderFocusTasks() {
        const list = document.getElementById('focus-task-list');
        if (!list) return;
        list.innerHTML = tasks.map(t => `
            <div class="focus-task${t.done ? ' done' : ''}" data-id="${t.id}">
                <button class="focus-task-check" type="button" aria-pressed="${t.done}"
                    aria-label="${focusTr(t.done ? 'reopen' : 'complete')}" onclick="toggleDone(${t.id})">${t.done ? '✓' : ''}</button>
                <span class="focus-task-text">${esc(t.text)}</span>
                <button class="focus-task-delete" type="button" aria-label="${focusTr('delete')}"
                    onclick="delTask(${t.id})">✕</button>
            </div>`).join('');
    }

    function render() {
        renderFocusTasks();
        renderSubjFilters();
        let vis = tasks;
        if (filter === 'open') vis = tasks.filter(t => !t.done);
        if (filter === 'done') vis = tasks.filter(t => t.done);
        if (filter === 'high') vis = tasks.filter(t => t.priority === 'high');
        if (filter === 'medium') vis = tasks.filter(t => t.priority === 'medium');
        if (filter === 'low') vis = tasks.filter(t => t.priority === 'low');

        if (subjFilter !== 'all') vis = vis.filter(t => t.subject === subjFilter);

        document.getElementById('s-total').textContent = tasks.length;
        document.getElementById('s-open').textContent = tasks.filter(t => !t.done).length;
        document.getElementById('s-done').textContent = tasks.filter(t => t.done).length;

        const list = document.getElementById('task-list');
        if (!vis.length) {
            list.innerHTML = `<div class="empty"><span class="empty-glyph">∅</span><p class="empty-txt">${filter === 'all' && subjFilter === 'all' ? tr('eAll') : tr('eOth')}</p></div>`;
            return;
        }
        list.innerHTML = vis.map(t => `
<div class="task${t.done ? ' done' : ''}${isOverdue(t) ? ' overdue' : ''}" data-id="${t.id}" data-p="${t.priority}">
  <div class="task-bar"></div>
  <div class="chk${t.done ? ' on' : ''}" onclick="toggleDone(${t.id})"></div>
  <div class="task-body">
    <div class="task-txt">${esc(t.text)}</div>
    <div class="task-meta">
      <span class="p-badge">${pLabel(t.priority)}</span>
      ${subjChip(t)}
      <span class="task-created">${t.created}</span>
      ${t.dueLabel ? dueBadge(t) : ''}
    </div>
  </div>
  <button class="del" onclick="delTask(${t.id})">✕</button>
</div>`).join('');
    }

    setInterval(render, 60000);
    document.getElementById('task-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
    document.getElementById('focus-compose').addEventListener('submit', e => { e.preventDefault(); addTask(); });
    document.getElementById('sub-input').addEventListener('keydown', e => { if (e.key === 'Enter') addSubject(); });

    // ══════════════════════════════════════════════
    //  INIT
    // ══════════════════════════════════════════════
    initCal();
    setTheme(theme);
    applyLang(lang);
    setFocusTheme(focusTheme);
    setFocusMode(focusMode, false);
