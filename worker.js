// بوت ملخصات الكتب — بوت مستقل.
// المحتوى بيتحفظ في KV (المفتاح "content")، ولو مفيش KV بيرجع للنسخة الافتراضية تحت.

const ADMIN_USERNAME = "quite_corner1";

let BOT_TOKEN = "";
let STORE = null; // KV namespace, لو موجود

const SECTION_META = [
  { key: "summaries", emoji: "🟦", label: "🟦 ملخصات", title: "📘 ملخصات الكتب" },
  { key: "books", emoji: "🟩", label: "🟩 كتب", title: "📗 كتب تستاهل القراية" },
  { key: "records", emoji: "🟪", label: "🟪 ريكوردات", title: "🎧 ريكوردات صوتية" },
  { key: "files", emoji: "🟨", label: "🟨 ملفات", title: "📁 ملفات" },
  { key: "images", emoji: "🟥", label: "🟥 صور", title: "🖼 صور" },
];

const DEFAULT_CONTENT = {
  summaries: {
    intro: "ملخصات قصيرة، مكتوبة بكلام بسيط، عشان تعرفي الكتاب بيقول إيه قبل ما تقرريه.",
    empty: "لسه مفيش ملخصات هنا.",
    items: [
      {
        title: "العادات الذرية",
        sub: "جيمس كلير",
        body: `<b>العادات الذرية — جيمس كلير</b>

الفكرة كلها إن التغيير الكبير مش بيجي من قرار كبير، بيجي من عادة صغيرة بتتكرر كل يوم. تحسين 1% في اليوم مش بيبان في يومه، بس بعد سنة الفرق بيبقى ضخم.

الكتاب بيقول إن العادة بتتبني في 4 خطوات: إشارة، رغبة، استجابة، مكافأة. ولو عايزة تكسري عادة وحشة، اقلبي الأربعة.

أهم فكرة عملية: اربطي العادة الجديدة بحاجة بتعمليها أصلاً. «بعد ما أشرب القهوة، هقرا صفحتين».`,
      },
      {
        title: "سيكولوجية المال",
        sub: "مورجان هاوسل",
        body: `<b>سيكولوجية المال — مورجان هاوسل</b>

الكتاب مش عن استثمار، هو عن ليه بنتصرف غلط في الفلوس.

أهم فكرة: الفلوس وقت. الوقت اللي بتشتريه عشان تعملي اللي انتي عايزاه.

وفكرة عملية: سيب مساحة للخطأ. لو خطتك محتاجة كل حاجة تمشي صح عشان تنجح، يبقى الخطة ضعيفة.`,
      },
      {
        title: "فن اللامبالاة",
        sub: "مارك مانسون",
        body: `<b>فن اللامبالاة — مارك مانسون</b>

العنوان بيضلل شوية: الكتاب مش بيقولك متهميش، بيقولك اختاري إيه اللي يستاهل يهمك.

الكتاب فيه رأي واضح وصريح، ومش كل حاجة فيه هتوافقك. ده طبيعي، وده جزء من قيمته.`,
      },
      {
        title: "قوة الآن",
        sub: "إيكهارت تول",
        body: `<b>قوة الآن — إيكهارت تول</b>

فكرة واحدة كبيرة: أغلب تعبنا النفسي جاي من إننا عايشين في الماضي أو المستقبل، مش في اللحظة.

تمرين من الكتاب: خدي 3 أنفاس، وركزي على الإحساس بالهوا. لو عقلك ساب التركيز، رجعيه بهدوء من غير لوم.`,
      },
      {
        title: "رجال في الشمس",
        sub: "غسان كنفاني",
        body: `<b>رجال في الشمس — غسان كنفاني</b>

رواية قصيرة جداً، وأثرها أكبر من حجمها بكتير.

أربع شخصيات في شاحنة، بيدوروا على طريقة يعبروا بيها الحدود، كل واحد شايل سبب مختلف.

اقريها في قعدة واحدة.`,
      },
      {
        title: "ذاكرة الجسد",
        sub: "أحلام مستغانمي",
        body: `<b>ذاكرة الجسد — أحلام مستغانمي</b>

رواية مكتوبة بلغة قريبة من الشعر، عن رسامة جزائرية وعلاقة قديمة رجعت بعد سنين.

الكتاب مش عن الحكاية بس، هو عن الذاكرة: إزاي بنفتكر وإزاي بنعدّل في ذكرياتنا.`,
      },
    ],
  },
  books: {
    intro: "قايمة مختارة، كل واحد فيها واقف لوحده.",
    empty: "لسه مفيش كتب هنا.",
    items: [
      { title: "مئة عام من العزلة", sub: "ماركيز", body: "<b>مئة عام من العزلة</b>\n\nرواية عن عيلة واحدة على مدى أجيال. متخافيش من الأسماء الكتير، المهم تسيبي نفسك تتوهي شوية." },
      { title: "الخيميائي", sub: "باولو كويلو", body: "<b>الخيميائي</b>\n\nحكاية راعي غنم بيسافر يدور على كنز. بسيطة ومقروءة في يومين." },
      { title: "أيام في حياتي", sub: "سيرة", body: "<b>أيام في حياتي</b>\n\nسيرة ذاتية، مفيدة لو بتحبي تعرفي إزاي ناس تانية عدّت لحظات صعبة." },
      { title: "شهر في القاهرة", sub: "أدب رحلات", body: "<b>شهر في القاهرة</b>\n\nأدب رحلات، خفيف ومناسب قبل النوم." },
    ],
  },
  records: { intro: "الريكوردات الصوتية.", empty: "القسم ده لسه فاضي 🎧\n\nهينزل هنا ريكوردات صوتية — ملخصات مسموعة وحاجات قصيرة.", items: [] },
  files: { intro: "الملفات والـ PDF.", empty: "القسم ده لسه فاضي 📁\n\nهينزل هنا ملفات وكتب PDF جاهزة للتحميل.", items: [] },
  images: { intro: "الصور والاقتباسات.", empty: "القسم ده لسه فاضي 🖼\n\nهينزل هنا صور واقتباسات من الكتب.", items: [] },
};

