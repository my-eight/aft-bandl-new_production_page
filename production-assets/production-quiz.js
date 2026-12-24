(() => {
  const form = document.querySelector("[data-embroidery-quiz]");
  const questions = [
    {
      title: "На каких изделиях нужна вышивка?",
      options: ["Банные шапки", "Коврики", "Варежки", "Банные наборы", "Нужна помощь с выбором"],
    },
    {
      title: "Какие модели и цвета рассматриваете?",
      options: ["Модели из каталога Bandl", "Определённые цвета войлока", "Своя форма или размер", "Нужно подобрать модели", "Хотим обсудить вышивку на своих изделиях"],
    },
    {
      title: "Что нужно вышить?",
      options: ["Логотип компании", "Надпись или имя", "Рисунок или эмблему", "Разные вышивки для одного тиража", "Пока выбираем"],
    },
    {
      title: "В каком виде у вас есть макет?",
      options: ["Векторный файл", "Изображение или фото", "Текст для надписи", "Эскиз или референс", "Нужна помощь с макетом"],
    },
    {
      title: "Где разместить вышивку?",
      options: ["По центру", "Сбоку или у края", "На нескольких участках", "По нашей схеме размещения", "Нужна рекомендация"],
    },
    {
      title: "Какой тираж вы рассматриваете?",
      hint: "Для разных изделий можно отметить несколько диапазонов.",
      options: ["До 49 изделий", "50–99 изделий", "100–299 изделий", "300 и больше", "Тираж пока обсуждается"],
      detail: "Точное количество по изделиям, если известно",
    },
    {
      title: "Какие сроки нужно учесть?",
      options: ["К конкретной дате", "Нужно как можно скорее", "Срок гибкий", "Планируем заказывать партиями"],
      detail: "Желаемая дата или график поставки",
    },
    {
      title: "Что учесть при упаковке и получении?",
      options: ["Индивидуальная упаковка", "Разделить товары по моделям или заказам", "Доставка в другой город", "Хотим обсудить самовывоз", "Детали уточним при расчёте"],
    },
    {
      title: "Добавить к запросу масла для бани?",
      options: ["Хвойные ароматы", "Цитрусовые ароматы", "Мята или эвкалипт", "Набор разных ароматов", "Нужна помощь с подбором", "Нет, только вышивка"],
      exclusive: "Нет, только вышивка",
      detail: "Желаемые ароматы или объёмы",
    },
  ];

  const contacts = form.querySelector("[data-quiz-contacts]");
  const steps = questions.map((question, index) => {
    const step = document.createElement("fieldset");
    const hint = `embroidery-quiz-hint-${index + 1}`;
    step.className = "production-quiz__step";
    step.setAttribute("aria-describedby", hint);
    step.innerHTML = '<legend></legend><p class="production-quiz__hint"></p><div class="production-quiz__options"></div>';
    step.querySelector("legend").textContent = question.title;
    const description = step.querySelector("p");
    description.id = hint;
    description.textContent = question.hint || "Можно выбрать несколько вариантов.";

    const options = step.querySelector(".production-quiz__options");
    for (const option of question.options) {
      const label = document.createElement("label");
      label.className = "production-quiz__option";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = `question-${index + 1}`;
      checkbox.value = option;
      checkbox.toggleAttribute("data-quiz-exclusive", option === question.exclusive);
      const title = document.createElement("span");
      title.textContent = option;
      label.append(checkbox, title);
      options.append(label);
    }

    if (question.detail) {
      const label = document.createElement("label");
      label.className = "production-quiz__detail";
      label.textContent = question.detail;
      const input = document.createElement("input");
      input.className = "ym-disable-keys";
      input.name = `detail-${index + 1}`;
      input.maxLength = 160;
      input.setAttribute("data-quiz-detail", "");
      label.append(input);
      step.append(label);
    }
    return step;
  });
  form.querySelector("[data-quiz-questions]").append(...steps);
  steps.push(contacts);

  const counter = form.querySelector("[data-quiz-count]");
  const progress = form.querySelector("[data-quiz-progress]");
  const back = form.querySelector("[data-quiz-back]");
  const next = form.querySelector("[data-quiz-next]");
  const error = form.querySelector("[data-quiz-error]");
  const result = form.querySelector("[data-quiz-result]");
  const resultHeading = form.querySelector("[data-quiz-result-heading]");
  const mail = form.querySelector("[data-quiz-mail]");
  const emailDestination = mail.getAttribute("href");
  const summary = form.querySelector("[data-quiz-summary]");
  const preview = form.querySelector("[data-quiz-preview]");
  const copyStatus = form.querySelector("[data-quiz-copy-status]");
  const header = document.querySelector("[data-header='main']");
  const { name, phone, email } = form.elements;
  const contactFields = [name, phone, email];
  const visitedContacts = new Set();
  const last = steps.length - 1;
  let current = 0;
  let contactsSubmitted = false;

  const phoneMask = typeof window.IMask === "function" && window.IMask(phone, {
    mask: [
      { mask: "+{7} (000) 000-00-00" },
      { mask: "+0000000[00000000]" },
    ],
    prepare(value, masked) {
      return masked.rawInputValue ? value : value.replace(/^\s*8/, "7");
    },
    dispatch(appended, masked, _flags, tail) {
      const input = (masked.rawInputValue + appended + (tail?.toString() || "")).replace(/[^\d+]/g, "");
      const international = input.startsWith("+") && !input.startsWith("+7");
      return masked.compiledMasks[international ? 1 : 0];
    },
  });

  function normalizePhone(value) {
    const digits = value.trim().replace(/[\s().\u2010-\u2015-]/g, "").replace(/^00/, "+");
    if (/^\+7[1-9]\d{9}$/.test(digits) || /^\+[1-689]\d{6,14}$/.test(digits)) return digits;
    if (/^[78][1-9]\d{9}$/.test(digits)) return `+7${digits.slice(1)}`;
    if (/^[1-9]\d{9}$/.test(digits)) return `+7${digits}`;
    return "";
  }

  function isEmail(value) {
    const [local, domain, extra] = value.split("@");
    if (!local || !domain || extra !== undefined || local.length > 64) return false;
    const mailbox = /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_`{|}~.-]+$/u;
    const domainLabel = /^[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{N}])?$/u;
    const labels = domain.split(".");
    const extension = labels.at(-1);
    return mailbox.test(local) && local.split(".").every(Boolean)
      && labels.length > 1 && labels.every(label => domainLabel.test(label))
      && extension.length > 1 && /\p{L}/u.test(extension);
  }

  function setContactError(field, message) {
    const output = document.getElementById(field.getAttribute("aria-describedby"));
    if (output.textContent !== message) output.textContent = message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function validateContacts() {
    const fullName = name.value.trim();
    const phoneValue = phone.value.trim();
    const emailValue = email.value.trim();
    const messages = [
      !fullName ? "Укажите ваше имя." : !/^\p{L}[\p{L}\p{M} .’'·\u2010\u2011-]*$/u.test(fullName)
        ? "Введите имя буквами. Можно использовать пробел, дефис и апостроф." : "",
      phoneValue && !normalizePhone(phoneValue) ? "Введите номер полностью с кодом страны."
        : contactsSubmitted && !phoneValue && !emailValue ? "Укажите телефон или электронную почту." : "",
      emailValue && !isEmail(emailValue) ? "Укажите адрес в формате name@example.ru." : "",
    ];

    contactFields.forEach((field, index) => {
      if (contactsSubmitted || visitedContacts.has(field)) setContactError(field, messages[index]);
    });

    return contactFields.find((_, index) => messages[index]);
  }

  phone.addEventListener("paste", (event) => {
    const text = event.clipboardData?.getData("text").trim();
    const replacing = !phone.value || (phone.selectionStart === 0 && phone.selectionEnd === phone.value.length);
    if (!text || !replacing) return;

    event.preventDefault();
    const normalized = normalizePhone(text);
    if (!normalized) {
      visitedContacts.add(phone);
      setContactError(phone, "Вставьте полный номер, например +7 (999) 123-45-67.");
      return;
    }

    if (phoneMask) phoneMask.value = normalized;
    else phone.value = normalized;
    phone.dispatchEvent(new Event("input", { bubbles: true }));
  });

  contacts.addEventListener("focusout", ({ target }) => {
    if (!contactFields.includes(target)) return;
    visitedContacts.add(target);
    validateContacts();
  });

  contacts.addEventListener("input", () => validateContacts());

  function showStep(index, moveFocus = true) {
    current = index;
    steps.forEach((step, position) => {
      step.hidden = position !== index;
    });
    counter.textContent = `Шаг ${index + 1} из ${steps.length}`;
    progress.value = index + 1;
    back.hidden = index === 0;
    next.textContent = index === last ? "Подготовить письмо" : "Далее";
    error.textContent = "";
    result.hidden = true;

    if (moveFocus) {
      const step = steps[index];
      const legend = step.querySelector("legend");
      legend.tabIndex = -1;
      legend.focus({ preventScroll: true });
      const bounds = legend.getBoundingClientRect();
      if (bounds.top < header.getBoundingClientRect().bottom || bounds.bottom > window.innerHeight) {
        step.scrollIntoView({ block: "start" });
      }
    }
  }

  function report(message, field) {
    error.textContent = message;
    field.focus();
  }

  form.addEventListener("input", (event) => {
    const field = event.target;
    error.textContent = "";
    result.hidden = true;
    if (field.type !== "checkbox") return;

    const step = field.closest("fieldset");
    const exclusive = step.querySelector("[data-quiz-exclusive]");
    if (!exclusive) return;

    const details = step.querySelector("[data-quiz-detail]");
    if (field === exclusive && field.checked) {
      step.querySelectorAll("input[type='checkbox']:checked").forEach((choice) => {
        if (choice !== exclusive) choice.checked = false;
      });
      details.value = "";
    } else if (field.checked) {
      exclusive.checked = false;
    }
    details.closest("label").hidden = exclusive.checked;
  });

  back.addEventListener("click", () => showStep(current - 1));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (current < last) {
      const group = steps[current];
      if (!group.querySelector("input[type='checkbox']:checked")) {
        report("Выберите хотя бы один вариант.", group.querySelector("input[type='checkbox']"));
        return;
      }
      showStep(current + 1);
      return;
    }

    contactsSubmitted = true;
    const invalidContact = validateContacts();
    if (invalidContact) {
      invalidContact.focus();
      return;
    }

    const answers = questions.map((question, index) => {
      const step = steps[index];
      const choices = [...step.querySelectorAll("input[type='checkbox']:checked")].map(choice => choice.value);
      const detail = step.querySelector("[data-quiz-detail]")?.value.trim();
      return [question.title, choices.join(", "), detail].filter(Boolean).join("\n");
    });
    const contactLines = [...contacts.querySelectorAll("input, textarea")].flatMap((field) => {
      const value = field.value.trim();
      return value ? [`${field.labels[0].textContent.trim()}: ${value}`] : [];
    });
    const subject = "Запрос на расчёт вышивки Bandl";
    const letter = [subject, ...answers, ["Контакты", ...contactLines].join("\n")].join("\n\n");

    summary.value = letter;
    const mailBody = letter.replace(/\n/g, "\r\n");
    mail.href = `${emailDestination}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    preview.open = false;
    copyStatus.textContent = "";
    result.hidden = false;
    resultHeading.focus();
  });

  form.querySelector("[data-quiz-copy]").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summary.value);
      copyStatus.textContent = "Текст заявки скопирован.";
    } catch {
      preview.open = true;
      summary.select();
      copyStatus.textContent = "Текст выделен. Скопируйте его из поля заявки.";
    }
  });

  showStep(0, false);
  form.hidden = false;
})();
