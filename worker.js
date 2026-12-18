// بوت ملخصات الكتب — بوت مستقل، مالوش علاقة بأي موقع أو بوت تاني.
// كل المحتوى في الكائن SECTIONS تحت، عشان يتعدل بسهولة.

const SETUP_KEY = "books_setup_5d18c4a2";
let BOT_TOKEN = "";

const SECTIONS = [
  {
    key: "summaries",
    label: "📚 ملخصات",
    title: "ملخصات الكتب",
    intro: "ملخصات قصيرة، مكتوبة بكلام بسيط، عشان تعرفي الكتاب بيقول إيه قبل ما تقرريه.",
    items: [
      {
        title: "العادات الذرية",
        sub: "جيمس كلير",
        body: `<b>العادات الذرية — جيمس كلير</b>

الفكرة كلها إن التغيير الكبير مش بيجي من قرار كبير، بيجي من عادة صغيرة بتتكرر كل يوم. تحسين 1% في اليوم مش بيبان في يومه، بس بعد سنة الفرق بيبقى ضخم.

الكتاب بيقول إن العادة بتتبني في 4 خطوات: إشارة، رغبة، استجابة، مكافأة. ولو عايزة تكسري عادة وحشة، اقلبي الأربعة: خلي الإشارة مخفية، الرغبة مش جذابة، الاستجابة صعبة، والمكافأة مش موجودة.

أهم فكرة عملية: اربطي العادة الجديدة بحاجة بتعمليها أصلاً. «بعد ما أشرب القهوة، هقرا صفحتين».

الكتاب مش بيوعدك بتحول في أسبوع، بيقولك العكس: هتفضلي ماشية فترة من غير نتايج، وده الطبيعي.`,
      },
      {
        title: "سيكولوجية المال",
        sub: "مورجان هاوسل",
        body: `<b>سيكولوجية المال — مورجان هاوسل</b>

الكتاب مش عن استثمار، هو عن ليه بنتصرف غلط في الفلوس.

أهم فكرة: الفلوس مش أرقام على شاشة، الفلوس وقت. الوقت اللي بتشتريه عشان تعملي اللي انتي عايزاه. عشان كده اللي بيحوش مش بيحرم نفسه، بيشتري حريته بعدين.

فكرة تانية مهمة: مفيش حد ذكي في كل حاجة. اللي نجح في حاجة مش معناه إنه هينجح في كل حاجة، والصدفة أكبر مما بنحب نعترف.

وفكرة عملية: سيب مساحة للخطأ. لو خطتك محتاجة كل حاجة تمشي صح عشان تنجح، يبقى الخطة ضعيفة.`,
      },
      {
        title: "فن اللامبالاة",
        sub: "مارك مانسون",
        body: `<b>فن اللامبالاة — مارك مانسون</b>

العنوان بيضلل شوية: الكتاب مش بيقولك متهميش، بيقولك اختاري إيه اللي يستاهل يهمك.

أهم فكرة: المشاكل مش بتيجي من إنك مش مهتمة، بتيجي من إنك مهتمة بحاجات كتير مش بتستاهل، وبتدّيها معنى أكبر من حجمها.

الكتاب بيتكلم كمان عن إن الإيجابية الإجبارية مش بتحل حاجة، وإن الاعتراف بالواقع الصعب أول خطوة حقيقية.

ملاحظة: الكتاب فيه رأي واضح وصريح، ومش كل حاجة فيه هتوافقك. ده طبيعي، وده جزء من قيمته.`,
      },
      {
        title: "قوة الآن",
        sub: "إيكهارت تول",
        body: `<b>قوة الآن — إيكهارت تول</b>

الكتاب كله تقريباً فكرة واحدة، بس فكرة كبيرة: أغلب تعبنا النفسي جاي من إننا عايشين في الماضي أو في المستقبل، مش في اللحظة اللي احنا فيها فعلاً.

بيقول إن في حاجة جواك بتفضل تراقب أفكارك من غير ما تحكم عليها. لو قعدتي دقيقة ساكتة وسمعتي الأفكار وهي بتيجي وتروح، هتلاقي حاجة ساكتة ورا الضجة. الكتاب بيسميها «الحضور».

تمرين عملي من الكتاب: خدي 3 أنفاس، وركزي على الإحساس بالهوا وهو داخل وخارج. لو عقلك ساب التركيز، رجعيه بهدوء من غير لوم.

الكتاب مش سهل في الأول، وبيمشي بهدوء. اقرئيه على مهل.`,
      },
      {
        title: "رجال في الشمس",
        sub: "غسان كنفاني",
        body: `<b>رجال في الشمس — غسان كنفاني</b>

رواية قصيرة جداً، تقريباً 100 صفحة، وأثرها أكبر من حجمها بكتير.

حكاية أربع شخصيات في شاحنة صهريج، بيدوروا على طريقة يعبروا بيها الحدود للكويت، كل واحد فيهم شايل سبب مختلف. القصة بتتحرك بالحوار والانتظار أكتر منها بالأحداث.

الجملة الأخيرة في الرواية هي اللي خلت الناس تفتكرها من 1963 لحد دلوقتي، ومش هقولها عشان متحرقش عليك.

اقريها في قعدة واحدة، وبعدها اقعدي شوية كده.`,
      },
      {
        title: "ذاكرة الجسد",
        sub: "أحلام مستغانمي",
        body: `<b>ذاكرة الجسد — أحلام مستغانمي</b>

رواية مكتوبة بلغة قريبة من الشعر، بتحكي عن رسامة جزائرية اسمها خالد، وعن علاقة قديمة رجعتله بعد سنين.

الكتاب مش عن الحكاية بس، هو عن الذاكرة: إزاي بنفتكر، وإزاي بنعدّل في ذكرياتنا عشان نقدر نكمل.

اللغة هي البطل الحقيقي. لو بتحبي الكلام الجميل، ده سبب كافي تقري الكتاب. لو بتفضلي حكاية سريعة الأحداث، ممكن يتعبك شوية.

فيه آراء كتير حواليه، وده طبيعي لكتاب بقى علامة.`,
      },
    ],
  },
  {
    key: "books",
    label: "📖 كتب",
    title: "كتب تستاهل القراية",
    intro: "قايمة مختارة، كل واحد فيها واقف لوحده من غير ما تحتاجي تعرفي حاجة عنه قبلها.",
    items: [
      {
        title: "مئة عام من العزلة",
        sub: "غابرييل غارسيا ماركيز",
        body: `<b>مئة عام من العزلة</b>

رواية عن عيلة واحدة على مدى أجيال، في بلدة اسمها ماكوندو. لو خفتي من الأسماء الكتير: متخافيش، مش مهم تحفظيها كلها. المهم إنك تسبي نفسك تتوهي شوية.

اقريها لما يكون عندك وقت طويل وذهن هادي.`,
      },
      {
        title: "الخيميائي",
        sub: "باولو كويلو",
        body: `<b>الخيميائي</b>

حكاية راعي غنم بيسافر يدور على كنز. بسيطة، ومقروءة في يومين.

فيها كلام كتير عن الحلم والطريق، وبعضه ممكن تحسيه مثالي زيادة. خدي منها اللي يناسبك وسيبي الباقي.`,
      },
      {
        title: "أيام في حياتي",
        sub: "سيرة ومذكرات",
        body: `<b>أيام في حياتي</b>

نوع السير الذاتية، اللي بتقرا فيه حد بيحكي حياته بنفسه.

مفيدة لو بتحبي تعرفي إزاي ناس تانية عدّت لحظات صعبة، وإيه اللي اتعلموه منها.`,
      },
      {
        title: "الطريق إلى التحرر",
        sub: "تطوير ذات",
        body: `<b>الطريق إلى التحرر</b>

من كتب التطوير الذاتي اللي بتتكلم عن الأنماط اللي بنكررها من غير ما ناخد بالنا.

اقريها بقلم ناقد شوية، وخدي منها التمارين وسيبي الوعود الكبيرة.`,
      },
      {
        title: "شهر في القاهرة",
        sub: "أدب رحلات",
        body: `<b>شهر في القاهرة</b>

أدب الرحلات بيدي إحساس غريب: بتحسي إنك بتشوفي مكان عارفه بعين حد تاني.

مناسب لو بتحبي تقري حاجة خفيفة قبل النوم.`,
      },
      {
        title: "دفتر ما بعد منتصف الليل",
        sub: "قصص قصيرة",
        body: `<b>دفتر ما بعد منتصف الليل</b>

مجموعة قصص قصيرة، كل واحدة تقريباً بتخلص في قعدة.

مريحة لو وقتك متقطع ومش قادرة تلتزمي برواية طويلة.`,
      },
    ],
  },
  {
    key: "records",
    label: "🎧 ريكوردات",
    title: "ريكوردات صوتية",
    intro: "هنا هتلاقي الريكوردات الصوتية لما تنزل.",
    empty: `القسم ده لسه فاضي 🎧

هينزل هنا ريكوردات صوتية — ملخصات مسموعة وحاجات قصيرة تسمعيها في الطريق.

لو عندك حاجة معينة نفسك تسمعيها، قوليها وأنا أحاول أوفرها.`,
    items: [],
  },
  {
    key: "files",
    label: "📁 ملفات",
    title: "ملفات",
    intro: "هنا هتلاقي الملفات والـ PDF.",
    empty: `القسم ده لسه فاضي 📁

هينزل هنا ملفات وكتب PDF جاهزة للتحميل.

لو محتاجة كتاب معين، قوليلي اسمه.`,
    items: [],
  },
  {
    key: "images",
    label: "🖼 صور",
    title: "صور",
    intro: "هنا هتلاقي الصور والاقتباسات.",
    empty: `القسم ده لسه فاضي 🖼

هينزل هنا صور واقتباسات من الكتب.

ولو عندك اقتباس بتحبيه، ابعتيلي وأنا أضيفه.`,
    items: [],
  },
];