const WELCOME = `أهلاً بيكي 👋

أنا بوت صغير عن الكتب. فيه ملخصات قصيرة، وقايمة كتب تستاهل، وأقسام للريكوردات والملفات والصور.

اختاري من تحت 👇`;

// ---------- storage ----------

async function getJSON(key, fallback) {
  if (!STORE) return fallback;
  try {
    const raw = await STORE.get(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

async function putJSON(key, value, ttl) {
  if (!STORE) return;
  try {
    await STORE.put(key, JSON.stringify(value), ttl ? { expirationTtl: ttl } : undefined);
  } catch (e) {}
}

async function loadContent() {
  const c = await getJSON("content", null);
  if (c) return c;
  await putJSON("content", DEFAULT_CONTENT);
  return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
}

async function saveContent(c) {
  await putJSON("content", c);
}

async function getState(chatId) {
  return await getJSON("state:" + chatId, null);
}

async function setState(chatId, state) {
  if (!state) {
    if (STORE) { try { await STORE.delete("state:" + chatId); } catch (e) {} }
    return;
  }
  await putJSON("state:" + chatId, state);
}

async function trackUser(from) {
  if (!from || !from.id) return;
  const key = "user:" + from.id;
  const existing = await getJSON(key, null);
  if (existing) return;
  await putJSON(key, { id: from.id, username: from.username || "", name: from.first_name || "", ts: Date.now() });
}

async function listUsers() {
  if (!STORE) return [];
  try {
    const out = [];
    let cursor = undefined;
    for (let i = 0; i < 10; i++) {
      const page = await STORE.list({ prefix: "user:", cursor });
      for (const k of page.keys) out.push(k.name);
      if (page.list_complete) break;
      cursor = page.cursor;
    }
    return out;
  } catch (e) {
    return [];
  }
}

// ---------- AI ----------

const DEFAULT_AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
let AI_MODEL = DEFAULT_AI_MODEL;
const DEFAULT_AI_TEMP = 0.3;
let AI_TEMP = DEFAULT_AI_TEMP;
const AI_DAILY_LIMIT = 15;
let AI = null;

function stripTags(x) {
  return String(x || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function buildAiContext(content) {
  let out = "";
  for (const meta of SECTION_META) {
    const sec = content[meta.key];
    out += "\n### " + meta.title + "\n";
    if (!sec || !sec.items.length) {
      out += "(القسم ده فاضي)\n";
      continue;
    }
    for (const it of sec.items) {
      out += "- " + it.title + (it.sub ? " — " + it.sub : "") + ": " + stripTags(it.body).slice(0, 420) + "\n";
    }
  }
  return out;
}

function aiSystem(content) {
  return [
    "انت مساعد بوت كتب بيقرا المحتوى اللي جواه بس.",
    "اتكلم بالمصري، بأسلوب بسيط وودود، وجمل قصيرة.",
    "جاوب بس من المحتوى اللي تحت. لو السؤال عن حاجة مش موجودة في المحتوى، قول بصراحة إنها مش موجودة في البوت واقترح أقرب قسم فيه، ومتجاوبش من معرفتك العامة ولا من الإنترنت.",
    "لو السؤال عن كتاب أو عنصر معين، جاوب من سطره هو بس اللي تحت عنوانه، ومتخلطش بينه وبين كتاب تاني، واذكر اسم الكتاب في أول الرد.",
    "خليك مختصر: جملتين أو تلاتة كفاية.",
    "لو السؤال مالوش علاقة بالكتب أو بأقسام البوت، قول بس إن ده بره المحتوى اللي عندك، ومتقترحش أي قسم في الحالة دي.",
    "متدّيش معلومات من برة، ومتوعدش بحاجة مش موجودة.",
    "",
    "محتوى البوت:",
    buildAiContext(content),
  ].join("\n");
}

const MEM_USE = new Map(); // حارس سريع جوه نفس الـ isolate، لأن KV بيتأخر شوية في القراية

async function aiLimitOk(userId) {
  const day = new Date().toISOString().slice(0, 10);
  const memKey = String(userId);
  const seen = MEM_USE.get(memKey);
  if (seen && seen.day === day) {
    if (seen.n >= AI_DAILY_LIMIT) return false;
    seen.n += 1;
  } else {
    MEM_USE.set(memKey, { day, n: 1 });
  }
  if (!STORE) return true;
  const key = "aiuse:" + userId + ":" + day;
  const cur = await getJSON(key, { n: 0 });
  if (cur.n >= AI_DAILY_LIMIT) return false;
  await putJSON(key, { n: cur.n + 1 }, 172800);
  return true;
}

async function aiReply(userId, text, content) {
  const histKey = "aichat:" + userId;
  const hist = await getJSON(histKey, { messages: [] });
  const msgs = [{ role: "system", content: aiSystem(content) }].concat(
    hist.messages.slice(-6),
    [{ role: "user", content: text }]
  );
  const res = await AI.run(AI_MODEL, { messages: msgs, max_tokens: 450, temperature: AI_TEMP });
  const raw = (res && (res.response || (res.result && res.result.response))) || "";
  const answer = String(raw).trim() || "مش قادر أرد دلوقتي، جرب تسأل تاني بعد شوية.";
  await putJSON(histKey, {
    messages: hist.messages.slice(-6).concat([
      { role: "user", content: text },
      { role: "assistant", content: answer },
    ]),
  }, 172800);
  return answer;
}

// ---------- admin identity ----------

async function adminId() {
  const v = await getJSON("admin_id", null);
  return v && v.id ? String(v.id) : "";
}

async function isAdminReadOnly(from) {
  const pinned = await adminId();
  if (pinned) return String(from.id) === pinned;
  return String(from.username || "").toLowerCase() === ADMIN_USERNAME;
}

async function isAdmin(from) {
  if (!from) return false;
  const pinned = await adminId();
  if (pinned) return String(from.id) === pinned;
  const uname = String(from.username || "").toLowerCase();
  if (uname && uname === ADMIN_USERNAME) {
    await putJSON("admin_id", { id: from.id, username: uname, ts: Date.now() });
    return true;
  }
  return false;
}

// ---------- keyboards ----------

function mainKB(admin) {
  const rows = [
    [{ text: SECTION_META[0].label, callback_data: "sec:summaries" }, { text: SECTION_META[1].label, callback_data: "sec:books" }],
    [{ text: SECTION_META[2].label, callback_data: "sec:records" }, { text: SECTION_META[3].label, callback_data: "sec:files" }],
    [{ text: SECTION_META[4].label, callback_data: "sec:images" }],
  ];
  rows.push([{ text: "🤖 اسأل عن المحتوى", callback_data: "ai:start" }]);
  if (admin) rows.push([{ text: "⚙️ لوحة التحكم", callback_data: "adm:home" }]);
  return { inline_keyboard: rows };
}

function sectionMeta(key) {
  return SECTION_META.filter((s) => s.key === key)[0];
}

function listKB(key, content) {
  const rows = content[key].items.map((it, i) => [{ text: it.title, callback_data: "item:" + key + ":" + i }]);
  rows.push([{ text: "↩️ رجوع", callback_data: "home" }]);
  return { inline_keyboard: rows };
}

function itemKB(key) {
  return {
    inline_keyboard: [
      [{ text: "↩️ رجوع للقسم", callback_data: "sec:" + key }],
      [{ text: "🏠 الرئيسية", callback_data: "home" }],
    ],
  };
}

function adminHomeKB(content) {
  const rows = SECTION_META.map((s) => [
    { text: s.label + " (" + content[s.key].items.length + ")", callback_data: "adm:sec:" + s.key },
  ]);
  rows.push([{ text: "📣 إذاعة لكل المستخدمين", callback_data: "adm:bc" }]);
  rows.push([{ text: "👥 عدد المستخدمين", callback_data: "adm:users" }]);
  rows.push([{ text: "🏠 الرئيسية", callback_data: "home" }]);
  return { inline_keyboard: rows };
}

function adminSectionKB(key, content) {
  const rows = [
    [{ text: "➕ إضافة", callback_data: "adm:add:" + key }, { text: "📝 تعديل", callback_data: "adm:ed:" + key }],
    [{ text: "🗑 حذف", callback_data: "adm:del:" + key }, { text: "🔀 ترتيب", callback_data: "adm:ord:" + key }],
  ];
  if (content[key].items.length) rows.push([{ text: "👁 معاينة القسم", callback_data: "sec:" + key }]);
  rows.push([{ text: "↩️ لوحة التحكم", callback_data: "adm:home" }]);
  return { inline_keyboard: rows };
}

function adminPickKB(action, key, content) {
  const rows = content[key].items.map((it, i) => [
    { text: (i + 1) + ". " + it.title, callback_data: "adm:" + action + ":" + key + ":" + i },
  ]);
  rows.push([{ text: "↩️ رجوع", callback_data: "adm:sec:" + key }]);
  return { inline_keyboard: rows };
}

function adminOrderKB(key, content) {
  const rows = content[key].items.map((it, i) => [
    { text: "⬆️ " + it.title, callback_data: "adm:up:" + key + ":" + i },
  ]);
  rows.push([{ text: "↩️ رجوع", callback_data: "adm:sec:" + key }]);
  return { inline_keyboard: rows };
}

// ---------- telegram ----------

async function tg(method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await r.json();
}

function adminPanelText(content) {
  let t = "<b>⚙️ لوحة التحكم</b>\n\n";
  for (const s of SECTION_META) {
    t += s.label + " — " + content[s.key].items.length + " عنصر\n";
  }
  t += "\nاختار قسم تديره، أو استخدم الإذاعة.";
  return t;
}

async function showHome(chatId, msgId, admin, edit) {
  const kb = mainKB(admin);
  if (edit) {
    await tg("editMessageText", { chat_id: chatId, message_id: msgId, text: WELCOME, parse_mode: "HTML", reply_markup: kb, disable_web_page_preview: true });
  } else {
    await tg("sendMessage", { chat_id: chatId, text: WELCOME, parse_mode: "HTML", reply_markup: kb, disable_web_page_preview: true });
  }
}

const AI_INTRO = `🤖 اسأل عن المحتوى

تقدر تسألني أي حاجة عن اللي جوه البوت — ملخصات، كتب، ريكوردات، ملفات، صور — وأنا أجاوب من المحتوى ده بس.

لو الحاجة مش موجودة في البوت هقولك إنها مش موجودة، مش هجيب كلام من بره.

اكتب سؤالك 👇`;

const AI_LIMIT_TEXT = `خلصت حصتك من الأسئلة النهاردة 🤍

نرجع تاني بكرة. في الوقت ده تقدر تتصفح الأقسام عادي.`;

async function aiHandle(chatId, text, content) {
  const kb = { inline_keyboard: [[{ text: "❌ خلاص", callback_data: "ai:stop" }]] };
  if (!AI) {
    await tg("sendMessage", { chat_id: chatId, text: "ميزة الأسئلة مش متاحة دلوقتي، جرب الأقسام تحت.", reply_markup: mainKB(false) });
    return;
  }
  const allowed = await aiLimitOk(chatId);
  if (!allowed) {
    await tg("sendMessage", { chat_id: chatId, text: AI_LIMIT_TEXT, reply_markup: kb });
    return;
  }
  await tg("sendChatAction", { chat_id: chatId, action: "typing" });
  let answer = "";
  try {
    answer = await aiReply(chatId, text, content);
  } catch (e) {
    answer = "حصلت مشكلة وأنا بفكر، جرب تسأل تاني بعد شوية.";
  }
  await tg("sendMessage", { chat_id: chatId, text: answer, reply_markup: kb, disable_web_page_preview: true });
}

async function onUpdate(u) {
  if (u.callback_query) {
    const cq = u.callback_query;
    const from = cq.from;
    const data = String(cq.data || "");
    const chatId = cq.message && cq.message.chat && cq.message.chat.id;
    const msgId = cq.message && cq.message.message_id;
    if (!chatId) return;

    await trackUser(from);
    const admin = await isAdmin(from);
    const content = await loadContent();
    await tg("answerCallbackQuery", { callback_query_id: cq.id });

    if (data === "ai:start") {
      await setState(chatId, { mode: "ai" });
      await tg("sendMessage", {
        chat_id: chatId, text: AI_INTRO,
        reply_markup: { inline_keyboard: [[{ text: "❌ خلاص", callback_data: "ai:stop" }]] },
        disable_web_page_preview: true,
      });
      return;
    }

    if (data === "ai:stop") {
      await setState(chatId, null);
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: WELCOME,
        parse_mode: "HTML", reply_markup: mainKB(admin), disable_web_page_preview: true,
      });
      return;
    }

    if (data === "home") {
      await showHome(chatId, msgId, admin, true);
      return;
    }

    if (data.indexOf("sec:") === 0) {
      const key = data.slice(4);
      const meta = sectionMeta(key);
      if (!meta || !content[key]) return;
      const c = content[key];
      const body = c.items.length
        ? `<b>${meta.title}</b>\n\n${c.intro}\n\nاختاري من تحت 👇`
        : c.empty;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: body, parse_mode: "HTML",
        reply_markup: listKB(key, content), disable_web_page_preview: true,
      });
      return;
    }

    if (data.indexOf("item:") === 0) {
      const parts = data.slice(5).split(":");
      const key = parts[0];
      const idx = Number(parts[1]);
      if (!content[key] || !content[key].items[idx]) return;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: content[key].items[idx].body,
        parse_mode: "HTML", reply_markup: itemKB(key), disable_web_page_preview: true,
      });
      return;
    }

    // من هنا: لوحة التحكم، للأدمن فقط
    if (data.indexOf("adm:") === 0) {
      if (!admin) { await showHome(chatId, msgId, false, true); return; }

      if (data === "adm:home") {
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: adminPanelText(content),
          parse_mode: "HTML", reply_markup: adminHomeKB(content), disable_web_page_preview: true,
        });
        return;
      }
      if (data === "adm:users") {
        const users = await listUsers();
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: "👥 عدد المستخدمين: <b>" + users.length + "</b>",
          parse_mode: "HTML", reply_markup: adminHomeKB(content), disable_web_page_preview: true,
        });
        return;
      }
      if (data === "adm:bc") {
        await setState(chatId, { mode: "broadcast" });
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: "📣 اكتب الرسالة اللي عايز تبعتها لكل المستخدمين، وهتتبعت زي ما هي.",
          reply_markup: { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:home" }]] },
        });
        return;
      }
      if (data.indexOf("adm:sec:") === 0) {
        const key = data.slice(8);
        const meta = sectionMeta(key);
        if (!meta || !content[key]) return;
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: `<b>${meta.title}</b>\n\nعدد العناصر: <b>${content[key].items.length}</b>\n\nعايز تعمل إيه؟`,
          parse_mode: "HTML", reply_markup: adminSectionKB(key, content), disable_web_page_preview: true,
        });
        return;
      }
      if (data.indexOf("adm:add:") === 0) {
        const key = data.slice(8);
        const meta = sectionMeta(key);
        if (!meta) return;
        await setState(chatId, { mode: "add", key, step: "title" });
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: `➕ إضافة في ${meta.label}\n\nاكتب <b>عنوان</b> العنصر الجديد.`,
          parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:sec:" + key }]] },
        });
        return;
      }
      if (data.indexOf("adm:ed:") === 0) {
        const key = data.slice(7);
        if (!content[key]) return;
        if (!content[key].items.length) {
          await tg("editMessageText", { chat_id: chatId, message_id: msgId, text: "مفيش عناصر تتعدل في القسم ده.", reply_markup: adminSectionKB(key, content) });
          return;
        }
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: "📝 اختار العنصر اللي عايز تعدله:",
          reply_markup: adminPickKB("edi", key, content),
        });
        return;
      }
      if (data.indexOf("adm:edi:") === 0) {
        const p = data.slice(8).split(":");
        const key = p[0], idx = Number(p[1]);
        if (!content[key] || !content[key].items[idx]) return;
        await setState(chatId, { mode: "edit", key, idx, step: "title" });
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: "العنوان الحالي:\n<b>" + content[key].items[idx].title + "</b>\n\nاكتب العنوان الجديد، أو اكتب <code>-</code> تسيبه زي ما هو.",
          parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:sec:" + key }]] },
        });
        return;
      }
      if (data.indexOf("adm:del:") === 0) {
        const key = data.slice(8);
        if (!content[key]) return;
        if (!content[key].items.length) {
          await tg("editMessageText", { chat_id: chatId, message_id: msgId, text: "مفيش عناصر تتحذف.", reply_markup: adminSectionKB(key, content) });
          return;
        }
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: "🗑 اختار العنصر اللي عايز تحذفه:",
          reply_markup: adminPickKB("delx", key, content),
        });
        return;
      }
      if (data.indexOf("adm:delx:") === 0) {
        const p = data.slice(9).split(":");
        const key = p[0], idx = Number(p[1]);
        if (!content[key] || !content[key].items[idx]) return;
        const removed = content[key].items.splice(idx, 1)[0];
        await saveContent(content);
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: "اتحذف: <b>" + removed.title + "</b>\n\nباقي " + content[key].items.length + " عنصر.",
          parse_mode: "HTML", reply_markup: adminSectionKB(key, content),
        });
        return;
      }
      if (data.indexOf("adm:ord:") === 0) {
        const key = data.slice(8);
        if (!content[key]) return;
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId,
          text: "🔀 اضغط على العنصر اللي عايز تطلعه لفوق خطوة.",
          reply_markup: adminOrderKB(key, content),
        });
        return;
      }
      if (data.indexOf("adm:up:") === 0) {
        const p = data.slice(7).split(":");
        const key = p[0], idx = Number(p[1]);
        if (!content[key] || !content[key].items[idx] || idx === 0) {
          await tg("editMessageText", { chat_id: chatId, message_id: msgId, text: "ده أول عنصر بالفعل.", reply_markup: adminOrderKB(key, content) });
          return;
        }
        const arr = content[key].items;
        const tmp = arr[idx - 1];
        arr[idx - 1] = arr[idx];
        arr[idx] = tmp;
        await saveContent(content);
        await tg("editMessageText", {
          chat_id: chatId, message_id: msgId, text: "اتظبط الترتيب ✅",
          reply_markup: adminOrderKB(key, content),
        });
        return;
      }
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: adminPanelText(content),
        parse_mode: "HTML", reply_markup: adminHomeKB(content),
      });
      return;
    }

    return;
  }

  const m = u.message;
  if (!m || !m.chat || !m.text) return;
  const chatId = m.chat.id;
  const from = m.from || {};
  const text = String(m.text).trim();
  const cmd = text.split(/\s+/)[0].toLowerCase().replace(/@.*$/, "");

  await trackUser(from);
  const admin = await isAdmin(from);
  const content = await loadContent();

  // وضع الأسئلة للذكاء الاصطناعي
  const anyState = await getState(chatId);
  if (anyState && anyState.mode === "ai") {
    if (cmd === "/start" || cmd === "/menu" || cmd === "/cancel") {
      await setState(chatId, null);
      await tg("sendMessage", { chat_id: chatId, text: WELCOME, parse_mode: "HTML", reply_markup: mainKB(admin), disable_web_page_preview: true });
      return;
    }
    await aiHandle(chatId, text, content);
    return;
  }

  // حالة إدخال نص للأدمن
  const state = admin ? await getState(chatId) : null;

  if (state) {
    if (state.mode === "broadcast") {
      await setState(chatId, null);
      const users = await listUsers();
      let sent = 0;
      for (const k of users) {
        const uid = k.slice(5);
        const r = await tg("sendMessage", { chat_id: uid, text, disable_web_page_preview: true });
        if (r && r.ok) sent++;
      }
      await tg("sendMessage", { chat_id: chatId, text: "📣 اتبعتت لـ " + sent + " من " + users.length + " مستخدم.", reply_markup: adminHomeKB(content) });
      return;
    }
    if (state.mode === "add") {
      if (state.step === "title") {
        await setState(chatId, { mode: "add", key: state.key, step: "body", title: text });
        await tg("sendMessage", { chat_id: chatId, text: "تمام. دلوقتي اكتب <b>نص العنصر</b> زي ما عايز يظهر.", parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:sec:" + state.key }]] } });
        return;
      }
      content[state.key].items.push({ title: state.title, sub: "", body: text });
      await saveContent(content);
      await setState(chatId, null);
      await tg("sendMessage", {
        chat_id: chatId,
        text: "✅ اتضاف: <b>" + state.title + "</b>\nعدد العناصر بقى " + content[state.key].items.length + ".",
        parse_mode: "HTML", reply_markup: adminSectionKB(state.key, content),
      });
      return;
    }
    if (state.mode === "edit") {
      const item = content[state.key] && content[state.key].items[state.idx];
      if (!item) { await setState(chatId, null); return; }
      if (state.step === "title") {
        if (text !== "-") item.title = text;
        await setState(chatId, { mode: "edit", key: state.key, idx: state.idx, step: "body" });
        await tg("sendMessage", { chat_id: chatId, text: "دلوقتي النص الجديد، أو <code>-</code> تسيبه زي ما هو.", parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "إلغاء", callback_data: "adm:sec:" + state.key }]] } });
        return;
      }
      if (text !== "-") item.body = text;
      await saveContent(content);
      await setState(chatId, null);
      await tg("sendMessage", { chat_id: chatId, text: "✅ اتعدل: <b>" + item.title + "</b>", parse_mode: "HTML", reply_markup: adminSectionKB(state.key, content) });
      return;
    }
  }

  if (cmd === "/ai" || cmd === "/ask") {
    await setState(chatId, { mode: "ai" });
    await tg("sendMessage", {
      chat_id: chatId, text: AI_INTRO,
      reply_markup: { inline_keyboard: [[{ text: "❌ خلاص", callback_data: "ai:stop" }]] },
      disable_web_page_preview: true,
    });
    return;
  }

  if (cmd === "/admin" || cmd === "/panel") {
    if (!admin) { await showHome(chatId, null, false, false); return; }
    await tg("sendMessage", { chat_id: chatId, text: adminPanelText(content), parse_mode: "HTML", reply_markup: adminHomeKB(content), disable_web_page_preview: true });
    return;
  }

  if (cmd === "/start" || cmd === "/menu" || cmd === "/help") {
    await showHome(chatId, null, admin, false);
    return;
  }

  const q = text.toLowerCase();
  for (const meta of SECTION_META) {
    const sec = content[meta.key];
    if (!sec) continue;
    for (let i = 0; i < sec.items.length; i++) {
      if (q.indexOf(sec.items[i].title.toLowerCase()) !== -1) {
        await tg("sendMessage", {
          chat_id: chatId, text: sec.items[i].body, parse_mode: "HTML",
          reply_markup: itemKB(meta.key), disable_web_page_preview: true,
        });
        return;
      }
    }
  }

  await tg("sendMessage", {
    chat_id: chatId,
    text: "مش لاقي الكتاب ده عندي 🙈\n\nبس ممكن تختاري من الأقسام تحت، ولو الكتاب مش موجود قوليلي وأنا أضيفه.",
    reply_markup: mainKB(admin), disable_web_page_preview: true,
  });
}

