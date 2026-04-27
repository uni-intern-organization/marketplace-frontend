export type Locale = 'ru' | 'en' | 'kk'

export const locales: Locale[] = ['ru', 'en', 'kk']

export const localeLabels: Record<Locale, string> = {
  ru: 'RU',
  en: 'EN',
  kk: 'KK',
}

type TranslationDict = {
  nav: {
    vacancies: string
    recommendations: string
    postJob: string
    cabinet: string
    logout: string
    login: string
    register: string
    myVacancies: string
    applications: string
    findCandidates: string
    blog: string
    careerAi: string
    careerChat: string
  }
  roles: {
    student: string
    recruiter: string
    admin: string
  }
  employment: {
    anyType: string
    remote: string
    hybrid: string
    onsite: string
  }
  common: {
    find: string
    save: string
    cancel: string
    loading: string
    networkError: string
    edit: string
    delete: string
    back: string
    notSpecified: string
    anyCity: string
    city: string
    noResults: string
    changeFilters: string
    search: string
    minExperience: string
    noExperienceRequired: string
    education: string
    skills: string
    skillsPlaceholder: string
    menu: string
    close: string
  }
  home: {
    findInternship: string
    findCandidates: string
    searchPlaceholder: string
    searchCandidatesHint: string
    vacancies: string
    candidates: string
    noVacancies: string
    noCandidates: string
    noCandidatesByCity: string
    noCandidatesBySkill: string
    searchError: string
    enterCriteria: string
    recommendationsLink: string
    signInPrompt: string
    signInPromptSuffix: string
    registerLink: string
    or: string
    loginLink: string
    signInToApply: string
    blogSectionTitle: string
    blogSectionMore: string
  }
  guest: {
    needAuthTitle: string
    needAuthHint: string
    openLogin: string
    openRegister: string
  }
  auth: {
    login: string
    register: string
    email: string
    password: string
    noAccount: string
    registerPrompt: string
    haveAccount: string
    loginPrompt: string
    enterEmail: string
    invalidEmail: string
    enterPassword: string
    passwordMinLength: string
    loginError: string
    registerError: string
    invalidCredentials: string
    userAlreadyRegistered: string
    emailPasswordRequired: string
    invalidBody: string
    methodNotAllowed: string
    internalError: string
    failedToCreateUser: string
    invalidRole: string
    role: string
    roleStudent: string
    roleRecruiter: string
    roleAdmin: string
  }
  dashboard: {
    studentGreeting: string
    studentTitle: string
    studentSubtitle: string
    recruiterTitle: string
    recruiterSubtitle: string
    findInternship: string
    findInternshipDesc: string
    recommendations: string
    recommendationsDesc: string
    myApplications: string
    myApplicationsDesc: string
    invitations: string
    invitationsDesc: string
    profile: string
    profileDesc: string
    findCandidates: string
    findCandidatesDesc: string
    myJobs: string
    myJobsDesc: string
    companyProfile: string
    companyProfileDesc: string
    viewVacancies: string
    recommendationsBtn: string
    goTo: string
    edit: string
    searchCandidates: string
    blogTips: string
    blogTipsDesc: string
  }
  blog: {
    title: string
    subtitle: string
    writePost: string
    search: string
    searchPlaceholder: string
    editorial: string
    readMore: string
    noPosts: string
    loginToWrite: string
    notFound: string
    backToList: string
    deleteConfirm: string
    deleted: string
    deleteError: string
    cannotEdit: string
    fillAll: string
    saveError: string
    saved: string
    published: string
    newPost: string
    editPost: string
    editorHint: string
    fieldTitle: string
    fieldExcerpt: string
    fieldBody: string
    bodyPlaceholder: string
    save: string
    publish: string
    coverImageLabel: string
    coverImageHint: string
    coverImageChoose: string
    coverImageRemove: string
    coverImageTooLarge: string
    coverImageInvalid: string
  }
  careerAi: {
    title: string
    subtitle: string
    label: string
    pdfHint: string
    pdfChoose: string
    pdfParsing: string
    pdfClear: string
    pdfSelected: string
    pdfNotPdf: string
    pdfTooLarge: string
    pdfReadError: string
    pdfNoText: string
    pdfLoaded: string
    textFromProfile: string
    analyze: string
    analyzing: string
    loadFromProfile: string
    resultsTitle: string
    matchedKeywords: string
    broadMatch: string
    tooShort: string
    error: string
    disclaimer: string
    loginHint: string
    needProfile: string
    profileEmpty: string
    profileLoaded: string
    sourceApi: string
    sourceLocal: string
    score: string
    dashboardHint: string
    noDirectionsMatch: string
    vacanciesFetchError: string
    noVacanciesInCatalog: string
    noMatchingVacancies: string
    vacancyMatchHint: string
    browseVacancies: string
    resultsFromDbOnly: string
    ragButton: string
    ragAnalyzing: string
    ragTitle: string
    ragNarrative: string
    ragLinks: string
    vacancyCardsTitle: string
    matchPercentLabel: string
    score100Label: string
    missingSkillsLabel: string
    learnNextLabel: string
    localMatchSectionHint: string
    openVacancy: string
    ragError: string
    professions: {
      frontend: string
      backend: string
      fullstack: string
      mobile: string
      data: string
      ml: string
      devops: string
      qa: string
      security: string
      product: string
      design: string
      marketing: string
      ba: string
      hr: string
      finance: string
    }
  }
  careerChat: {
    title: string
    subtitle: string
    placeholder: string
    send: string
    emptyHint: string
    vacancyContext: string
    vacancyActions: string
    suitableVacancies: string
    openVacancy: string
    matchScore100Label: string
    missingSkillsLabel: string
    learnNextLabel: string
    disclaimer: string
    error: string
  }
  jobs: {
    title: string
    vacancies: string
    jobTitle: string
    searchPlaceholder: string
    titleRequired: string
    companyName: string
    companyRequired: string
    description: string
    descriptionRequired: string
    requiredSkills: string
    skillsRequired: string
    locationRequired: string
    employmentTypeRequired: string
    location: string
    employmentType: string
    minExperience: string
    noVacancies: string
    apply: string
    applied: string
    backToVacancies: string
    coverLetter: string
    coverLetterPlaceholder: string
    applicationSent: string
    applicationError: string
    applyGuestTitle: string
    applyGuestBody: string
    applyLoginCta: string
    applyRegisterCta: string
    experienceFrom: string
    internshipReviewsTitle: string
    internshipReviewsSubtitle: string
    internshipReviewsEmpty: string
    internshipReviewFormTitle: string
    internshipReviewPlaceholder: string
    internshipReviewSubmit: string
    internshipReviewThanks: string
    internshipReviewTooShort: string
    internshipReviewError: string
    internshipReviewLogin: string
    internshipReviewNotVerified: string
    internshipReviewVerifiedHint: string
    internshipReviewStudentOnly: string
    internshipReviewsLoadError: string
  }
  candidates: {
    title: string
    forVacancy: string
    noCandidates: string
    changeRequirements: string
    city: string
    experience: string
    years: string
    profileTitle: string
    invitationSent: string
    invitationError: string
    profileNotFound: string
    profilePartialOnly: string
  }
  applications: {
    title: string
    myApplications: string
    status: string
    noApplications: string
    vacancy: string
    company: string
    recruiterId: string
    candidateLabel: string
    candidateNoContact: string
    statusNew: string
    statusViewed: string
    statusAccepted: string
    statusRejected: string
    studentProfileBtn: string
    acceptBtn: string
    rejectBtn: string
  }
  invitations: {
    title: string
    noInvitations: string
    accept: string
    decline: string
    statusPending: string
    statusAccepted: string
    statusDeclined: string
    fromRecruiter: string
    vacancyLabel: string
  }
  profile: {
    title: string
    mainData: string
    fullName: string
    phone: string
    about: string
    education: string
    experience: string
    availability: string
    resume: string
    resumeOptional: string
    uploadResume: string
    replaceResume: string
    download: string
    saved: string
    saveError: string
    requiredFullName: string
    requiredPhone: string
    requiredAbout: string
    requiredSkills: string
    requiredEducation: string
    requiredCity: string
    requiredFormat: string
    completeLabel: string
  }
  company: {
    title: string
    companyName: string
    description: string
    saved: string
  }
  recruiter: {
    myJobs: string
    postJob: string
    editJob: string
    deleteJob: string
    candidates: string
    noJobs: string
    createFirst: string
    createJob: string
    deleteConfirm: string
    jobDeleted: string
    newVacancy: string
    editVacancy: string
    vacancyCreated: string
    vacancyUpdated: string
  }
  shared: {
    notFound: string
    notFoundDesc: string
    goHome: string
    unauthorized: string
  }
  footer: {
    description: string
    vacancies: string
    allVacancies: string
    searchInternships: string
    forRecruiters: string
    myVacancies: string
    postVacancy: string
    applications: string
    about: string
    main: string
    login: string
    register: string
    copyright: string
    blog: string
  }
}