const WELCOME = `أهلاً بيكي 👋

أنا بوت صغير عن الكتب. فيه ملخصات قصيرة، وقايمة كتب تستاهل، وأقسام للريكوردات والملفات والصور.

مفيش كلام كتير ولا حشو — كل قسم فيه اللي يخصه بس.

اختاري من تحت 👇`;

const MAIN_KB = () => {
  const rows = [
    [{ text: "📚 ملخصات", callback_data: "sec:summaries" }, { text: "📖 كتب", callback_data: "sec:books" }],
    [{ text: "🎧 ريكوردات", callback_data: "sec:records" }, { text: "📁 ملفات", callback_data: "sec:files" }],
    [{ text: "🖼 صور", callback_data: "sec:images" }],
  ];
  return { inline_keyboard: rows };
};

function sectionByKey(key) {
  return SECTIONS.filter((s) => s.key === key)[0];
}

function listText(section) {
  if (!section.items.length) return section.empty;
  return `<b>${section.title}</b>\n\n${section.intro}\n\nاختاري من تحت 👇`;
}

function listKeyboard(section) {
  const rows = section.items.map((it, i) => [
    { text: it.title, callback_data: "item:" + section.key + ":" + i },
  ]);
  rows.push([{ text: "↩️ رجوع", callback_data: "home" }]);
  return { inline_keyboard: rows };
}