const PUBLIC_ORIGIN = "https://books-summaries-bot.pirlo2008r.workers.dev";
const PRIVATE_HEADERS = { "cache-control": "no-store", "referrer-policy": "no-referrer", "x-content-type-options": "nosniff", "x-robots-tag": "noindex, nofollow" };

async function secretMatches(actual, expected) {
  if (!expected || !actual || actual.length > 256) return false;
  const enc = new TextEncoder();
  const digest = async (value) => new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(value)));
  const [a, b] = await Promise.all([digest(actual), digest(expected)]);
  return crypto.subtle.timingSafeEqual(a, b);
}

function operatorForm(pathname) {
  const setup = pathname === "/setup";
  const label = setup ? "تسجيل اتصال تليجرام" : "فحص حالة البوت";
  return new Response(`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>${label}</title><h1>${label}</h1><form method="post" action="${pathname}"><label>رمز الدخول <input name="credential" type="password" required maxlength="128" autocomplete="off"></label><button>${label}</button></form></html>`, { headers: { ...PRIVATE_HEADERS, "content-type": "text/html; charset=utf-8", "content-security-policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" } });
}

async function operatorCredential(req) {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) return auth.slice(7);
  // This form uses a manually entered secret, never an ambient cookie or session.
  if (!(req.headers.get("content-type") || "").startsWith("application/x-www-form-urlencoded") || !req.body) return "";
  const reader = req.body.getReader();
  const bytes = new Uint8Array(1024);
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > bytes.length) { await reader.cancel(); return ""; }
    bytes.set(value, size);
    size += value.length;
  }
  return new URLSearchParams(new TextDecoder().decode(bytes.subarray(0, size))).get("credential") || "";
}

