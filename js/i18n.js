// ── Translations: English / اردو / العربية ──────────────────────────────────
var I18N = {

en: {
  app_name: "Hifz Revival",
  tagline: "Re-memorize the Qur'an, one page at a time",
  ayah: "“And We have certainly made the Qur'an easy to remember. So is there anyone who will be mindful?” — 54:17",
  // auth
  signin: "Sign in", signup: "Create account", email: "Email", password: "Password",
  guest: "Continue without an account", signout: "Sign out",
  auth_or: "or", check_email: "Account created — check your email to confirm, then sign in.",
  auth_error: "Sign-in failed: ", guest_banner: "Progress is saved on this device only. Sign in to sync it across devices.",
  // tabs
  tab_today: "Today", tab_progress: "Progress Map", tab_community: "Community", tab_plan: "The Plan",
  // stats
  s_pages: "pages memorized", s_pct: "of the mushaf", s_solid: "pages solid", s_finish: "projected finish",
  s_done: "Done — maintain!",
  // today
  t_listen: "Listen (5 min)", t_listen_d: "Play today's portion 2–3× with your qari, reading along.",
  t_sabaq: "Sabaq — new portion (15 min)", t_sabaq_d: "Memorize today's new half-page (or current revival pages).",
  t_sabqi: "Sabqi — last 7 days (10 min)", t_sabqi_d: "Recite this week's new material from memory.",
  t_manzil: "Manzil — old review (10 min)", t_manzil_d: "Recite 4–5 pages from your long-term rotation.",
  streak_pre: "🔥 Streak:", streak_post: "day(s) with a full session",
  session_html: `<h2>Session guide (~40 min)</h2>
    <table class="sched">
      <tr><th>Min</th><th>Block</th><th>What to do</th></tr>
      <tr><td>0–5</td><td>Listen</td><td>Play today's new portion 2–3× from your chosen qari while reading along.</td></tr>
      <tr><td>5–20</td><td>Sabaq (new)</td><td>Memorize line by line: read a line 5× looking, 5× from memory, chain lines together, then recite the full portion 3× without looking.</td></tr>
      <tr><td>20–30</td><td>Sabqi (recent)</td><td>Recite the last 7 days of new material from memory. Anything shaky gets an extra pass.</td></tr>
      <tr><td>30–40</td><td>Manzil (old)</td><td>Recite 4–5 pages from your long-term rotation. Cycle through everything memorized so far.</td></tr>
    </table>
    <p class="note">Friday: no new sabaq — use the full session for review and recite the week's new material to a partner or a recitation app.</p>`,
  // progress
  p_overall: "Overall progress", l_reviving: "Reviving / learning", l_memorized: "Memorized (needs review)", l_solid: "Solid",
  p_pace: "Pace:", pace_half: "Half page / day", pace_one: "1 page / day", pace_15: "1.5 pages / day",
  p_mushaf: "Mushaf:", m_16: "16-line Indo-Pak (548 pg)", m_15: "15-line Madani (604 pg)", m_custom: "Custom…",
  p_seed: "Mark my retained portions (Juz 1–2½ + 29–30)",
  p_note: "Tap a page to cycle its state: blank → reviving → memorized → solid → blank. Use the per-juz buttons for bulk changes. If your mushaf's last page number differs, pick Custom and enter it.",
  juz: "Juz", pg: "pg",
  cap_solid: "solid", cap_mem: "memorized", cap_rev: "reviving", cap_togo: "to go",
  b_rev: "Set juz: reviving", b_mem: "Set juz: memorized", b_solid: "Set juz: solid", b_clear: "Clear juz",
  // community
  c_title: "The worldwide effort", c_users: "people on this journey", c_pages_total: "pages memorized together",
  c_leaders: "Streak leaderboard", c_days: "day streak", c_pages_short: "pages",
  c_share: "Share my streak on the public leaderboard", c_name: "Display name",
  c_save: "Save", c_saved: "Saved ✓",
  c_signin: "Sign in to join the leaderboard and sync your progress.",
  c_nocfg: "Community features need the site owner to configure Supabase in js/config.js.",
  c_empty: "No shared streaks yet — be the first!",
  // plan
  plan_html: `
  <div class="card"><h2>Who this plan is for</h2>
    <p>You completed hifz before and lost some or most of it. Re-memorization is typically 2–4× faster than first-time hifz — the pathways are dormant, not gone. This plan assumes <b>30–45 minutes daily</b> and works with any mushaf layout (set yours on the Progress Map).</p></div>
  <div class="card"><h2><span class="pill">Phase 1</span>Revival — weeks 1–6</h2>
    <p>Before adding anything new, make whatever you still retain rock-solid. It becomes the engine of your daily review habit.</p>
    <ul>
      <li>Revive <b>2–3 pages/day</b>: read the page once, then recite from memory, checking only when stuck.</li>
      <li>Start with what you use in salah (usually Juz 30 and 29), then the rest.</li>
      <li>Recite revived pages <b>in your daily prayers</b> — free review time.</li>
      <li>End of phase: recite each retained juz in one sitting to a partner or a recitation app, then mark it <b>solid</b> on the Progress Map.</li>
    </ul></div>
  <div class="card"><h2><span class="pill">Phase 2</span>Re-memorization — the long middle</h2>
    <p>The classic three-tier madrasa system, sized for your time budget:</p>
    <ul>
      <li><b>Sabaq</b> (new): ½ page/day to start. When a week feels easy, raise the pace to 1 page/day.</li>
      <li><b>Sabqi</b> (recent): recite the last 7 days of sabaq daily — newest material is most fragile.</li>
      <li><b>Manzil</b> (old): 4–5 pages/day rotating through everything memorized, so each page returns every 3–4 weeks.</li>
      <li>Proceed in order from where your retention ends.</li>
    </ul>
    <h3>Timeline</h3>
    <ul>
      <li>½ page/day → roughly <b>2½–3 years</b></li>
      <li>1 page/day → roughly <b>15–17 months</b></li>
      <li>Realistic blend (start slow, speed up) → <b>~2 years</b></li>
    </ul>
    <p class="note">The projected-finish stat updates from your actual progress and chosen pace.</p></div>
  <div class="card"><h2><span class="pill">Phase 3</span>Consolidation — final 3 months</h2>
    <ul>
      <li>No new material. Recite <b>1 juz/day</b> so you complete the whole mushaf monthly.</li>
      <li>Do at least one full khatm recited aloud to a listener.</li>
      <li>Keep the monthly cycle for life — hifz is maintained, never finished.</li>
    </ul></div>
  <div class="card"><h2>Rules that make it stick</h2>
    <ul>
      <li><b>One mushaf only.</b> Same layout everywhere, print and app — visual memory of the page is half of hifz.</li>
      <li><b>One qari.</b> Listen to tomorrow's sabaq the night before.</li>
      <li><b>Same time daily.</b> Attach the session to a prayer (after Fajr is ideal) so it never gets skipped.</li>
      <li><b>Use salah as review.</b> Rotate manzil pages through your prayers.</li>
      <li><b>Weekly listener check.</b> A teacher, partner, or an AI recitation app like Tarteel.</li>
      <li><b>Never break the manzil.</b> On a bad day drop the sabaq, never the review — old pages decay silently.</li>
    </ul></div>`
},

ur: {
  app_name: "احیائے حفظ",
  tagline: "قرآن دوبارہ حفظ کریں، ایک صفحہ روزانہ",
  ayah: "‏«اور بے شک ہم نے قرآن کو نصیحت کے لیے آسان کر دیا ہے، تو کیا کوئی نصیحت حاصل کرنے والا ہے؟» — القمر ۱۷",
  signin: "لاگ اِن", signup: "اکاؤنٹ بنائیں", email: "ای میل", password: "پاس ورڈ",
  guest: "بغیر اکاؤنٹ جاری رکھیں", signout: "لاگ آؤٹ",
  auth_or: "یا", check_email: "اکاؤنٹ بن گیا — تصدیق کے لیے اپنی ای میل دیکھیں، پھر لاگ اِن کریں۔",
  auth_error: "لاگ اِن ناکام: ", guest_banner: "پیش رفت صرف اسی ڈیوائس پر محفوظ ہے۔ تمام ڈیوائسز پر ہم آہنگی کے لیے لاگ اِن کریں۔",
  tab_today: "آج", tab_progress: "پیش رفت", tab_community: "کمیونٹی", tab_plan: "منصوبہ",
  s_pages: "صفحات یاد", s_pct: "مصحف کا", s_solid: "پختہ صفحات", s_finish: "متوقع تکمیل",
  s_done: "مکمل — اب حفاظت کریں!",
  t_listen: "سماعت (۵ منٹ)", t_listen_d: "آج کا حصہ اپنے قاری سے ۲–۳ بار سنیں اور ساتھ دیکھتے جائیں۔",
  t_sabaq: "سبق — نیا حصہ (۱۵ منٹ)", t_sabaq_d: "آج کا نیا آدھا صفحہ یاد کریں (یا موجودہ دہرائی کے صفحات)۔",
  t_sabqi: "سبقی — گزشتہ ۷ دن (۱۰ منٹ)", t_sabqi_d: "اس ہفتے کا نیا مواد زبانی سنائیں۔",
  t_manzil: "منزل — پرانا دور (۱۰ منٹ)", t_manzil_d: "پرانی یادداشت میں سے ۴–۵ صفحات سنائیں۔",
  streak_pre: "🔥 تسلسل:", streak_post: "دن مکمل نشست کے ساتھ",
  session_html: `<h2>نشست کا طریقہ (تقریباً ۴۰ منٹ)</h2>
    <table class="sched">
      <tr><th>منٹ</th><th>حصہ</th><th>کیا کرنا ہے</th></tr>
      <tr><td>۰–۵</td><td>سماعت</td><td>آج کا نیا حصہ اپنے قاری سے ۲–۳ بار سنیں، ساتھ دیکھتے جائیں۔</td></tr>
      <tr><td>۵–۲۰</td><td>سبق (نیا)</td><td>سطر بہ سطر یاد کریں: ہر سطر ۵ بار دیکھ کر، ۵ بار زبانی، پھر سطریں جوڑ کر پورا حصہ ۳ بار بغیر دیکھے سنائیں۔</td></tr>
      <tr><td>۲۰–۳۰</td><td>سبقی (حالیہ)</td><td>گزشتہ ۷ دن کا نیا مواد زبانی سنائیں؛ جہاں کمزوری ہو دوبارہ دہرائیں۔</td></tr>
      <tr><td>۳۰–۴۰</td><td>منزل (پرانا)</td><td>پرانی یادداشت کے ۴–۵ صفحات سنائیں تاکہ ہر صفحہ ۳–۴ ہفتوں میں لوٹے۔</td></tr>
    </table>
    <p class="note">جمعہ: نیا سبق نہیں — پوری نشست دہرائی کے لیے، اور ہفتے کا نیا مواد کسی ساتھی یا تلاوت ایپ کو سنائیں۔</p>`,
  p_overall: "مجموعی پیش رفت", l_reviving: "دہرائی جاری", l_memorized: "یاد (دور درکار)", l_solid: "پختہ",
  p_pace: "رفتار:", pace_half: "آدھا صفحہ روزانہ", pace_one: "ایک صفحہ روزانہ", pace_15: "ڈیڑھ صفحہ روزانہ",
  p_mushaf: "مصحف:", m_16: "۱۶ سطری (۵۴۸ صفحات)", m_15: "۱۵ سطری مدنی (۶۰۴ صفحات)", m_custom: "اپنی مرضی…",
  p_seed: "میرے یاد شدہ حصے نشان زد کریں (پارہ ۱–۲.۵ اور ۲۹–۳۰)",
  p_note: "کسی صفحے پر ٹیپ کریں تو حالت بدلتی ہے: خالی ← دہرائی ← یاد ← پختہ ← خالی۔ پورے پارے کے لیے نیچے کے بٹن استعمال کریں۔ اگر آپ کے مصحف کا آخری صفحہ مختلف ہو تو «اپنی مرضی» منتخب کریں۔",
  juz: "پارہ", pg: "صفحہ",
  cap_solid: "پختہ", cap_mem: "یاد", cap_rev: "دہرائی", cap_togo: "باقی",
  b_rev: "پورا پارہ: دہرائی", b_mem: "پورا پارہ: یاد", b_solid: "پورا پارہ: پختہ", b_clear: "پارہ صاف کریں",
  c_title: "دنیا بھر کی کاوش", c_users: "لوگ اس سفر پر", c_pages_total: "صفحات مل کر یاد کیے",
  c_leaders: "تسلسل کی فہرست", c_days: "دن کا تسلسل", c_pages_short: "صفحات",
  c_share: "میرا تسلسل عوامی فہرست میں دکھائیں", c_name: "ظاہری نام",
  c_save: "محفوظ کریں", c_saved: "محفوظ ✓",
  c_signin: "فہرست میں شامل ہونے اور پیش رفت ہم آہنگ کرنے کے لیے لاگ اِن کریں۔",
  c_nocfg: "کمیونٹی فیچرز کے لیے سائٹ مالک کو js/config.js میں Supabase ترتیب دینا ہوگا۔",
  c_empty: "ابھی کسی نے تسلسل شیئر نہیں کیا — پہلے آپ بنیں!",
  plan_html: `
  <div class="card"><h2>یہ منصوبہ کس کے لیے ہے</h2>
    <p>آپ پہلے حافظ تھے اور کچھ یا زیادہ حصہ بھول گئے۔ دوبارہ حفظ پہلی بار سے ۲ تا ۴ گنا تیز ہوتا ہے — راستے سوئے ہوئے ہیں، مٹے نہیں۔ روزانہ <b>۳۰–۴۵ منٹ</b> درکار ہیں۔</p></div>
  <div class="card"><h2><span class="pill">مرحلہ ۱</span>احیاء — ہفتہ ۱ تا ۶</h2>
    <ul>
      <li>روزانہ <b>۲–۳ صفحات</b> کی دہرائی: صفحہ ایک بار پڑھیں، پھر زبانی سنائیں۔</li>
      <li>پہلے وہ حصے جو نماز میں پڑھتے ہیں (عموماً پارہ ۳۰ اور ۲۹)، پھر باقی۔</li>
      <li>دہرائے ہوئے صفحات <b>نمازوں میں</b> پڑھیں — یہ مفت دور ہے۔</li>
      <li>مرحلے کے آخر میں ہر پارہ ایک نشست میں کسی کو سنائیں، پھر اسے «پختہ» نشان زد کریں۔</li>
    </ul></div>
  <div class="card"><h2><span class="pill">مرحلہ ۲</span>دوبارہ حفظ</h2>
    <ul>
      <li><b>سبق:</b> شروع میں آدھا صفحہ روزانہ؛ آسان لگے تو ایک صفحہ کر دیں۔</li>
      <li><b>سبقی:</b> گزشتہ ۷ دن کا سبق روزانہ سنائیں — نیا مواد سب سے نازک ہوتا ہے۔</li>
      <li><b>منزل:</b> روزانہ ۴–۵ پرانے صفحات، تاکہ ہر صفحہ ۳–۴ ہفتوں میں لوٹے۔</li>
      <li>جہاں یادداشت ختم ہوتی ہے وہیں سے ترتیب سے آگے بڑھیں۔</li>
    </ul>
    <h3>دورانیہ</h3>
    <ul>
      <li>آدھا صفحہ روزانہ ← تقریباً <b>ڈھائی تا تین سال</b></li>
      <li>ایک صفحہ روزانہ ← تقریباً <b>۱۵–۱۷ مہینے</b></li>
    </ul></div>
  <div class="card"><h2><span class="pill">مرحلہ ۳</span>استحکام — آخری ۳ مہینے</h2>
    <ul>
      <li>کوئی نیا سبق نہیں؛ روزانہ <b>ایک پارہ</b> تاکہ مہینے میں مکمل قرآن ہو جائے۔</li>
      <li>کم از کم ایک مکمل ختم کسی سامع کو سنائیں۔</li>
      <li>ماہانہ دور زندگی بھر جاری رکھیں — حفظ کی حفاظت ہمیشہ رہتی ہے۔</li>
    </ul></div>
  <div class="card"><h2>کامیابی کے اصول</h2>
    <ul>
      <li><b>ایک ہی مصحف۔</b> ہر جگہ ایک ہی صفحہ بندی — صفحے کی بصری یادداشت آدھا حفظ ہے۔</li>
      <li><b>ایک ہی قاری۔</b> کل کا سبق رات کو سن لیں۔</li>
      <li><b>روزانہ ایک ہی وقت۔</b> نشست کو نماز سے جوڑیں (فجر کے بعد بہترین)۔</li>
      <li><b>ہفتہ وار سماعت۔</b> استاد، ساتھی، یا Tarteel جیسی ایپ۔</li>
      <li><b>منزل کبھی نہ چھوڑیں۔</b> مشکل دن پر سبق چھوڑ دیں، دور نہیں۔</li>
    </ul></div>`
},

ar: {
  app_name: "إحياء الحفظ",
  tagline: "أعِد حفظ القرآن صفحةً صفحة",
  ayah: "‏﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ﴾ — القمر ١٧",
  signin: "تسجيل الدخول", signup: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور",
  guest: "المتابعة بدون حساب", signout: "تسجيل الخروج",
  auth_or: "أو", check_email: "تم إنشاء الحساب — راجع بريدك للتأكيد ثم سجّل الدخول.",
  auth_error: "فشل تسجيل الدخول: ", guest_banner: "يُحفظ التقدّم على هذا الجهاز فقط. سجّل الدخول لمزامنته بين أجهزتك.",
  tab_today: "اليوم", tab_progress: "خريطة التقدّم", tab_community: "المجتمع", tab_plan: "الخطة",
  s_pages: "صفحة محفوظة", s_pct: "من المصحف", s_solid: "صفحة متقنة", s_finish: "الإتمام المتوقع",
  s_done: "تمّ — حافظ عليه!",
  t_listen: "الاستماع (٥ دقائق)", t_listen_d: "استمع إلى مقطع اليوم ٢–٣ مرات مع القراءة.",
  t_sabaq: "السبق — الجديد (١٥ دقيقة)", t_sabaq_d: "احفظ نصف صفحة اليوم الجديدة (أو صفحات المراجعة الحالية).",
  t_sabqi: "السبقي — آخر ٧ أيام (١٠ دقائق)", t_sabqi_d: "اسمِّع ما حفظته هذا الأسبوع غيبًا.",
  t_manzil: "المنزل — المراجعة البعيدة (١٠ دقائق)", t_manzil_d: "اسمِّع ٤–٥ صفحات من محفوظك القديم.",
  streak_pre: "🔥 التتابع:", streak_post: "يومًا بجلسة كاملة",
  session_html: `<h2>دليل الجلسة (~٤٠ دقيقة)</h2>
    <table class="sched">
      <tr><th>الدقائق</th><th>الجزء</th><th>ماذا تفعل</th></tr>
      <tr><td>٠–٥</td><td>استماع</td><td>استمع لمقطع اليوم ٢–٣ مرات من قارئك المعتمد مع المتابعة بالنظر.</td></tr>
      <tr><td>٥–٢٠</td><td>السبق (الجديد)</td><td>احفظ سطرًا سطرًا: اقرأ السطر ٥ مرات نظرًا و٥ غيبًا، اربط الأسطر، ثم اسمِّع المقطع كاملًا ٣ مرات غيبًا.</td></tr>
      <tr><td>٢٠–٣٠</td><td>السبقي (القريب)</td><td>اسمِّع محفوظ آخر ٧ أيام غيبًا، وأعد ما كان ضعيفًا.</td></tr>
      <tr><td>٣٠–٤٠</td><td>المنزل (القديم)</td><td>اسمِّع ٤–٥ صفحات من المراجعة الدورية حتى يمرّ كل محفوظك كل ٣–٤ أسابيع.</td></tr>
    </table>
    <p class="note">الجمعة: لا سبق جديد — اجعل الجلسة كلها مراجعةً وسمِّع حفظ الأسبوع لشريك أو تطبيق تلاوة.</p>`,
  p_overall: "التقدّم العام", l_reviving: "قيد الإحياء", l_memorized: "محفوظ (يحتاج مراجعة)", l_solid: "متقن",
  p_pace: "الوتيرة:", pace_half: "نصف صفحة يوميًا", pace_one: "صفحة يوميًا", pace_15: "صفحة ونصف يوميًا",
  p_mushaf: "المصحف:", m_16: "١٦ سطرًا (٥٤٨ صفحة)", m_15: "١٥ سطرًا مدني (٦٠٤ صفحات)", m_custom: "مخصّص…",
  p_seed: "علِّم أجزائي المحفوظة (جزء ١–٢٫٥ و٢٩–٣٠)",
  p_note: "انقر على صفحة لتبديل حالتها: فارغ ← إحياء ← محفوظ ← متقن ← فارغ. استخدم أزرار الجزء للتغيير الجماعي. إن اختلف رقم آخر صفحة في مصحفك فاختر «مخصّص».",
  juz: "جزء", pg: "صفحة",
  cap_solid: "متقن", cap_mem: "محفوظ", cap_rev: "إحياء", cap_togo: "متبقٍّ",
  b_rev: "الجزء كله: إحياء", b_mem: "الجزء كله: محفوظ", b_solid: "الجزء كله: متقن", b_clear: "مسح الجزء",
  c_title: "الجهد العالمي", c_users: "شخصًا في هذه الرحلة", c_pages_total: "صفحة حُفظت معًا",
  c_leaders: "قائمة المتتابعين", c_days: "يوم تتابع", c_pages_short: "صفحة",
  c_share: "أظهر تتابعي في القائمة العامة", c_name: "الاسم الظاهر",
  c_save: "حفظ", c_saved: "تم الحفظ ✓",
  c_signin: "سجّل الدخول للانضمام إلى القائمة ومزامنة تقدّمك.",
  c_nocfg: "ميزات المجتمع تتطلب من مالك الموقع إعداد Supabase في js/config.js.",
  c_empty: "لا أحد شارك تتابعه بعد — كن الأول!",
  plan_html: `
  <div class="card"><h2>لمن هذه الخطة</h2>
    <p>أتممتَ الحفظ سابقًا ثم نسيتَ بعضه أو أكثره. إعادة الحفظ أسرع من الحفظ الأول بمرتين إلى أربع — فالأثر كامن لا ممحو. تفترض الخطة <b>٣٠–٤٥ دقيقة يوميًا</b>.</p></div>
  <div class="card"><h2><span class="pill">المرحلة ١</span>الإحياء — الأسابيع ١–٦</h2>
    <ul>
      <li>أحيِ <b>٢–٣ صفحات يوميًا</b>: اقرأ الصفحة مرة ثم اسمِّعها غيبًا.</li>
      <li>ابدأ بما تقرؤه في الصلاة (عادة الجزءان ٣٠ و٢٩) ثم الباقي.</li>
      <li>اقرأ ما أحييتَه <b>في صلواتك</b> — مراجعة مجانية.</li>
      <li>في نهاية المرحلة سمِّع كل جزء في جلسة واحدة لمستمع، ثم علِّمه «متقن».</li>
    </ul></div>
  <div class="card"><h2><span class="pill">المرحلة ٢</span>إعادة الحفظ</h2>
    <ul>
      <li><b>السبق:</b> نصف صفحة يوميًا بدايةً؛ ارفعها إلى صفحة حين يسهُل الأمر.</li>
      <li><b>السبقي:</b> سمِّع محفوظ آخر ٧ أيام يوميًا — الجديد أسرع تفلّتًا.</li>
      <li><b>المنزل:</b> ٤–٥ صفحات قديمة يوميًا ليعود كل محفوظك كل ٣–٤ أسابيع.</li>
      <li>تابع بالترتيب من حيث ينتهي محفوظك.</li>
    </ul>
    <h3>المدة</h3>
    <ul>
      <li>نصف صفحة يوميًا ← نحو <b>سنتين ونصف إلى ثلاث</b></li>
      <li>صفحة يوميًا ← نحو <b>١٥–١٧ شهرًا</b></li>
    </ul></div>
  <div class="card"><h2><span class="pill">المرحلة ٣</span>التثبيت — آخر ٣ أشهر</h2>
    <ul>
      <li>لا جديد؛ <b>جزء يوميًا</b> فتختم المصحف كل شهر.</li>
      <li>ختمة كاملة واحدة على الأقل تسميعًا لمستمع.</li>
      <li>داوم على الختمة الشهرية مدى الحياة — الحفظ يُصان ولا يُنهى.</li>
    </ul></div>
  <div class="card"><h2>قواعد الثبات</h2>
    <ul>
      <li><b>مصحف واحد.</b> الذاكرة البصرية للصفحة نصف الحفظ.</li>
      <li><b>قارئ واحد.</b> استمع لسبق الغد ليلة قبله.</li>
      <li><b>وقت ثابت.</b> اربط الجلسة بصلاة (بعد الفجر أفضل).</li>
      <li><b>تسميع أسبوعي.</b> شيخ أو شريك أو تطبيق تلاوة مثل ترتيل.</li>
      <li><b>لا تقطع المنزل أبدًا.</b> في اليوم الصعب اترك السبق لا المراجعة.</li>
    </ul></div>`
}
};