function itemText(section, index) {
  const it = section.items[index];
  if (!it) return null;
  return it.body;
}

function itemKeyboard(section, index) {
  return {
    inline_keyboard: [
      [{ text: "↩️ رجوع للقسم", callback_data: "sec:" + section.key }],
      [{ text: "🏠 الرئيسية", callback_data: "home" }],
    ],
  };
}

async function tg(method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await r.json();
}

async function onUpdate(u) {
  if (u.callback_query) {
    const cq = u.callback_query;
    const data = String(cq.data || "");
    const chatId = cq.message && cq.message.chat && cq.message.chat.id;
    const msgId = cq.message && cq.message.message_id;
    if (!chatId) return;
    await tg("answerCallbackQuery", { callback_query_id: cq.id });

    if (data === "home") {
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: WELCOME,
        parse_mode: "HTML", reply_markup: MAIN_KB(), disable_web_page_preview: true,
      });
      return;
    }

    if (data.indexOf("sec:") === 0) {
      const section = sectionByKey(data.slice(4));
      if (!section) return;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: listText(section),
        parse_mode: "HTML", reply_markup: listKeyboard(section), disable_web_page_preview: true,
      });
      return;
    }

    if (data.indexOf("item:") === 0) {
      const parts = data.slice(5).split(":");
      const section = sectionByKey(parts[0]);
      const index = Number(parts[1]);
      if (!section) return;
      const body = itemText(section, index);
      if (!body) return;
      await tg("editMessageText", {
        chat_id: chatId, message_id: msgId, text: body,
        parse_mode: "HTML", reply_markup: itemKeyboard(section, index), disable_web_page_preview: true,
      });
      return;
    }
    return;
  }

  const m = u.message;
  if (!m || !m.chat || !m.text) return;
  const chatId = m.chat.id;
  const text = String(m.text).trim();
  const cmd = text.split(/\s+/)[0].toLowerCase().replace(/@.*$/, "");

  if (cmd === "/start" || cmd === "/menu" || cmd === "/help") {
    await tg("sendMessage", {
      chat_id: chatId, text: WELCOME, parse_mode: "HTML",
      reply_markup: MAIN_KB(), disable_web_page_preview: true,
    });
    return;
  }

  // أي رسالة تانية: ندوّر على الكتاب بالاسم، وإلا نرجّع القائمة
  const q = text.toLowerCase();
  for (const section of SECTIONS) {
    for (let i = 0; i < section.items.length; i++) {
      const it = section.items[i];
      if (q.indexOf(it.title.toLowerCase()) !== -1) {
        await tg("sendMessage", {
          chat_id: chatId, text: it.body, parse_mode: "HTML",
          reply_markup: itemKeyboard(section, i), disable_web_page_preview: true,
        });
        return;
      }
    }
  }

  await tg("sendMessage", {
    chat_id: chatId,
    text: "مش لاقي الكتاب ده عندي 🙈\n\nبس ممكن تختاري من الأقسام تحت، ولو الكتاب مش موجود قوليلي وأنا أضيفه.",
    reply_markup: MAIN_KB(), disable_web_page_preview: true,
  });
}