const ru: TranslationDict = {
  nav: {
    vacancies: 'Вакансии',
    recommendations: 'Подборки',
    postJob: 'Опубликовать вакансию',
    cabinet: 'Кабинет',
    logout: 'Выход',
    login: 'Вход',
    register: 'Регистрация',
    myVacancies: 'Мои вакансии',
    applications: 'Мои отклики',
    findCandidates: 'Найти студентов',
    blog: 'Советы',
    careerAi: 'AI карьера',
    careerChat: 'Чат карьеры',
  },
  roles: { student: 'Студент', recruiter: 'Работодатель', admin: 'Администратор' },
  employment: { anyType: 'Любой формат', remote: 'Удалённо', hybrid: 'Гибрид', onsite: 'В офисе' },
  common: {
    find: 'Найти',
    save: 'Сохранить',
    cancel: 'Отмена',
    loading: 'Загрузка...',
    networkError: 'Не удалось связаться с сервисом. Проверьте интернет и попробуйте снова чуть позже.',
    edit: 'Изменить',
    delete: 'Удалить',
    back: 'Назад',
    notSpecified: 'Не указано',
    anyCity: 'Любой город',
    city: 'Город',
    noResults: 'Ничего не найдено',
    changeFilters: 'Измените параметры поиска',
    search: 'Поиск...',
    minExperience: 'Опыт (лет)',
    noExperienceRequired: 'Опыт не требуется',
    education: 'Образование',
    skills: 'Навыки',
    skillsPlaceholder: 'Перечислите через запятую',
    menu: 'Меню',
    close: 'Закрыть',
  },
  home: {
    findInternship: 'Найти стажировку',
    findCandidates: 'Найти студентов',
    searchPlaceholder: 'Должность, технологии или компания',
    searchCandidatesHint: 'Поиск по навыкам, городу, опыту и образованию.',
    vacancies: 'Вакансии',
    candidates: 'Студенты',
    noVacancies: 'Вакансии не найдены',
    noCandidates: 'Студенты не найдены',
    noCandidatesByCity: 'В этом городе нет подходящих студентов.',
    noCandidatesBySkill: 'Студентов с такими навыками не найдено.',
    searchError: 'Ошибка поиска. Попробуйте снова.',
    enterCriteria: 'Введите критерии и нажмите «Найти».',
    recommendationsLink: 'Подборка для вас →',
    signInPrompt: 'Войдите, чтобы получать подборки вакансий.',
    signInPromptSuffix: ', чтобы получать подборки вакансий.',
    registerLink: 'Зарегистрируйтесь',
    or: ' или ',
    loginLink: 'войдите',
    signInToApply: 'Войдите и откликайтесь на вакансии.',
    blogSectionTitle: 'Советы и статьи',
    blogSectionMore: 'Все материалы →',
  },
  guest: {
    needAuthTitle: 'Сначала войдите или зарегистрируйтесь',
    needAuthHint:
      'Чтобы просматривать вакансии и компании, откликаться и пользоваться поиском, создайте аккаунт. Уже зарегистрированы? Войдите.',
    openLogin: 'Вход',
    openRegister: 'Регистрация',
  },
  auth: {
    login: 'Вход',
    register: 'Регистрация',
    email: 'Email',
    password: 'Пароль',
    noAccount: 'Нет аккаунта?',
    registerPrompt: 'Создать',
    haveAccount: 'Уже есть аккаунт?',
    loginPrompt: 'Войти',
    enterEmail: 'Email',
    invalidEmail: 'Некорректный адрес',
    enterPassword: 'Пароль',
    passwordMinLength: 'Минимум 6 символов',
    loginError: 'Ошибка входа',
    registerError: 'Ошибка регистрации',
    invalidCredentials: 'Неверные данные',
    userAlreadyRegistered: 'Пользователь уже зарегистрирован',
    emailPasswordRequired: 'Email и пароль обязательны',
    invalidBody: 'Неверный формат данных',
    methodNotAllowed: 'Операция не допустима',
    internalError: 'Внутренняя ошибка сервера',
    failedToCreateUser: 'Не удалось создать пользователя',
    invalidRole: 'Роль должна быть student, recruiter или admin',
    role: 'Кто вы?',
    roleStudent: 'Студент',
    roleRecruiter: 'Работодатель',
    roleAdmin: 'Администратор',
  },
  dashboard: {
    studentGreeting: 'Привет, ',
    studentTitle: 'Кабинет студента',
    studentSubtitle: 'Следите за откликами, смотрите подборки и обновляйте профиль.',
    recruiterTitle: 'Кабинет работодателя',
    recruiterSubtitle: 'Опубликуйте вакансию, найдите студентов, обработайте отклики.',
    findInternship: 'Поиск вакансий',
    findInternshipDesc: 'По навыкам, городу и формату работы.',
    recommendations: 'Подборки',
    recommendationsDesc: 'Вакансии, подобранные именно для вас.',
    myApplications: 'Мои отклики',
    myApplicationsDesc: 'Статусы ваших откликов.',
    invitations: 'Приглашения',
    invitationsDesc: 'Приглашения от работодателей.',
    profile: 'Профиль',
    profileDesc: 'Резюме, навыки, образование и контакты.',
    findCandidates: 'Поиск студентов',
    findCandidatesDesc: 'По технологиям, городу, опыту.',
    myJobs: 'Мои вакансии',
    myJobsDesc: 'Создавайте и управляйте вакансиями.',
    companyProfile: 'О компании',
    companyProfileDesc: 'Название, контакты, логотип.',
    viewVacancies: 'Все вакансии',
    recommendationsBtn: 'Подборки',
    goTo: 'Перейти',
    edit: 'Изменить',
    searchCandidates: 'Поиск студентов',
    blogTips: 'Советы и блог',
    blogTipsDesc: 'Статьи о собеседованиях, резюме и стажировках — напишите свой материал.',
  },
  blog: {
    title: 'Советы и блог',
    subtitle: 'Материалы JumpY и сообщества: собеседования, резюме, первая стажировка. Пишите статьи — это полезно для SEO и кандидатов.',
    writePost: 'Написать совет',
    search: 'Поиск по статьям',
    searchPlaceholder: 'Тема, автор, ключевые слова…',
    editorial: 'Редакция',
    readMore: 'Читать',
    noPosts: 'Статей по запросу не найдено.',
    loginToWrite: 'Чтобы опубликовать совет, войдите как студент или работодатель:',
    notFound: 'Статья не найдена.',
    backToList: 'К списку статей',
    deleteConfirm: 'Удалить эту статью? Действие необратимо.',
    deleted: 'Статья удалена',
    deleteError: 'Не удалось удалить',
    cannotEdit: 'Нет прав на редактирование',
    fillAll: 'Заполните заголовок, краткое описание и текст',
    saveError: 'Не удалось сохранить',
    saved: 'Изменения сохранены',
    published: 'Статья опубликована',
    newPost: 'Новая статья',
    editPost: 'Редактирование статьи',
    editorHint: 'Текст поддерживает абзацы (пустая строка) и выделение **жирным**.',
    fieldTitle: 'Заголовок',
    fieldExcerpt: 'Краткое описание (для списка и SEO)',
    fieldBody: 'Текст статьи',
    bodyPlaceholder: 'Несколько абзацев о том, что хотите передать читателям…',
    save: 'Сохранить',
    publish: 'Опубликовать',
    coverImageLabel: 'Обложка статьи',
    coverImageHint: 'Необязательно. JPG, PNG или WEBP — изображение сжимается для быстрой загрузки.',
    coverImageChoose: 'Выбрать изображение',
    coverImageRemove: 'Убрать обложку',
    coverImageTooLarge: 'Файл слишком большой после сжатия. Выберите другое фото или уменьшите его.',
    coverImageInvalid: 'Допустимы только JPG, PNG и WEBP.',
  },
  careerAi: {
    title: 'Подбор вакансий по резюме',
    subtitle:
      'Загрузите резюме в PDF или используйте текст из профиля студента. Мы сравниваем его с открытыми вакансиями на платформе и показываем наиболее подходящие.',
    label: 'Загрузите резюме (PDF)',
    pdfHint: 'Только PDF, до 10 МБ. Текст читается на вашем устройстве.',
    pdfChoose: 'Выбрать PDF',
    pdfParsing: 'Чтение PDF…',
    pdfClear: 'Сбросить',
    pdfSelected: 'Файл',
    pdfNotPdf: 'Нужен файл в формате PDF.',
    pdfTooLarge: 'Файл больше 10 МБ. Выберите другой.',
    pdfReadError: 'Не удалось прочитать PDF. Попробуйте другой файл.',
    pdfNoText: 'Из файла почти не удалось прочитать текст — попробуйте другой PDF или заполните профиль.',
    pdfLoaded: 'Текст из PDF загружен',
    textFromProfile: 'Используется текст из профиля. Загрузите PDF, чтобы заменить его.',
    analyze: 'Найти вакансии',
    analyzing: 'Поиск…',
    loadFromProfile: 'Загрузить из профиля',
    resultsTitle: 'Вакансии по вашему резюме',
    matchedKeywords: 'Совпадения в тексте',
    broadMatch: 'Общее направление для старта — в резюме больше конкретных навыков даст точнее результат.',
    tooShort: 'Слишком мало текста для анализа. Загрузите PDF с текстом или данные из профиля.',
    error: 'Не удалось выполнить анализ. Попробуйте снова.',
    disclaimer:
      'Результат строится по совпадению вашего резюме с описаниями вакансий. Это подсказка, а не оценка кадровика и не гарантия приёма на работу.',
    loginHint: 'Чтобы подтянуть данные из профиля студента, войдите:',
    needProfile: 'Войдите как студент и заполните профиль.',
    profileEmpty: 'В профиле пока нет текста для загрузки.',
    profileLoaded: 'Текст загружен из профиля',
    sourceApi: 'Расширенный подбор (если включён)',
    sourceLocal: 'Подбор по тексту резюме и вакансий',
    score: 'Релевантность',
    dashboardHint: 'Подбор вакансий по тексту резюме.',
    noDirectionsMatch:
      'По ключевым словам не удалось выделить явные направления. Дополните резюме навыками и технологиями — подсказки станут точнее.',
    vacanciesFetchError: 'Не удалось загрузить вакансии. Проверьте подключение к интернету и попробуйте позже.',
    noVacanciesInCatalog: 'Сейчас на платформе нет открытых вакансий. Зайдите позже.',
    noMatchingVacancies:
      'Вакансии есть, но пока нет хорошего совпадения с вашим резюме. Добавьте в текст навыки, стек и опыт из типичных требований.',
    vacancyMatchHint: 'Чем подробнее резюме, тем точнее может быть подбор.',
    browseVacancies: 'Все вакансии',
    resultsFromDbOnly: 'Список формируется по тексту вашего резюме и текстам вакансий.',
    ragButton: 'RAG: ИИ + индекс вакансий',
    ragAnalyzing: 'RAG…',
    ragTitle: 'Семантический поиск (RAG)',
    ragNarrative: 'Краткий вывод',
    ragLinks: 'Релевантные вакансии (по смыслу)',
    vacancyCardsTitle: 'Подходящие по резюме (матч от ~38%)',
    matchPercentLabel: 'Совпадение',
    score100Label: 'Балл 0–100 (относительно лучшей в списке)',
    missingSkillsLabel: 'Пробелы по требованиям',
    learnNextLabel: 'Что учить в первую очередь',
    localMatchSectionHint:
      'Локальный слой: текст резюме ↔ каталог вакансий в БД. Балл и пробелы по строке «требуемые навыки».',
    openVacancy: 'Открыть',
    ragError: 'RAG недоступен. Проверьте OPENAI_API_KEY и индекс (POST /api/admin/rag/reindex).',
    professions: {
      frontend: 'Frontend-разработчик',
      backend: 'Backend-разработчик',
      fullstack: 'Fullstack-разработчик',
      mobile: 'Mobile-разработчик (iOS / Android / кроссплатформа)',
      data: 'Инженер / аналитик данных',
      ml: 'ML / Data Science',
      devops: 'DevOps / SRE / платформенная инженерия',
      qa: 'QA / тестирование',
      security: 'Информационная безопасность',
      product: 'Product manager / владелец продукта',
      design: 'UX/UI-дизайн',
      marketing: 'Маркетинг / performance / контент',
      ba: 'Бизнес- или системный аналитик',
      hr: 'HR / рекрутинг',
      finance: 'Финансы / бухгалтерия / аналитика',
    },
  },
  careerChat: {
    title: 'Карьерный чат',
    subtitle:
      'Спросите про стажировки, резюме, собеседования. Ответ учитывает ваш профиль на платформе.',
    placeholder: 'Например: как усилить блок «Опыт» под стажировку в разработке?',
    send: 'Отправить',
    emptyHint: 'Напишите сообщение ниже — ассистент видит вашу роль и данные профиля.',
    vacancyContext: 'Контекст вакансии',
    vacancyActions: 'Подборка с кнопками',
    suitableVacancies: 'Подходящие для вас (по профилю)',
    openVacancy: 'Открыть вакансию',
    matchScore100Label: 'Балл',
    missingSkillsLabel: 'Не хватает по требованиям',
    learnNextLabel: 'Что подтянуть',
    disclaimer:
      'Подсказки общие и не заменяют решения работодателя. Открытые вакансии — в каталоге /jobs.',
    error: 'Не удалось получить ответ. Проверьте OPENAI_API_KEY на сервере.',
  },
  jobs: {
    title: 'Вакансии',
    vacancies: 'Вакансии',
    jobTitle: 'Название должности',
    searchPlaceholder: 'Название должности или технология',
    titleRequired: 'Заполните название должности',
    companyName: 'Компания',
    companyRequired: 'Назовите компанию',
    description: 'Описание работы',
    descriptionRequired: 'Опишите задачи и требования',
    requiredSkills: 'Требуемые навыки',
    skillsRequired: 'Перечислите необходимые технологии',
    locationRequired: 'Выберите город',
    employmentTypeRequired: 'Выберите формат работы',
    location: 'Город',
    employmentType: 'Формат работы',
    minExperience: 'Минимальный опыт (лет)',
    noVacancies: 'Вакансии не найдены',
    apply: 'Откликнуться',
    applied: 'Вы уже откликнулись',
    backToVacancies: 'К вакансиям',
    coverLetter: 'Сопроводительное письмо',
    coverLetterPlaceholder: 'Расскажите о себе...',
    applicationSent: 'Отклик отправлен',
    applicationError: 'Ошибка отправки',
    applyGuestTitle: 'Отклик доступен после входа',
    applyGuestBody:
      'Чтобы отправить отклик, работодатель видел ваш профиль, а вы — статус заявки, войдите как студент или зарегистрируйтесь. Просмотр вакансии доступен всем.',
    applyLoginCta: 'Войти',
    applyRegisterCta: 'Регистрация студента',
    experienceFrom: 'Опыт от',
    internshipReviewsTitle: 'Отзывы о стажировке',
    internshipReviewsSubtitle: 'Впечатления тех, кто уже стажировался по этой вакансии.',
    internshipReviewsEmpty: 'Пока никто не поделился впечатлениями. Будьте первым.',
    internshipReviewFormTitle: 'Поделиться впечатлением',
    internshipReviewPlaceholder:
      'Как проходили отбор, что понравилось в команде, советы будущим стажёрам…',
    internshipReviewSubmit: 'Опубликовать отзыв',
    internshipReviewThanks: 'Спасибо! Отзыв сохранён.',
    internshipReviewTooShort: 'Минимум 10 символов.',
    internshipReviewError: 'Не удалось сохранить отзыв',
    internshipReviewLogin: 'Чтобы оставить отзыв, войдите:',
    internshipReviewNotVerified:
      'Вы не можете оставить отзыв, так как не проходили стажировку в этой компании',
    internshipReviewVerifiedHint:
      'Опубликовать отзыв могут только студенты с завершённой стажировкой в компании этой вакансии.',
    internshipReviewStudentOnly: 'Отзывы о стажировке могут оставлять только студенты.',
    internshipReviewsLoadError: 'Не удалось загрузить отзывы. Попробуйте обновить страницу.',
  },
  candidates: {
    title: 'Студенты',
    noCandidates: 'Студенты не найдены',
    changeRequirements: 'Попробуйте изменить критерии',
    city: 'Город',
    experience: 'Опыт',
    years: 'лет',
    forVacancy: 'на эту вакансию',
    profileTitle: 'Профиль студента',
    invitationSent: 'Приглашение отправлено',
    invitationError: 'Ошибка отправки',
    profileNotFound: 'Студент не найден',
    profilePartialOnly: 'Загружены только контакты. Полный профиль появится позже.',
  },
  applications: {
    title: 'Отклики',
    myApplications: 'Мои отклики',
    status: 'Статус',
    noApplications: 'Откликов нет',
    vacancy: 'Вакансия',
    company: 'Компания',
    recruiterId: 'ID работодателя',
    candidateLabel: 'Студент',
    candidateNoContact: '— откройте профиль',
    statusNew: 'Новый',
    statusViewed: 'Просмотрен',
    statusAccepted: 'Принят',
    statusRejected: 'Отклонен',
    studentProfileBtn: 'Профиль',
    acceptBtn: 'Рассмотреть',
    rejectBtn: 'Отклонить',
  },
  invitations: {
    title: 'Приглашения',
    noInvitations: 'Приглашений нет',
    accept: 'Принять',
    decline: 'Отклонить',
    statusPending: 'Ожидание ответа',
    statusAccepted: 'Вы приняли приглашение',
    statusDeclined: 'Вы отклонили приглашение',
    fromRecruiter: 'От работодателя',
    vacancyLabel: 'Вакансия',
  },
  profile: {
    title: 'Мой профиль',
    mainData: 'Основная информация',
    fullName: 'Имя и Фамилия',
    phone: 'Телефон',
    about: 'О себе',
    education: 'Образование',
    experience: 'Лет опыта',
    availability: 'Формат работы',
    resume: 'Резюме (PDF)',
    resumeOptional: 'необязательно',
    uploadResume: 'Загрузить резюме',
    replaceResume: 'Заменить резюме',
    download: 'Скачать резюме',
    saved: 'Сохранено',
    saveError: 'Ошибка сохранения',
    requiredFullName: 'Укажите имя и фамилию',
    requiredPhone: 'Формат: +7 XXX XXX XX XX',
    requiredAbout: 'Напишите о себе',
    requiredSkills: 'Перечислите навыки',
    requiredEducation: 'Укажите образование',
    requiredCity: 'Выберите город',
    requiredFormat: 'Укажите формат (удалённо, гибрид, офис)',
    completeLabel: 'Заполненность',
  },
  company: {
    title: 'О компании',
    companyName: 'Название компании',
    description: 'Описание',
    saved: 'Сохранено',
  },
  recruiter: {
    myJobs: 'Мои вакансии',
    postJob: 'Новая вакансия',
    editJob: 'Изменить',
    deleteJob: 'Удалить',
    candidates: 'Студенты',
    noJobs: 'Вакансии не созданы',
    createFirst: 'Создайте первую вакансию',
    createJob: 'Создать вакансию',
    deleteConfirm: 'Удалить вакансию?',
    jobDeleted: 'Удалено',
    newVacancy: 'Новая вакансия',
    editVacancy: 'Редактирование',
    vacancyCreated: 'Вакансия создана',
    vacancyUpdated: 'Вакансия обновлена',
  },
  shared: {
    notFound: 'Страница не найдена',
    notFoundDesc: 'Эта страница больше не существует.',
    goHome: 'На главную',
    unauthorized: 'Доступ запрещён',
  },
  footer: {
    description: 'Платформа для стажировок и первой работы.',
    vacancies: 'Вакансии',
    allVacancies: 'Все вакансии',
    searchInternships: 'Найти вакансию',
    forRecruiters: 'Для работодателей',
    myVacancies: 'Мои вакансии',
    postVacancy: 'Опубликовать',
    applications: 'Мои отклики',
    about: 'О платформе',
    main: 'Главная',
    login: 'Вход',
    register: 'Регистрация',
    copyright: 'Все права защищены.',
    blog: 'Советы',
  },
}