async function handle(req, env) {
  BOT_TOKEN = (env && env.BOT_TOKEN) || "";
  STORE = (env && env.CONTENT) || null;
  AI = (env && env.AI) || null;
  AI_MODEL = (env && env.AI_MODEL) || DEFAULT_AI_MODEL;
  const url = new URL(req.url);
  const forbidden = () => new Response("الدخول مش مسموح.", { status: 403, headers: PRIVATE_HEADERS });
  if (url.pathname === "/setup" || url.pathname === "/diagnostic") {
    if (url.origin !== PUBLIC_ORIGIN || url.search) return forbidden();
    const setup = url.pathname === "/setup";
    const guard = setup ? env.SETUP_SECRET : env.DIAGNOSTIC_SECRET;
    if (!guard) return forbidden();
    if (req.method === "GET") return operatorForm(url.pathname);
    if (req.method !== "POST" || !(await secretMatches(await operatorCredential(req), guard))) return forbidden();
    if (!BOT_TOKEN || !env.TELEGRAM_WEBHOOK_SECRET) return new Response("إعدادات البوت ناقصة.", { status: 503, headers: PRIVATE_HEADERS });
    try {
      const response = setup ? await tg("setWebhook", {
        url: PUBLIC_ORIGIN + "/hook",
        secret_token: env.TELEGRAM_WEBHOOK_SECRET,
        allowed_updates: ["message", "callback_query"],
        drop_pending_updates: false,
      }) : await tg("getWebhookInfo", {});
      const data = setup ? { ok: response.ok === true } : {
        ok: response.ok === true,
        webhook_configured: response.result?.url === PUBLIC_ORIGIN + "/hook",
        pending_updates: response.result?.pending_update_count ?? null,
        last_webhook_error_at: response.result?.last_error_date ?? null,
        ai_binding: Boolean(AI), content_binding: Boolean(STORE),
      };
      return Response.json(data, { status: data.ok ? 200 : 502, headers: PRIVATE_HEADERS });
    } catch (_) {
      return Response.json({ ok: false }, { status: 502, headers: PRIVATE_HEADERS });
    }
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    return new Response("بوت الكتب شغال.", { status: 200 });
  }

  if (url.pathname === "/hook" && req.method === "POST") {
    const secret = req.headers.get("x-telegram-bot-api-secret-token");
    if (!(await secretMatches(secret, env.TELEGRAM_WEBHOOK_SECRET))) return forbidden();
    try {
      await onUpdate(await req.json());
    } catch (_) {
      console.error("Telegram update failed");
    }
    return new Response("تمام", { status: 200 });
  }

  return new Response("الصفحة دي مش موجودة.", { status: 404 });
}

export default {
  async fetch(request, env) {
    return handle(request, env);
  },
};