async function handle(req, env) {
  BOT_TOKEN = (env && env.BOT_TOKEN) || "";
  const url = new URL(req.url);

  if (url.pathname === "/setup" && url.searchParams.get("key") === SETUP_KEY) {
    if (!BOT_TOKEN) return Response.json({ ok: false, error: "BOT_TOKEN env var missing" });
    const me = await tg("getMe", {});
    const hookUrl = `${url.origin}/hook`;
    const hook = await tg("setWebhook", {
      url: hookUrl,
      secret_token: SETUP_KEY,
      allowed_updates: ["message", "callback_query"],
      drop_pending_updates: true,
    });
    const cmds = await tg("setMyCommands", {
      commands: [
        { command: "start", description: "ابدأي من الأول" },
        { command: "menu", description: "الأقسام" },
      ],
    });
    return Response.json({ ok: true, me: me.result, webhook: hook, commands: cmds });
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    return new Response("Books bot is running.", { status: 200 });
  }

  if (url.pathname === "/hook" && req.method === "POST") {
    const secret = req.headers.get("x-telegram-bot-api-secret-token");
    if (secret !== SETUP_KEY) return new Response("forbidden", { status: 403 });
    try {
      const update = await req.json();
      await onUpdate(update);
    } catch (e) {
      console.error("update failed", e);
    }
    return new Response("ok", { status: 200 });
  }

  return new Response("not found", { status: 404 });
}

export default {
  async fetch(request, env) {
    return handle(request, env);
  },
};