const en: TranslationDict = {
  nav: {
    vacancies: 'Vacancies',
    recommendations: 'Recommendations',
    postJob: 'Post job',
    cabinet: 'Dashboard',
    logout: 'Log out',
    login: 'Sign in',
    register: 'Sign up',
    myVacancies: 'My jobs',
    applications: 'Applications',
    findCandidates: 'Find candidates',
    blog: 'Tips',
    careerAi: 'AI careers',
    careerChat: 'Career chat',
  },
  roles: { student: 'Student', recruiter: 'Recruiter', admin: 'Admin' },
  employment: { anyType: 'Any type', remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' },
  common: {
    find: 'Find',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading...',
    networkError: 'We could not reach the service. Check your internet connection and try again in a moment.',
    edit: 'Edit',
    delete: 'Delete',
    back: 'Back',
    notSpecified: 'Not specified',
    anyCity: 'Any city',
    city: 'City',
    noResults: 'No results',
    changeFilters: 'Change filters',
    search: 'Search...',
    minExperience: 'Min. experience (years)',
    noExperienceRequired: 'No experience required',
    education: 'Education',
    skills: 'Skills',
    skillsPlaceholder: 'Skills (comma-separated)',
    menu: 'Menu',
    close: 'Close',
  },
  home: {
    findInternship: 'Find an internship',
    findCandidates: 'Find candidates',
    searchPlaceholder: 'Job title, skills or company',
    searchCandidatesHint: 'Skills, city, experience and education. Filter by your requirements.',
    vacancies: 'Vacancies',
    candidates: 'Candidates',
    noVacancies: 'No vacancies found',
    noCandidates: 'No candidates found',
    noCandidatesByCity: 'No candidates found for this city.',
    noCandidatesBySkill: 'No students found for these skills.',
    searchError: 'Search failed. Please try again.',
    enterCriteria: 'Enter criteria and click Find to see matching candidates.',
    recommendationsLink: 'Recommendations for you →',
    signInPrompt: 'Sign up or sign in to get personalized recommendations.',
    signInPromptSuffix: ' to get personalized recommendations.',
    registerLink: 'Sign up',
    or: ' or ',
    loginLink: 'sign in',
    signInToApply: 'Sign in or sign up to apply for vacancies and get recommendations.',
    blogSectionTitle: 'Tips & articles',
    blogSectionMore: 'All articles →',
  },
  guest: {
    needAuthTitle: 'Sign in or register first',
    needAuthHint:
      'To browse vacancies and companies, apply and use search, create an account. Already have one? Log in.',
    openLogin: 'Log in',
    openRegister: 'Sign up',
  },
  auth: {
    login: 'Sign in',
    register: 'Sign up',
    email: 'Email',
    password: 'Password',
    noAccount: "Don't have an account?",
    registerPrompt: 'Sign up',
    haveAccount: 'Already have an account?',
    loginPrompt: 'Sign in',
    enterEmail: 'Enter email',
    invalidEmail: 'Invalid email',
    enterPassword: 'Enter password',
    passwordMinLength: 'Password at least 6 characters',
    loginError: 'Sign in failed',
    registerError: 'Registration failed',
    invalidCredentials: 'Invalid credentials',
    userAlreadyRegistered: 'User already registered',
    emailPasswordRequired: 'Email and password are required',
    invalidBody: 'Invalid request format',
    methodNotAllowed: 'Method not allowed',
    internalError: 'Internal server error',
    failedToCreateUser: 'Failed to create user',
    invalidRole: 'Role must be student, recruiter or admin',
    role: 'Role',
    roleStudent: 'Student',
    roleRecruiter: 'Recruiter',
    roleAdmin: 'Administrator',
  },
  dashboard: {
    studentGreeting: 'Hello, ',
    studentTitle: 'Student dashboard',
    studentSubtitle: 'Manage applications, view recommendations and update your profile.',
    recruiterTitle: 'Recruiter dashboard',
    recruiterSubtitle: 'Manage vacancies, find candidates and process applications.',
    findInternship: 'Find internship',
    findInternshipDesc: 'Search vacancies by skills, city and employment type.',
    recommendations: 'Recommendations',
    recommendationsDesc: 'Vacancies matched to your profile and skills.',
    myApplications: 'My applications',
    myApplicationsDesc: 'Track your application statuses.',
    invitations: 'Invitations',
    invitationsDesc: 'Invitations from employers.',
    profile: 'Profile',
    profileDesc: 'Resume, skills, education and contacts.',
    findCandidates: 'Find candidates',
    findCandidatesDesc: 'Search students by skills, city, experience and education.',
    myJobs: 'My jobs',
    myJobsDesc: 'Create and manage vacancies, view candidates per vacancy.',
    companyProfile: 'Company profile',
    companyProfileDesc: 'Company name, contacts and logo.',
    viewVacancies: 'View vacancies',
    recommendationsBtn: 'Recommendations',
    goTo: 'Go',
    edit: 'Edit',
    searchCandidates: 'Search candidates',
    blogTips: 'Tips & blog',
    blogTipsDesc: 'Interview prep, resumes and internships — write your own post.',
  },
  blog: {
    title: 'Tips & blog',
    subtitle: 'Editorial and community posts: interviews, resumes, first internships. Writing helps SEO and candidates.',
    writePost: 'Write a post',
    search: 'Search articles',
    searchPlaceholder: 'Topic, author, keywords…',
    editorial: 'Editorial',
    readMore: 'Read',
    noPosts: 'No articles match your search.',
    loginToWrite: 'To publish a post, sign in as a student or recruiter:',
    notFound: 'Article not found.',
    backToList: 'Back to articles',
    deleteConfirm: 'Delete this article? This cannot be undone.',
    deleted: 'Article deleted',
    deleteError: 'Could not delete',
    cannotEdit: 'You cannot edit this article',
    fillAll: 'Fill in title, excerpt and body',
    saveError: 'Could not save',
    saved: 'Changes saved',
    published: 'Article published',
    newPost: 'New article',
    editPost: 'Edit article',
    editorHint: 'Use blank lines for paragraphs. Wrap text in **double asterisks** for bold.',
    fieldTitle: 'Title',
    fieldExcerpt: 'Short summary (for list & SEO)',
    fieldBody: 'Article body',
    bodyPlaceholder: 'A few paragraphs for your readers…',
    save: 'Save',
    publish: 'Publish',
    coverImageLabel: 'Cover image',
    coverImageHint: 'Optional. JPG, PNG or WEBP — we compress it for faster loading.',
    coverImageChoose: 'Choose image',
    coverImageRemove: 'Remove cover',
    coverImageTooLarge: 'Image is still too large after compression. Try another file or a smaller photo.',
    coverImageInvalid: 'Only JPG, PNG and WEBP are allowed.',
  },
  careerAi: {
    title: 'Vacancies matched to your resume',
    subtitle:
      'Upload your resume as PDF or use text from your student profile. We compare it with open vacancies on the platform and show the best matches.',
    label: 'Upload resume (PDF)',
    pdfHint: 'PDF format, max 10 MB. The text is read on your device.',
    pdfChoose: 'Choose PDF',
    pdfParsing: 'Reading PDF…',
    pdfClear: 'Clear',
    pdfSelected: 'File',
    pdfNotPdf: 'Please choose a PDF file.',
    pdfTooLarge: 'File is larger than 10 MB. Choose another one.',
    pdfReadError: 'Could not read this PDF. Try a different file.',
    pdfNoText: 'We could barely read any text from this file — try another PDF or use your profile.',
    pdfLoaded: 'Text loaded from PDF',
    textFromProfile: 'Using text from your profile. Upload a PDF to replace it.',
    analyze: 'Find vacancies',
    analyzing: 'Searching…',
    loadFromProfile: 'Load from profile',
    resultsTitle: 'Vacancies for your resume',
    matchedKeywords: 'Matches in your text',
    broadMatch: 'General direction — more concrete skills in the resume will sharpen results.',
    tooShort: 'Not enough text to analyze. Upload a text-based PDF or load from your profile.',
    error: 'Analysis failed. Please try again.',
    disclaimer:
      'Results are based on how well your resume text matches vacancy descriptions. This is a hint, not HR advice and not a job guarantee.',
    loginHint: 'Sign in as a student to pull text from your profile:',
    needProfile: 'Sign in as a student and fill your profile.',
    profileEmpty: 'No text in your profile yet.',
    profileLoaded: 'Loaded from profile',
    sourceApi: 'Extended matching (when enabled)',
    sourceLocal: 'Matching from your resume and vacancy texts',
    score: 'Relevance',
    dashboardHint: 'Find vacancies that fit your resume text.',
    noDirectionsMatch:
      'No clear directions from keywords alone. Add skills and technologies to your resume for sharper suggestions.',
    vacanciesFetchError: 'Could not load vacancies. Check your internet connection and try again later.',
    noVacanciesInCatalog: 'There are no open vacancies on the platform right now. Please check back later.',
    noMatchingVacancies:
      'There are vacancies, but none fit your resume well yet. Add skills, stack and experience from typical job posts.',
    vacancyMatchHint: 'The more detail in your resume, the better the match can be.',
    browseVacancies: 'All vacancies',
    resultsFromDbOnly: 'The list is built from your resume text and vacancy descriptions.',
    ragButton: 'RAG: AI + vacancy index',
    ragAnalyzing: 'RAG…',
    ragTitle: 'Semantic search (RAG)',
    ragNarrative: 'Summary',
    ragLinks: 'Relevant vacancies (by meaning)',
    vacancyCardsTitle: 'Good matches from resume (from ~38% match)',
    matchPercentLabel: 'Match',
    score100Label: 'Score 0–100 (relative to best in list)',
    missingSkillsLabel: 'Gaps vs required skills',
    learnNextLabel: 'Learn next',
    localMatchSectionHint:
      'Local layer: resume text ↔ vacancy catalog in DB. Score and gaps use the required_skills field.',
    openVacancy: 'Open',
    ragError: 'RAG unavailable. Set OPENAI_API_KEY and run admin reindex (POST /api/admin/rag/reindex).',
    professions: {
      frontend: 'Frontend developer',
      backend: 'Backend developer',
      fullstack: 'Fullstack developer',
      mobile: 'Mobile developer (iOS / Android / cross-platform)',
      data: 'Data engineer / data analyst',
      ml: 'ML / data science',
      devops: 'DevOps / SRE / platform engineering',
      qa: 'QA / testing',
      security: 'Information security',
      product: 'Product manager / product owner',
      design: 'UX/UI design',
      marketing: 'Marketing / performance / content',
      ba: 'Business or systems analyst',
      hr: 'HR / recruiting',
      finance: 'Finance / accounting / analytics',
    },
  },
  careerChat: {
    title: 'Career chat',
    subtitle:
      'Ask about internships, resumes, interviews. Answers use your platform profile.',
    placeholder: 'e.g. How can I strengthen my projects section?',
    send: 'Send',
    emptyHint: 'Type a message — the assistant sees your role and profile fields.',
    vacancyContext: 'Vacancy context',
    vacancyActions: 'Quick links',
    suitableVacancies: 'Good matches for you',
    openVacancy: 'Open vacancy',
    matchScore100Label: 'Score',
    missingSkillsLabel: 'Missing vs requirements',
    learnNextLabel: 'What to improve first',
    disclaimer:
      'General guidance only — not hiring decisions. Browse real openings at /jobs.',
    error: 'Could not get a reply. Check OPENAI_API_KEY on the server.',
  },
  jobs: {
    title: 'Vacancies',
    vacancies: 'Vacancies',
    jobTitle: 'Job title',
    searchPlaceholder: 'Search by job title',
    titleRequired: 'Enter job title',
    companyName: 'Company',
    companyRequired: 'Enter company name',
    description: 'Description',
    descriptionRequired: 'Fill in the description',
    requiredSkills: 'Required skills (comma-separated)',
    skillsRequired: 'Enter required skills',
    locationRequired: 'Select city',
    employmentTypeRequired: 'Select employment type',
    location: 'City',
    employmentType: 'Employment type',
    minExperience: 'Minimum experience (years)',
    noVacancies: 'No vacancies found',
    apply: 'Apply',
    applied: 'You applied',
    backToVacancies: 'Back to vacancies',
    coverLetter: 'Cover letter (optional)',
    coverLetterPlaceholder: 'Tell us why you are a good fit...',
    applicationSent: 'Application sent',
    applicationError: 'Failed to send',
    applyGuestTitle: 'Sign in to apply',
    applyGuestBody:
      'To submit an application, let employers see your profile, and track your status, sign in as a student or register. Anyone can view this vacancy.',
    applyLoginCta: 'Sign in',
    applyRegisterCta: 'Student registration',
    experienceFrom: 'Experience from',
    internshipReviewsTitle: 'Internship feedback',
    internshipReviewsSubtitle: 'Impressions from people who interned in this role.',
    internshipReviewsEmpty: 'No reviews yet — share yours first.',
    internshipReviewFormTitle: 'Share your experience',
    internshipReviewPlaceholder:
      'How was the process, the team, tips for future interns…',
    internshipReviewSubmit: 'Post review',
    internshipReviewThanks: 'Thanks! Your review was saved.',
    internshipReviewTooShort: 'At least 10 characters.',
    internshipReviewError: 'Could not save review',
    internshipReviewLogin: 'Sign in to leave a review:',
    internshipReviewNotVerified:
      'You cannot leave a review because you have not completed an internship at this company.',
    internshipReviewVerifiedHint:
      'Only students who completed an internship with this vacancy’s company can post a review.',
    internshipReviewStudentOnly: 'Only students can post internship reviews.',
    internshipReviewsLoadError: 'Could not load reviews. Try refreshing the page.',
  },
  candidates: {
    title: 'Candidates for vacancy',
    forVacancy: 'for vacancy',
    noCandidates: 'No candidates found',
    changeRequirements: 'Try changing the vacancy requirements',
    city: 'City',
    experience: 'Experience',
    years: 'years',
    profileTitle: 'Candidate profile',
    invitationSent: 'Invitation sent',
    invitationError: 'Failed to send invitation',
    profileNotFound: 'Candidate not found',
    profilePartialOnly: 'Only contact details loaded. Full profile (skills, education, experience) will appear when the backend returns the student profile by ID.',
  },
  applications: {
    title: 'Applications',
    myApplications: 'My applications',
    status: 'Status',
    noApplications: 'No applications yet',
    vacancy: 'Vacancy',
    company: 'Company',
    recruiterId: 'Recruiter ID',
    candidateLabel: 'Candidate',
    candidateNoContact: '— open profile for contact',
    statusNew: 'New',
    statusViewed: 'Viewed',
    statusAccepted: 'Accepted',
    statusRejected: 'Rejected',
    studentProfileBtn: 'Student profile',
    acceptBtn: 'Accept',
    rejectBtn: 'Reject',
  },
  invitations: {
    title: 'Invitations',
    noInvitations: 'No invitations',
    accept: 'Accept',
    decline: 'Decline',
    statusPending: 'Sent, waiting for student response',
    statusAccepted: 'Student accepted the invitation',
    statusDeclined: 'Student declined the invitation',
    fromRecruiter: 'From recruiter',
    vacancyLabel: 'Vacancy',
  },
  profile: {
    title: 'Student profile',
    mainData: 'Main info',
    fullName: 'Full name',
    phone: 'Phone',
    about: 'About',
    education: 'Education',
    experience: 'Experience (years)',
    availability: 'Format (remote/hybrid/onsite)',
    resume: 'Resume (PDF)',
    resumeOptional: 'optional',
    uploadResume: 'Upload resume',
    replaceResume: 'Replace resume',
    download: 'View resume',
    saved: 'Profile saved',
    saveError: 'Save failed',
    requiredFullName: 'Enter full name',
    requiredPhone: 'Enter phone in format +7 XXX XXX XX XX',
    requiredAbout: 'Fill in «About me»',
    requiredSkills: 'Enter skills',
    requiredEducation: 'Enter education',
    requiredCity: 'Select city',
    requiredFormat: 'Enter work format (remote/hybrid/onsite)',
    completeLabel: 'Complete',
  },
  company: {
    title: 'Company profile',
    companyName: 'Company name',
    description: 'Description',
    saved: 'Profile saved',
  },
  recruiter: {
    myJobs: 'My jobs',
    postJob: 'Post job',
    editJob: 'Edit',
    deleteJob: 'Delete',
    candidates: 'Candidates',
    noJobs: 'No jobs yet',
    createFirst: 'Create your first vacancy',
    createJob: 'Create vacancy',
    deleteConfirm: 'Delete this vacancy?',
    jobDeleted: 'Vacancy deleted',
    newVacancy: 'New vacancy',
    editVacancy: 'Edit vacancy',
    vacancyCreated: 'Vacancy created',
    vacancyUpdated: 'Vacancy updated',
  },
  shared: {
    notFound: 'Page not found',
    notFoundDesc: 'The requested page does not exist.',
    goHome: 'Go home',
    unauthorized: 'Access denied',
  },
  footer: {
    description: 'Internship platform. Connecting students with companies.',
    vacancies: 'Vacancies',
    allVacancies: 'All vacancies',
    searchInternships: 'Search internships',
    forRecruiters: 'For recruiters',
    myVacancies: 'My jobs',
    postVacancy: 'Post vacancy',
    applications: 'Applications',
    about: 'About',
    main: 'Home',
    login: 'Sign in',
    register: 'Sign up',
    copyright: 'All rights reserved.',
    blog: 'Tips',
  },
}

const kk: TranslationDict = {
  nav: {
    vacancies: 'Бос орындар',
    recommendations: 'Ұсыныстар',
    postJob: 'Жарнама жариялау',
    cabinet: 'Кабинет',
    logout: 'Шығу',
    login: 'Кіру',
    register: 'Тіркелу',
    myVacancies: 'Менің жарнамаларым',
    applications: 'Өтінімдер',
    findCandidates: 'Кандидаттарды іздеу',
    blog: 'Кеңестер',
    careerAi: 'AI карьера',
    careerChat: 'Чат карьеры',
  },
  roles: { student: 'Студент', recruiter: 'Рекрутер', admin: 'Админ' },
  employment: { anyType: 'Кез келген түр', remote: 'Қашықтан', hybrid: 'Гибрид', onsite: 'Кеңседе' },
  common: {
    find: 'Іздеу',
    save: 'Сақтау',
    cancel: 'Болдырмау',
    loading: 'Жүктелуде...',
    networkError: 'Қызметке қосылу мүмкін болмады. Интернетті тексеріп, біраздан кейін қайталаңыз.',
    edit: 'Өңдеу',
    delete: 'Жою',
    back: 'Артқа',
    notSpecified: 'Көрсетілмеген',
    anyCity: 'Кез келген қала',
    city: 'Қала',
    noResults: 'Ештеңе табылмады',
    changeFilters: 'Сүзгілерді өзгертіңіз',
    search: 'Іздеу...',
    minExperience: 'Мин. тәжірибе (жыл)',
    noExperienceRequired: 'Тәжірибе қажет емес',
    education: 'Білім',
    skills: 'Дағдылар',
    skillsPlaceholder: 'Дағдылар (үтірмен)',
    menu: 'Мәзір',
    close: 'Жабу',
  },
  home: {
    findInternship: 'Стажировка табыңыз',
    findCandidates: 'Кандидаттарды табыңыз',
    searchPlaceholder: 'Лауазым, дағдылар немесе компания',
    searchCandidatesHint: 'Дағдылар, қала, тәжірибе және білім. Талаптарыңыз бойынша сүзгілеңіз.',
    vacancies: 'Бос орындар',
    candidates: 'Кандидаттар',
    noVacancies: 'Бос орындар табылмады',
    noCandidates: 'Кандидаттар табылмады',
    noCandidatesByCity: 'Осы қала бойынша кандидаттар табылмады.',
    noCandidatesBySkill: 'Осы дағды бойынша студенттер табылмады.',
    searchError: 'Іздеу сәтсіз. Қайта көріңіз.',
    enterCriteria: 'Критерийлерді енгізіп «Іздеу» батырмасын басыңыз.',
    recommendationsLink: 'Сізге ұсыныстар →',
    signInPrompt: 'Жеке ұсыныстар алу үшін тіркеліңіз немесе кіріңіз.',
    signInPromptSuffix: ', жеке ұсыныстар алу үшін.',
    registerLink: 'Тіркелу',
    or: ' немесе ',
    loginLink: 'кіру',
    signInToApply: 'Бос орындарға өтінім беру және ұсыныстар алу үшін кіріңіз немесе тіркеліңіз.',
    blogSectionTitle: 'Кеңестер мен мақалалар',
    blogSectionMore: 'Барлық материалдар →',
  },
  guest: {
    needAuthTitle: 'Алдымен кіріңіз немесе тіркеліңіз',
    needAuthHint:
      'Бос орындар мен компанияларды көру, өтінім беру және іздеу үшін аккаунт жасаңыз. Аккаунтыңыз бар ма? Кіріңіз.',
    openLogin: 'Кіру',
    openRegister: 'Тіркелу',
  },
  auth: {
    login: 'Кіру',
    register: 'Тіркелу',
    email: 'Email',
    password: 'Құпия сөз',
    noAccount: 'Аккаунтыңыз жоқ па?',
    registerPrompt: 'Тіркелу',
    haveAccount: 'Аккаунтыңыз бар ма?',
    loginPrompt: 'Кіру',
    enterEmail: 'Email енгізіңіз',
    invalidEmail: 'Email қате',
    enterPassword: 'Құпия сөзді енгізіңіз',
    passwordMinLength: 'Құпия сөз кем дегенде 6 таңба',
    loginError: 'Кіру сәтсіз',
    registerError: 'Тіркелу сәтсіз',
    invalidCredentials: 'Жарамсыз тіркелгі деректері',
    userAlreadyRegistered: 'Пайдаланушы ішінара тіркелген',
    emailPasswordRequired: 'Email және құпия сөз міндетті',
    invalidBody: 'Жарамсыз сұрау формасы',
    methodNotAllowed: 'Әдіс рұқсат етілмеген',
    internalError: 'Серверінің ішкі қатесі',
    failedToCreateUser: 'Пайдаланушыны құра алмады',
    invalidRole: 'Рөл студент, рекрутер немесе администратор болуы керек',
    role: 'Рөл',
    roleStudent: 'Студент',
    roleRecruiter: 'Рекрутер',
    roleAdmin: 'Администратор',
  },
  dashboard: {
    studentGreeting: 'Сәлем, ',
    studentTitle: 'Студент кабинеті',
    studentSubtitle: 'Өтінімдерді басқарыңыз, ұсыныстарды көріңіз және профильді жаңартыңыз.',
    recruiterTitle: 'Рекрутер кабинеті',
    recruiterSubtitle: 'Жарнамаларды басқарыңыз, кандидаттарды іздеңіз.',
    findInternship: 'Стажировка іздеу',
    findInternshipDesc: 'Дағдылар, қала және жұмыс түрі бойынша іздеу.',
    recommendations: 'Ұсыныстар',
    recommendationsDesc: 'Профиліңізге сәйкес жарнамалар.',
    myApplications: 'Менің өтінімдерім',
    myApplicationsDesc: 'Өтінімдердің мәртебесін қадағалаңыз.',
    invitations: 'Шақырулар',
    invitationsDesc: 'Жұмыс берушілердің шақырулары.',
    profile: 'Профиль',
    profileDesc: 'Резюме, дағдылар, білім және байланыс.',
    findCandidates: 'Кандидаттарды іздеу',
    findCandidatesDesc: 'Студенттерді дағды, қала, тәжірибе бойынша іздеу.',
    myJobs: 'Менің жарнамаларым',
    myJobsDesc: 'Жарнамаларды жасау және кандидаттарды көру.',
    companyProfile: 'Компания профилі',
    companyProfileDesc: 'Атауы, байланыс және логотип.',
    viewVacancies: 'Жарнамаларды көру',
    recommendationsBtn: 'Ұсыныстар',
    goTo: 'Өту',
    edit: 'Өңдеу',
    searchCandidates: 'Кандидаттарды іздеу',
    blogTips: 'Кеңестер және блог',
    blogTipsDesc: 'Сұхбат, резюме, стажировка туралы мақалалар — өзіңіздікіңізді жариялаңыз.',
  },
  blog: {
    title: 'Кеңестер және блог',
    subtitle: 'JumpY редакциясы мен қауымдастық: сұхбат, резюме, алғашқы стажировка. Мақала жазу SEO және кандидаттарға көмектеседі.',
    writePost: 'Кеңес жазу',
    search: 'Мақалаларды іздеу',
    searchPlaceholder: 'Тақырып, автор, кілт сөздер…',
    editorial: 'Редакция',
    readMore: 'Оқу',
    noPosts: 'Сұрау бойынша мақала жоқ.',
    loginToWrite: 'Кеңес жариялау үшін студент немесе жұмыс беруші ретінде кіріңіз:',
    notFound: 'Мақала табылмады.',
    backToList: 'Тізімге оралу',
    deleteConfirm: 'Осы мақаланы жою керек пе?',
    deleted: 'Мақала жойылды',
    deleteError: 'Жою сәтсіз',
    cannotEdit: 'Өңдеуге рұқсат жоқ',
    fillAll: 'Тақырып, қысқаша сипаттама және мәтінді толтырыңыз',
    saveError: 'Сақтау сәтсіз',
    saved: 'Өзгерістер сақталды',
    published: 'Мақала жарияланды',
    newPost: 'Жаңа мақала',
    editPost: 'Мақаланы өңдеу',
    editorHint: 'Абзацтар үшін бос жол қалдырыңыз. **Қалың** үшін жұлдызшалар.',
    fieldTitle: 'Тақырып',
    fieldExcerpt: 'Қысқаша сипаттама (тізім және SEO)',
    fieldBody: 'Мақала мәтіні',
    bodyPlaceholder: 'Оқушыларға бергіңіз келетін ойлар…',
    save: 'Сақтау',
    publish: 'Жариялау',
    coverImageLabel: 'Мақала мұқабасы',
    coverImageHint: 'Міндетті емес. JPG, PNG немесе WEBP — сурет сығылады, жүктелу жылдам болады.',
    coverImageChoose: 'Сурет таңдау',
    coverImageRemove: 'Мұқабаны алып тастау',
    coverImageTooLarge: 'Сығылғаннан кейін де файл тым үлкен. Басқа сурет таңдаңыз.',
    coverImageInvalid: 'Тек JPG, PNG және WEBP рұқсат етіледі.',
  },
  careerAi: {
    title: 'Резюме бойынша бос орындар',
    subtitle:
      'Резюмені PDF түрінде жүктеңіз немесе студент профилінен мәтінді қолданыңыз. Біз оны платформдағы ашық бос орындармен салыстырып, сәйкес келетіндерін көрсетеміз.',
    label: 'Резюмені жүктеңіз (PDF)',
    pdfHint: 'Тек PDF, ең көбі 10 МБ. Мәтінді сіздің құрылғыңызда оқимыз.',
    pdfChoose: 'PDF таңдау',
    pdfParsing: 'PDF оқылуда…',
    pdfClear: 'Тазалау',
    pdfSelected: 'Файл',
    pdfNotPdf: 'PDF форматындағы файл қажет.',
    pdfTooLarge: 'Файл 10 МБ-тан үлкен. Басқасын таңдаңыз.',
    pdfReadError: 'PDF оқылмады. Басқа файл көріңіз.',
    pdfNoText: 'Бұл файлдан мәтінді оқу қиын — басқа PDF көріңіз немесе профильді пайдаланыңыз.',
    pdfLoaded: 'PDF-тен мәтін жүктелді',
    textFromProfile: 'Профиль мәтіні қолданылуда. Ауыстыру үшін PDF жүктеңіз.',
    analyze: 'Бос орындарды табу',
    analyzing: 'Іздеу…',
    loadFromProfile: 'Профильден жүктеу',
    resultsTitle: 'Сіздің резюмеңізге сәйкес бос орындар',
    matchedKeywords: 'Мәтіндегі сәйкестіктер',
    broadMatch: 'Жалпы бағыт — резюмеде нақты дағдылар көп болса, нәтиже дәлірек болады.',
    tooShort: 'Талдау үшін мәтін аз. Мәтінді PDF жүктеңіз немесе профильден алыңыз.',
    error: 'Талдау сәтсіз. Қайта көріңіз.',
    disclaimer:
      'Нәтиже резюме мәтіні мен бос орын сипаттамаларының сәйкестігіне негізделеді. Бұл кеңес, кадрлық баға емес және жұмысқа кепілдік емес.',
    loginHint: 'Профильден мәтін алу үшін студент ретінде кіріңіз:',
    needProfile: 'Студент ретінде кіріп, профильді толтырыңыз.',
    profileEmpty: 'Профильде мәтін жоқ.',
    profileLoaded: 'Профильден жүктелді',
    sourceApi: 'Кеңейтілген таңдау (қосылғанда)',
    sourceLocal: 'Резюме мен бос орын мәтіні бойынша сәйкестік',
    score: 'Релеванттылық',
    dashboardHint: 'Резюме мәтіні бойынша бос орындарды табу.',
    noDirectionsMatch:
      'Кілт сөздер бойынша анық бағыттар табылмады. Резюмеге дағдылар мен технологияларды қосыңыз — ұсыныстар нақтырақ болады.',
    vacanciesFetchError: 'Бос орындар жүктелмеді. Интернетті тексеріп, кейінірек қайталаңыз.',
    noVacanciesInCatalog: 'Қазір платформда ашық бос орын жоқ. Кейін қайталаңыз.',
    noMatchingVacancies:
      'Бос орындар бар, бірақ резюмеңізбен әлі жақсы сәйкесетіні табылмады. Типтік талаптардағы дағдылар мен тәжірибені қосыңыз.',
    vacancyMatchHint: 'Резюме неғұрлым толық болса, соншалықты дәл болуы мүмкін.',
    browseVacancies: 'Барлық бос орындар',
    resultsFromDbOnly: 'Тізім сіздің резюме мәтіні мен бос орын сипаттамалары бойынша құралады.',
    ragButton: 'RAG: AI + вакансия индексі',
    ragAnalyzing: 'RAG…',
    ragTitle: 'Семантикалық іздеу (RAG)',
    ragNarrative: 'Қорытынды',
    ragLinks: 'Маңызды вакансиялар',
    vacancyCardsTitle: 'Резюмеге сәйкес (~38%-тан матч)',
    matchPercentLabel: 'Сәйкестік',
    score100Label: '0–100 балл (тізімдегі ең жақсыға қатысты)',
    missingSkillsLabel: 'Талаптар бойынша жетіспеушілік',
    learnNextLabel: 'Алдымен не үйрену керек',
    localMatchSectionHint:
      'Жергілікті қабат: резюме ↔ дерекқордағы бос орындар. Балл мен пробелдер «қажетті дағдылар» жолы бойынша.',
    openVacancy: 'Ашу',
    ragError: 'RAG қолжетімсіз. OPENAI кілін тексеріңіз және reindex (POST /api/admin/rag/reindex).',
    professions: {
      frontend: 'Frontend әзірлеуші',
      backend: 'Backend әзірлеуші',
      fullstack: 'Fullstack әзірлеуші',
      mobile: 'Mobile әзірлеуші (iOS / Android / кроссплатформа)',
      data: 'Деректер инженері / аналитик',
      ml: 'ML / Data Science',
      devops: 'DevOps / SRE',
      qa: 'QA / тестілеу',
      security: 'Ақпараттық қауіпсіздік',
      product: 'Product manager',
      design: 'UX/UI дизайн',
      marketing: 'Маркетинг / контент',
      ba: 'Бизнес немесе жүйелік аналитик',
      hr: 'HR / рекрутинг',
      finance: 'Қаржы / бухгалтерия',
    },
  },
  careerChat: {
    title: 'Кәсіби чат',
    subtitle:
      'Стажировка, резюме, әңгімелесу туралы сұраңыз. Жауап профильге сүйенеді.',
    placeholder: 'Мысалы: тәжірибе бөлімін қалай күшейтуге болады?',
    send: 'Жіберу',
    emptyHint: 'Хабар қалдырыңыз — көмекші рөлі мен профиль деректерін көреді.',
    vacancyContext: 'Жарнама контексті',
    vacancyActions: 'Жылдам сілтемелер',
    suitableVacancies: 'Сізге сәйкес жарналар',
    openVacancy: 'Жарнаманы ашу',
    matchScore100Label: 'Балл',
    missingSkillsLabel: 'Талаптар бойынша жетіспейді',
    learnNextLabel: 'Нені күшейту',
    disclaimer:
      'Жалпы кеңес қана. Нақты жарналар тізімі — /jobs бетінде.',
    error: 'Жауап алынбады. Серверде OPENAI_API_KEY тексеріңіз.',
  },
  jobs: {
    title: 'Бос орындар',
    vacancies: 'Бос орындар',
    jobTitle: 'Жарнама атауы',
    searchPlaceholder: 'Жарнама атауы бойынша іздеу',
    titleRequired: 'Жарнама атауын енгізіңіз',
    companyName: 'Компания',
    companyRequired: 'Компанияны көрсетіңіз',
    description: 'Сипаттама',
    descriptionRequired: 'Сипаттаманы толтырыңыз',
    requiredSkills: 'Қажетті дағдылар (үтірмен)',
    skillsRequired: 'Қажетті дағдыларды көрсетіңіз',
    locationRequired: 'Қаланы таңдаңыз',
    employmentTypeRequired: 'Жұмыс түрін таңдаңыз',
    location: 'Қала',
    employmentType: 'Жұмыс түрі',
    minExperience: 'Минималды тәжірибе (жыл)',
    noVacancies: 'Бос орындар табылмады',
    apply: 'Өтінім беру',
    applied: 'Сіз өтінім бердіңіз',
    backToVacancies: 'Жарнамаларға оралу',
    coverLetter: 'Қысқаша хат (міндетті емес)',
    coverLetterPlaceholder: 'Неге сіз сәйкес келетініңізді жазыңыз...',
    applicationSent: 'Өтінім жіберілді',
    applicationError: 'Жіберу сәтсіз',
    applyGuestTitle: 'Өтінім беру үшін кіру қажет',
    applyGuestBody:
      'Өтінім жіберу, жұмыс берушіге профиліңізді көрсету және статусты бақылау үшін студент ретінде кіріңіз немесе тіркеліңіз. Бос орынды барлығы көре алады.',
    applyLoginCta: 'Кіру',
    applyRegisterCta: 'Студент ретінде тіркелу',
    experienceFrom: 'Тәжірибе',
    internshipReviewsTitle: 'Стажировка туралы пікірлер',
    internshipReviewsSubtitle: 'Осы бос орын бойынша стажировка өткендердің әсерлері.',
    internshipReviewsEmpty: 'Әзірге пікір жоқ — бірінші сіз болыңыз.',
    internshipReviewFormTitle: 'Әсермен бөлісу',
    internshipReviewPlaceholder:
      'Іріктеу қалай өтті, команда, болашақ стажёрларға кеңес…',
    internshipReviewSubmit: 'Пікір жариялау',
    internshipReviewThanks: 'Рахмет! Пікір сақталды.',
    internshipReviewTooShort: 'Кем дегенде 10 таңба.',
    internshipReviewError: 'Пікірді сақтау сәтсіз',
    internshipReviewLogin: 'Пікір қалдыру үшін кіріңіз:',
    internshipReviewNotVerified:
      'Сіз пікір қалдыра алмайсыз, себебі осы компанияда стажировка өткен жоқсыз.',
    internshipReviewVerifiedHint:
      'Тек осы бос орынның компаниясында стажировкасын аяқтаған студенттер пікір жариялай алады.',
    internshipReviewStudentOnly: 'Стажировка туралы пікірлерді тек студенттер қалдыра алады.',
    internshipReviewsLoadError: 'Пікірлер жүктелмеді. Бетті жаңартып көріңіз.',
  },
  candidates: {
    title: 'Жарнама бойынша кандидаттар',
    forVacancy: 'жарнама бойынша',
    noCandidates: 'Кандидаттар табылмады',
    changeRequirements: 'Жарнама талаптарын өзгертіп көріңіз',
    city: 'Қала',
    experience: 'Тәжірибе',
    years: 'жыл',
    profileTitle: 'Кандидат профилі',
    invitationSent: 'Шақыру жіберілді',
    invitationError: 'Шақыру жіберу сәтсіз',
    profileNotFound: 'Кандидат табылмады',
    profilePartialOnly: 'Тек байланыс деректері жүктелді. Толық профиль (дағдылар, білім, тәжірибе) бэкенд студент профилін ID бойынша бергенде көрінеді.',
  },
  applications: {
    title: 'Өтінімдер',
    myApplications: 'Менің өтінімдерім',
    status: 'Мәртебе',
    noApplications: 'Әзірге өтінімдер жоқ',
    vacancy: 'Жарнама',
    company: 'Компания',
    recruiterId: 'Рекрутер ID',
    candidateLabel: 'Кандидат',
    candidateNoContact: '— байланыс үшін профильді ашыңыз',
    statusNew: 'Жаңа',
    statusViewed: 'Қаралды',
    statusAccepted: 'Қабылданды',
    statusRejected: 'Қабылданбады',
    studentProfileBtn: 'Студент профилі',
    acceptBtn: 'Қабылдау',
    rejectBtn: 'Қабылдамау',
  },
  invitations: {
    title: 'Шақырулар',
    noInvitations: 'Шақырулар жоқ',
    accept: 'Қабылдау',
    decline: 'Бас тарту',
    statusPending: 'Жіберілді, студенттің жауабын күтілуде',
    statusAccepted: 'Студент шақыруды қабылдады',
    statusDeclined: 'Студент шақырудан бас тартты',
    fromRecruiter: 'Рекрутерден',
    vacancyLabel: 'Жарнама',
  },
  profile: {
    title: 'Студент профилі',
    mainData: 'Негізгі деректер',
    fullName: 'Аты-жөні',
    phone: 'Телефон',
    about: 'Өзім туралы',
    education: 'Білім',
    experience: 'Тәжірибе (жыл)',
    availability: 'Формат (remote/hybrid/onsite)',
    resume: 'Резюме (PDF)',
    resumeOptional: 'міндетті емес',
    uploadResume: 'Резюмені жүктеу',
    replaceResume: 'Резюмені ауыстыру',
    download: 'Резюмені қарау',
    saved: 'Профиль сақталды',
    saveError: 'Сақтау сәтсіз',
    requiredFullName: 'Аты-жөнін көрсетіңіз',
    requiredPhone: 'Телефонды +7 XXX XXX XX XX форматында енгізіңіз',
    requiredAbout: '«Өзім туралы» толтырыңыз',
    requiredSkills: 'Дағдыларды көрсетіңіз',
    requiredEducation: 'Білімін көрсетіңіз',
    requiredCity: 'Қаланы таңдаңыз',
    requiredFormat: 'Жұмыс форматын көрсетіңіз (remote/hybrid/onsite)',
    completeLabel: 'Толтырылды',
  },
  company: {
    title: 'Компания профилі',
    companyName: 'Компания атауы',
    description: 'Сипаттама',
    saved: 'Профиль сақталды',
  },
  recruiter: {
    myJobs: 'Менің жарнамаларым',
    postJob: 'Жарнама жариялау',
    editJob: 'Өңдеу',
    deleteJob: 'Жою',
    candidates: 'Кандидаттар',
    noJobs: 'Әзірге жарнамалар жоқ',
    createFirst: 'Алғашқы жарнаманы жасаңыз',
    createJob: 'Жарнама жариялау',
    deleteConfirm: 'Жарнаманы жойыңыз ба?',
    jobDeleted: 'Жарнама жойылды',
    newVacancy: 'Жаңа жарнама',
    editVacancy: 'Жарнаманы өңдеу',
    vacancyCreated: 'Жарнама жасалды',
    vacancyUpdated: 'Жарнама жаңартылды',
  },
  shared: {
    notFound: 'Бет табылмады',
    notFoundDesc: 'Сұралған бет жоқ.',
    goHome: 'Басты бетке',
    unauthorized: 'Қол жетімсіз',
  },
  footer: {
    description: 'Стажировка платформасы. Студенттер мен компанияларды байланыстырамыз.',
    vacancies: 'Бос орындар',
    allVacancies: 'Барлық жарнамалар',
    searchInternships: 'Стажировка іздеу',
    forRecruiters: 'Рекрутерлер үшін',
    myVacancies: 'Менің жарнамаларым',
    postVacancy: 'Жарнама жариялау',
    applications: 'Өтінімдер',
    about: 'Платформа туралы',
    main: 'Басты бет',
    login: 'Кіру',
    register: 'Тіркелу',
    copyright: 'Барлық құқықтар қорғалған.',
    blog: 'Кеңестер',
  },
}

const messages: Record<Locale, TranslationDict> = { ru, en, kk }

function getByPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce((acc: unknown, part) => (acc as Record<string, unknown>)?.[part], obj)
}

export function getTranslation(locale: Locale, key: string): string {
  const dict = messages[locale] as Record<string, unknown>
  const value = getByPath(dict, key)
  return typeof value === 'string' ? value : key
}
