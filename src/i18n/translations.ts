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
    freelance: string
    hackathons: string
  }
  freelance: {
    title: string
    noTasks: string
    apply: string
    escrow: string
    defaultProposal: string
    proposalSent: string
    postTask: string
    create: string
    budget: string
    category: string
    created: string
    myTasks: string
    complete: string
    browse: string
    noMyTasks: string
    disputeReason: string
    disputeOpened: string
    openDispute: string
    proposals: string
    proposalsHint: string
    completed: string
  }
  hackathons: {
    title: string
    noEvents: string
    register: string
    registered: string
    create: string
    theme: string
    prizePool: string
    published: string
    myEvents: string
    participants: string
    all: string
    my: string
    format: string
    formatTeam: string
    formatSolo: string
    rules: string
    regOpens: string
    regDeadline: string
    starts: string
    ends: string
    resultsAt: string
    teamMin: string
    maxReg: string
    regMode: string
    regAuto: string
    regManual: string
    prizeType: string
    prizeCash: string
    prizeNonMonetary: string
    prizeNone: string
    taskReveal: string
    taskAtStart: string
    taskInDesc: string
    taskBody: string
    blindJudging: string
    publish: string
    jury: string
    juryName: string
    juryTitle: string
    timeline: string
    submissions: string
    results: string
    pending: string
    submittedForModeration: string
    visibleAfterModeration: string
    statusDraft: string
    statusPendingReview: string
    statusRegistrationOpen: string
    statusRejected: string
  }
  banners: {
    promotionTitle: string
    promotionSubtitle: string
    createCampaign: string
    placementsMap: string
    priceWeek: string
    priceMonth: string
    slotFree: string
    slotBusy: string
    applySlot: string
    historyTitle: string
    historyEmpty: string
    impressions: string
    clicks: string
    viewCampaign: string
    placement: string
    uploadImage: string
    linkUrl: string
    startsAt: string
    endsAt: string
    total: string
    rulesTitle: string
    payAndSubmit: string
    submitted: string
    fillAll: string
    uploadError: string
    requiredSize: string
    campaignStatus: string
    period: string
    rejectReason: string
    extendTitle: string
    extend: string
    extendCreated: string
    adminTitle: string
    adminSubtitle: string
    adminCreate: string
    adminCreateHint: string
    adminCreated: string
    livePreview: string
    uploadDragHint: string
    rejectModalTitle: string
    imageRequirementsTitle: string
    imageFormatsHint: string
    imageToleranceHint: string
    imageSizeInvalid: string
    publishPlatform: string
    queueEmpty: string
    status: {
      draft: string
      pending_payment: string
      pending_review: string
      active: string
      completed: string
      rejected: string
      cancelled: string
    }
    tab: {
      map: string
      queue: string
      create: string
      pricing: string
    }
  }
  portfolio: {
    title: string
    internships: string
    freelance: string
    achievements: string
    empty: string
    none: string
    place: string
  }
  roles: {
    student: string
    recruiter: string
    moderator: string
    admin: string
  }
  employment: {
    anyType: string
    remote: string
    hybrid: string
    onsite: string
    fullTime: string
    partTime: string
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
    popupBlocked: string
    filters: string
    reset: string
    apply: string
    loadMore: string
    next: string
    all: string
  }
  search: {
    title: string
    placeholder: string
  }
  onboarding: {
    continue: string
    done: string
    resumeUploaded: string
    step1: string
    step2: string
    step3: string
    step4: string
    step5: string
    photoHint: string
    finish: string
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
    heroEyebrow: string
    heroDiscover: string
    heroSponsored: string
    blogSectionTitle: string
    blogSectionMore: string
    statVacancies: string
    statFreelance: string
    statHackathons: string
    howItWorks: string
    howStudent1: string
    howStudent2: string
    howStudent3: string
    howStudent4: string
    howRecruiter1: string
    howRecruiter2: string
    howRecruiter3: string
    howRecruiter4: string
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
    forgotPassword: string
    resetPassword: string
    forgotHint: string
    forgotSubmit: string
    forgotSent: string
    resetSubmit: string
    resetSuccess: string
    resetInvalidToken: string
    newPassword: string
    confirmPassword: string
    passwordMismatch: string
    forgotLink: string
    backToLogin: string
    setup2FA: string
    setup2FAHint: string
    verify2FA: string
    totpCode: string
    totpSecret: string
    generateSecret: string
    openAuthenticator: string
    enterTotp: string
    twoFactorEnabled: string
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
    goodMorning: string
    goodAfternoon: string
    goodEvening: string
    profileComplete: string
    profileProgress: string
    improveProfile: string
    activity: string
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
    applyStudentOnly: string
    applyWrongRoleHint: string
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
    skills: string
    found: string
    classicPages: string
    infiniteScroll: string
    tabDescription: string
    tabCompany: string
    similar: string
    companyInfoPlaceholder: string
    favorite: string
    unfavorite: string
    applyModalTitle: string
    generateCoverLetter: string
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
    invitationAlready: string
    profileNotFound: string
    profilePartialOnly: string
    studentProfileBtn: string
    vacancyMatchSubtitle: string
    matchLabel: string
    foundPrefix: string
    skillsMore: string
    backToJobs: string
    backToList: string
    sendInvitation: string
    profileDetails: string
    skillsHint: string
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
    allStatuses: string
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
    github: string
    linkedin: string
    telegram: string
    visibilityTitle: string
    visibility: {
      skills: string
      education: string
      experience: string
      portfolio: string
      hackathons: string
      reviews: string
    }
    visibilityOption: {
      public: string
      private: string
      recruiters_only: string
    }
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
    vacancyPublished: string
    companyNameRequired: string
    draftSaved: string
    draftHint: string
    pendingReviewHint: string
    submitForReview: string
    myJobsHint: string
    statusDraft: string
    statusPendingReview: string
    statusActive: string
    statusRejected: string
    statusNeedsRevision: string
    statusArchived: string
    hiring: string
    tasks: string
    events: string
  }
  billing: {
    title: string
    subtitle: string
    currentPlan: string
    vacancyUsage: string
    expires: string
    demoNote: string
    freePrice: string
    perMonth: string
    perWeek: string
    subscribeDemo: string
    alreadyPro: string
    subscribed: string
    promotionTitle: string
    promotionDesc: string
    goToJobs: string
    viewAnalytics: string
    hotBadge: string
    standardBadge: string
    promoteDemo: string
    featuredActive: string
    promoted: string
    proRequired: string
    limitReached: string
    upgradeCta: string
    planBannerFree: string
    planBannerPro: string
    managePlan: string
    analyticsTitle: string
    analyticsLocked: string
    statVacancies: string
    statInvitations: string
    statApplications: string
    invitationsSummary: string
    publicationsUsage: string
    currentPlanActive: string
    subscriptionRequired: string
    verificationRequired: string
    planLimitReached: string
    tabCurrent: string
    tabHistory: string
    tabPaymentMethods: string
    tabCompare: string
    historyEmpty: string
    demoCard: string
    addCard: string
    checkoutTitle: string
    checkoutDemo: string
    cardNumber: string
    checkoutPay: string
    testModeBanner: string
    confirmTitle: string
    confirmSubtitle: string
    confirmPeriod: string
    confirmProceed: string
    payTitle: string
    payMethodKaspi: string
    payMethodCard: string
    payMethodStripe: string
    payMethodKaspiHint: string
    payProcessing: string
    payDeclined: string
    testCardHint: string
    successTitle: string
    successSubtitle: string
    successGoDashboard: string
    successGoBilling: string
    subscribeButton: string
    subscriptionStatusActive: string
    subscriptionStatusExpiring: string
    subscriptionStatusExpired: string
    txDate: string
    txPlan: string
    txAmount: string
    txMethod: string
    txStatus: string
    txStatusCompleted: string
    txStatusPending: string
    txStatusFailed: string
    downloadReceipt: string
    paymentMethodsHint: string
    planNames: {
      free: string
      starter: string
      business: string
      corporate: string
      pro: string
    }
    planDescriptions: {
      free: string
      starter: string
      business: string
      corporate: string
      pro: string
    }
    feature: {
      post_one_vacancy: string
      view_applications: string
      unlimited_vacancies: string
      student_search: string
      invitations: string
      matching: string
      analytics: string
      publication_quota: string
      full_analytics: string
      unlimited_invitations: string
      '3_standard_posts': string
      basic_search: string
      email_notifications: string
      advanced_search: string
      '50_invitations': string
      unlimited_posts: string
      dedicated_manager: string
    }
  }
  sidebar: {
    dashboard: string
    wallet: string
    aiAssistant: string
    messages: string
    applications: string
    invitations: string
    profile: string
    notifications: string
    myFreelance: string
    billing: string
    promotion: string
    companyProfile: string
    moderationQueue: string
    disputes: string
    complaints: string
    verifications: string
    staffTasks: string
    settings: string
    users: string
    finances: string
    audit: string
    search: string
  }
  wallet: {
    title: string
    balance: string
    withdraw: string
    amount: string
    cardLast4: string
    minWithdraw: string
    submitWithdraw: string
    transactions: string
    noTransactions: string
    withdrawSubmitted: string
  }
  ai: {
    title: string
    subtitle: string
    tabChat: string
    tabCover: string
    tabResume: string
    tabInterview: string
    context: string
    message: string
    vacancy: string
    company: string
    generate: string
    result: string
    disabled: string
    profileCompletion: string
    missing: string
  }
  messages: {
    title: string
    noConversations: string
    conversation: string
    placeholder: string
    send: string
    selectConversation: string
  }
  notifications: {
    title: string
    empty: string
    settings: string
    markRead: string
    saved: string
    settingsTitle: string
    channels: string
    type: string
    inApp: string
    email: string
    push: string
    settingsSubtitle: string
    pushHint: string
    pushEnable: string
    pushEnabled: string
    pushDenied: string
    pushUnsupported: string
    backToList: string
    types: {
      application_status: string
      new_message: string
      vacancy_approved: string
      vacancy_rejected: string
      withdrawal_pending: string
      freelance_update: string
    }
  }
  moderator: {
    title: string
    pendingVacancies: string
    pendingHackathons: string
    reviewQueue: string
    vacancyQueue: string
    hackathonQueue: string
    queueEmpty: string
    approve: string
    reject: string
    revision: string
    comment: string
    reviewed: string
    disputesTitle: string
    disputesHint: string
    resolveDispute: string
    disputeId: string
    resolution: string
    favorStudent: string
    submitResolution: string
    disputeResolved: string
    pendingFreelance: string
    openComplaints: string
    freelanceQueue: string
    complaintsTitle: string
    noComplaints: string
    complaintUpheld: string
    complaintDismiss: string
    complaintEscalate: string
    verificationsTitle: string
    escalateToAdmin: string
    disputeEscalated: string
    escalateDefault: string
    noDisputes: string
  }
  admin: {
    title: string
    activeStudents: string
    activeRecruiters: string
    activeVacancies: string
    activeFreelance: string
    monthlyRevenue: string
    usersTitle: string
    searchUsers: string
    userUpdated: string
    blocked: string
    block: string
    unblock: string
    financesTitle: string
    financesSubtitle: string
    escrowHeld: string
    pendingWithdrawals: string
    noWithdrawals: string
    approve: string
    reject: string
    withdrawalProcessed: string
    tabPayments: string
    tabWithdrawals: string
    filterPending: string
    filterAll: string
    transactionsTitle: string
    transactionsEmpty: string
    revenueBreakdown: string
    revenuePublications: string
    revenueSubscriptions: string
    revenueFreelance: string
    revenueHackathons: string
    statMonthlyRevenue: string
    statPendingWithdrawals: string
    statPendingPayments: string
    statCompletedMonth: string
    colDate: string
    colRecruiter: string
    colPurpose: string
    colStatus: string
    colAmount: string
    colMethod: string
    purposeSubscription: string
    purposeOther: string
    withdrawalStatusPending: string
    withdrawalStatusCompleted: string
    withdrawalStatusRejected: string
    auditTitle: string
    auditEmpty: string
    loadMore: string
    tariffsTitle: string
    tariffsHint: string
    verificationsTitle: string
    verificationReviewed: string
    noVerifications: string
    recruiterId: string
    revenueChart: string
    settingsTitle: string
    settingsPlatform: string
    settingsName: string
    settingsEmail: string
    settingsCommission: string
    settingsAutoPublish: string
    settingsSaved: string
    staffTasksTitle: string
    staffTasksHint: string
    noStaffTasks: string
    taskResolution: string
    taskResolved: string
    resolveTask: string
    resetPassword: string
    grantSubscription: string
  }
  wizard: {
    postJob: string
    step1: string
    step2: string
    step3: string
    step4: string
    step5: string
    next: string
    publish: string
    aiImprove: string
    tierHint: string
    pendingReviewNote: string
    pendingReview: string
  }
  recommendations: {
    title: string
    subtitle: string
    noRecommendations: string
    noRecommendationsDesc: string
  }
  reviews: {
    title: string
    subtitle: string
    empty: string
    browseJobs: string
  }
  pagination: {
    prev: string
    next: string
    page: string
  }
  hackathonWorkspace: {
    title: string
    subtitle: string
    status: string
    artifactKey: string
    submit: string
    submitted: string
  }
  hackathonTeam: {
    title: string
    name: string
    create: string
    created: string
    inviteCode: string
  }
  hackathonJudging: {
    title: string
    leaderboard: string
    noResults: string
    internship: string
    publish: string
    published: string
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
    freelance: 'Фриланс',
    hackathons: 'Хакатоны',
  },
  freelance: {
    title: 'Фриланс-задачи',
    noTasks: 'Нет открытых задач',
    apply: 'Откликнуться',
    escrow: 'Эскроу (демо)',
    defaultProposal: 'Готов выполнить задачу',
    proposalSent: 'Отклик отправлен',
    postTask: 'Создать задачу',
    create: 'Создать задачу',
    budget: 'Бюджет (₸)',
    category: 'Категория',
    created: 'Задача создана',
    myTasks: 'Мои фриланс-задачи',
    complete: 'Завершить и выплатить',
    browse: 'Каталог задач',
    noMyTasks: 'У вас пока нет активных задач',
    disputeReason: 'Опишите причину спора',
    disputeOpened: 'Спор открыт',
    openDispute: 'Открыть спор',
    proposals: 'Отклики',
    proposalsHint: 'Просмотр и принятие откликов — в разделе управления задачей.',
    completed: 'Задача завершена',
  },
  hackathons: {
    title: 'Хакатоны',
    noEvents: 'Нет опубликованных хакатонов',
    register: 'Участвовать',
    registered: 'Вы зарегистрированы',
    create: 'Создать хакатон',
    theme: 'Тема',
    prizePool: 'Призовой фонд (₸)',
    published: 'Хакатон опубликован',
    myEvents: 'Мои хакатоны',
    participants: 'участников',
    all: 'Все хакатоны',
    my: 'Мои участия',
    format: 'Формат',
    formatTeam: 'Командный',
    formatSolo: 'Индивидуальный',
    rules: 'Правила участия',
    regOpens: 'Открытие регистрации',
    regDeadline: 'Дедлайн регистрации',
    starts: 'Старт хакатона',
    ends: 'Дедлайн сдачи',
    resultsAt: 'Объявление результатов',
    teamMin: 'Мин. размер команды',
    maxReg: 'Макс. участников',
    regMode: 'Режим регистрации',
    regAuto: 'Автоматически',
    regManual: 'С подтверждением',
    prizeType: 'Тип приза',
    prizeCash: 'Денежный',
    prizeNonMonetary: 'Нематериальный',
    prizeNone: 'Без призов',
    taskReveal: 'Публикация задания',
    taskAtStart: 'В момент старта',
    taskInDesc: 'В описании',
    taskBody: 'Текст задания',
    blindJudging: 'Слепая оценка',
    publish: 'Опубликовать',
    jury: 'Жюри',
    juryName: 'Имя',
    juryTitle: 'Должность',
    timeline: 'Таймлайн',
    submissions: 'Сдано работ',
    results: 'Результаты',
    pending: 'На рассмотрении',
    submittedForModeration: 'Хакатон отправлен на модерацию. После одобления он появится в каталоге.',
    visibleAfterModeration: 'Ожидает одобрения модератором — пока не виден студентам в /hackathons.',
    statusDraft: 'Черновик',
    statusPendingReview: 'На модерации',
    statusRegistrationOpen: 'Регистрация открыта',
    statusRejected: 'Отклонён',
  },
  banners: {
    promotionTitle: 'Продвижение',
    promotionSubtitle: 'Разместите баннер на видных местах платформы',
    createCampaign: 'Создать кампанию',
    placementsMap: 'Карта рекламных мест',
    priceWeek: 'Неделя',
    priceMonth: 'Месяц',
    slotFree: 'Свободно',
    slotBusy: 'Занято',
    applySlot: 'Подать заявку',
    historyTitle: 'История размещений',
    historyEmpty: 'Нет кампаний',
    impressions: 'Показы',
    clicks: 'Клики',
    viewCampaign: 'Подробнее',
    placement: 'Место',
    uploadImage: 'Изображение баннера',
    linkUrl: 'Ссылка',
    startsAt: 'Начало показа',
    endsAt: 'Конец показа',
    total: 'Итого',
    rulesTitle: 'Правила размещения',
    payAndSubmit: 'Оплатить и отправить на модерацию',
    submitted: 'Заявка отправлена на проверку',
    fillAll: 'Заполните все поля',
    uploadError: 'Ошибка загрузки изображения',
    requiredSize: 'Требуемый размер',
    campaignStatus: 'Статус кампании',
    period: 'Период',
    rejectReason: 'Причина отклонения',
    extendTitle: 'Продлить размещение',
    extend: 'Продлить',
    extendCreated: 'Создана заявка на продление',
    adminTitle: 'Управление баннерами',
    adminSubtitle: 'Слоты, модерация заявок компаний и размещение баннеров платформы',
    adminCreate: 'Баннер платформы',
    adminCreateHint: 'Размещение без оплаты — баннер сразу попадёт в очередь публикации после сохранения',
    adminCreated: 'Баннер создан',
    livePreview: 'Предпросмотр',
    uploadDragHint: 'Перетащите PNG, JPG или WEBP сюда или нажмите для выбора',
    rejectModalTitle: 'Причина отклонения',
    imageRequirementsTitle: 'Требования к изображению',
    imageFormatsHint: 'Форматы: PNG, JPG, JPEG, WEBP. Максимальный размер файла — 10 МБ.',
    imageToleranceHint:
      'Подойдёт точный размер (±5%) или изображение с тем же соотношением сторон при разрешении не ниже рекомендуемого — в т.ч. высокое (например 9465×1171 JPEG для слота 728×90).',
    imageSizeInvalid: 'Размер {{actual}} не подходит. Допустимо: {{expected}}',
    publishPlatform: 'Опубликовать',
    queueEmpty: 'Нет заявок на проверке',
    status: {
      draft: 'Черновик',
      pending_payment: 'Ожидает оплаты',
      pending_review: 'На модерации',
      active: 'Активен',
      completed: 'Завершён',
      rejected: 'Отклонён',
      cancelled: 'Отменён',
    },
    tab: { map: 'Карта слотов', queue: 'Очередь', create: 'Создать', pricing: 'Цены' },
  },
  portfolio: {
    title: 'Портфолио',
    internships: 'Стажировки',
    freelance: 'Фриланс',
    achievements: 'Достижения',
    empty: 'Пока нет записей в портфолио на платформе',
    none: 'Нет записей',
    place: 'место',
  },
  roles: { student: 'Студент', recruiter: 'Работодатель', moderator: 'Модератор', admin: 'Администратор' },
  employment: {
    anyType: 'Любой формат',
    remote: 'Удалённая работа',
    hybrid: 'Гибридный формат',
    onsite: 'В офисе',
    fullTime: 'Полная занятость',
    partTime: 'Частичная занятость',
  },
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
    popupBlocked: 'Браузер заблокировал новое окно. Разрешите всплывающие окна для этого сайта.',
    filters: 'Фильтры',
    reset: 'Сбросить',
    apply: 'Применить',
    loadMore: 'Загрузить ещё',
    next: 'Далее',
    all: 'Все',
  },
  search: {
    title: 'Поиск',
    placeholder: 'Глобальный поиск',
  },
  onboarding: {
    continue: 'Продолжить онбординг',
    done: 'Профиль обновлён',
    resumeUploaded: 'Резюме загружено',
    step1: 'Специальность',
    step2: 'Навыки',
    step3: 'Фото профиля',
    step4: 'Резюме (необязательно)',
    step5: 'Что вас интересует?',
    photoHint: 'Загрузите в разделе профиля позже',
    finish: 'Завершить',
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
    heroEyebrow: 'Steppy Marketplace',
    heroDiscover: 'Смотреть вакансии',
    heroSponsored: 'Подробнее',
    blogSectionTitle: 'Советы и статьи',
    blogSectionMore: 'Все материалы →',
    statVacancies: 'Вакансий в каталоге',
    statFreelance: 'Фриланс-задач',
    statHackathons: 'Хакатонов',
    howItWorks: 'Как это работает',
    howStudent1: 'Создайте профиль и загрузите резюме',
    howStudent2: 'Ищите стажировки, фриланс и хакатоны',
    howStudent3: 'Откликайтесь и общайтесь с работодателями',
    howStudent4: 'Получайте выплаты на кошелёк Steppy',
    howRecruiter1: 'Зарегистрируйте компанию и выберите тариф',
    howRecruiter2: 'Опубликуйте вакансию (модерация 24 ч)',
    howRecruiter3: 'Ищите кандидатов и приглашайте студентов',
    howRecruiter4: 'Управляйте фрилансом, хакатонами и аналитикой',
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
    invalidRole: 'Роль должна быть student или recruiter',
    role: 'Кто вы?',
    roleStudent: 'Студент',
    roleRecruiter: 'Работодатель',
    roleAdmin: 'Администратор',
    forgotPassword: 'Восстановление пароля',
    resetPassword: 'Новый пароль',
    forgotHint: 'Введите email — мы отправим ссылку для сброса пароля.',
    forgotSubmit: 'Отправить ссылку',
    forgotSent: 'Если аккаунт существует, письмо отправлено.',
    resetSubmit: 'Сохранить пароль',
    resetSuccess: 'Пароль обновлён. Войдите с новым паролем.',
    resetInvalidToken: 'Недействительная или просроченная ссылка.',
    newPassword: 'Новый пароль',
    confirmPassword: 'Подтвердите пароль',
    passwordMismatch: 'Пароли не совпадают',
    forgotLink: 'Забыли пароль?',
    backToLogin: 'Вернуться ко входу',
    setup2FA: 'Двухфакторная аутентификация',
    setup2FAHint: 'Отсканируйте секрет в приложении-аутентификаторе и введите код.',
    verify2FA: 'Подтвердить',
    totpCode: 'Код из приложения',
    totpSecret: 'Секретный ключ',
    generateSecret: 'Сгенерировать ключ',
    openAuthenticator: 'Открыть в приложении',
    enterTotp: 'Введите код двухфакторной аутентификации',
    twoFactorEnabled: '2FA включена',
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
    goodMorning: 'Доброе утро',
    goodAfternoon: 'Добрый день',
    goodEvening: 'Добрый вечер',
    profileComplete: 'Профиль полностью заполнен',
    profileProgress: 'Профиль заполнен на',
    improveProfile: 'Улучшить',
    activity: 'Лента активности',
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
    applyStudentOnly: 'Откликаться могут только студенты. Войдите под аккаунтом студента.',
    applyWrongRoleHint: 'Вы вошли как работодатель или администратор. Для отклика нужен аккаунт студента.',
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
    skills: 'Навыки',
    found: 'Найдено',
    classicPages: 'Показывать страницами',
    infiniteScroll: 'Бесконечная прокрутка',
    tabDescription: 'Описание',
    tabCompany: 'О компании',
    similar: 'Похожие',
    companyInfoPlaceholder: 'Подробная информация о компании скоро появится здесь.',
    favorite: 'В избранное',
    unfavorite: 'Убрать из избранного',
    applyModalTitle: 'Отклик на вакансию',
    generateCoverLetter: 'Сгенерировать с AI',
  },
  candidates: {
    title: 'Подбор кандидатов',
    noCandidates: 'Студенты не найдены',
    changeRequirements: 'Попробуйте изменить критерии вакансии или расширить требования',
    city: 'Город',
    experience: 'Опыт',
    years: 'лет',
    forVacancy: 'на эту вакансию',
    profileTitle: 'Профиль студента',
    invitationSent: 'Приглашение отправлено',
    invitationError: 'Не удалось отправить приглашение',
    invitationAlready: 'Приглашение уже отправлено',
    profileNotFound: 'Студент не найден',
    profilePartialOnly: 'Загружены только контакты. Полный профиль появится после верификации.',
    studentProfileBtn: 'Открыть профиль',
    vacancyMatchSubtitle: 'Кандидаты ранжированы по совпадению с требованиями вакансии',
    matchLabel: 'совпадение',
    foundPrefix: 'Найдено:',
    skillsMore: '+{n}',
    backToJobs: 'К вакансиям',
    backToList: 'К списку кандидатов',
    sendInvitation: 'Отправить приглашение',
    profileDetails: 'О кандидате',
    skillsHint: 'Технологии и инструменты из профиля студента',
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
    allStatuses: 'Все статусы',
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
    github: 'GitHub',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
    visibilityTitle: 'Видимость разделов профиля',
    visibility: {
      skills: 'Навыки',
      education: 'Образование',
      experience: 'Опыт',
      portfolio: 'Портфолио',
      hackathons: 'Хакатоны',
      reviews: 'Отзывы',
    },
    visibilityOption: {
      public: 'Публично',
      private: 'Только я',
      recruiters_only: 'Только работодатели',
    },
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
    vacancyPublished: 'Вакансия опубликована и видна в каталоге',
    companyNameRequired: 'Укажите название компании (шаг 1)',
    draftSaved: 'Черновик сохранён. Нажмите «Отправить на модерацию» в списке вакансий.',
    draftHint: 'Черновик — отправьте на модерацию, чтобы вакансия появилась в каталоге.',
    pendingReviewHint: 'На модерации — после одобрения появится в каталоге для студентов.',
    submitForReview: 'Отправить на модерацию',
    myJobsHint: 'Все ваши вакансии, включая черновики и ожидающие проверки.',
    statusDraft: 'Черновик',
    statusPendingReview: 'На модерации',
    statusActive: 'Активна',
    statusRejected: 'Отклонена',
    statusNeedsRevision: 'Доработка',
    statusArchived: 'В архиве',
    hiring: 'Найм',
    tasks: 'Задачи',
    events: 'Мероприятия',
  },
  billing: {
    title: 'Тарифы для компаний',
    subtitle: 'Starter, Business и Corporate — публикации, поиск и аналитика для найма студентов.',
    currentPlan: 'Текущий тариф',
    vacancyUsage: 'Вакансий: {count} из {max}',
    expires: 'Действует до',
    demoNote: 'Тестовый режим: оплата симулируется, подписка активируется после подтверждения.',
    historyEmpty: 'История платежей пуста.',
    freePrice: 'Бесплатно',
    perMonth: 'мес',
    perWeek: '7 дней',
    subscribeDemo: 'Подключить (демо)',
    alreadyPro: 'Pro уже активен',
    subscribed: 'Тариф активирован',
    promotionTitle: 'Продвижение вакансии',
    promotionDesc: 'Вакансия поднимается в топ каталога и получает бейдж «Горячая» на 7 дней.',
    goToJobs: 'К моим вакансиям',
    viewAnalytics: 'Открыть аналитику',
    hotBadge: 'Горячая',
    standardBadge: 'Стандарт',
    promoteDemo: 'Продвинуть (демо)',
    featuredActive: 'Продвижение активно',
    promoted: 'Вакансия продвинута',
    proRequired: 'Эта функция доступна в платном тарифе.',
    limitReached: 'На бесплатном тарифе доступна только одна вакансия.',
    upgradeCta: 'Выбрать тариф',
    planBannerFree: 'Вы на тарифе Free. Подключите тариф для поиска студентов.',
    planBannerPro: 'У вас активен платный тариф.',
    managePlan: 'Управление тарифом',
    analyticsTitle: 'Аналитика найма',
    analyticsLocked: 'Аналитика доступна в Business и выше.',
    statVacancies: 'Вакансии',
    statInvitations: 'Приглашения',
    statApplications: 'Отклики по статусам',
    invitationsSummary: 'Отправлено: {sent}, принято: {accepted}',
    publicationsUsage: 'Публикаций: {used} из {quota}',
    currentPlanActive: 'Текущий тариф',
    subscriptionRequired: 'Доступно в тарифе Business и выше',
    verificationRequired:
      'Для Standard и Premium нужна верификация компании. Загрузите документы в профиле и дождитесь одобрения администратором.',
    planLimitReached: 'Достигнут лимит бесплатных вакансий. Выберите Basic с активным слотом или оформите подписку.',
    tabCurrent: 'Текущий тариф',
    tabHistory: 'История платежей',
    tabPaymentMethods: 'Способы оплаты',
    tabCompare: 'Сравнение тарифов',
    demoCard: 'демо-карта',
    addCard: 'Добавить карту',
    checkoutTitle: 'Оплата тарифа',
    checkoutDemo: 'Демо-режим: деньги не списываются, тариф активируется сразу.',
    cardNumber: 'Номер карты',
    checkoutPay: 'Оплатить',
    testModeBanner: 'Тестовый режим оплаты — реальные деньги не списываются.',
    confirmTitle: 'Подтверждение подписки',
    confirmSubtitle: 'Проверьте тариф и сумму перед оплатой.',
    confirmPeriod: 'Срок действия: 30 дней с момента оплаты.',
    confirmProceed: 'Перейти к оплате',
    payTitle: 'Оплата',
    payMethodKaspi: 'Kaspi Pay',
    payMethodCard: 'Банковская карта',
    payMethodStripe: 'Stripe (тест)',
    payMethodKaspiHint: 'Отсканируйте QR в приложении Kaspi (демо).',
    payProcessing: 'Обработка платежа…',
    payDeclined: 'Платёж отклонён. Попробуйте другую карту.',
    testCardHint: '4242… — успех; 4000… — отклонение (тест).',
    successTitle: 'Оплата прошла успешно',
    successSubtitle: 'Подписка активирована. Все функции тарифа доступны.',
    successGoDashboard: 'В личный кабинет',
    successGoBilling: 'Биллинг',
    subscribeButton: 'Подключить',
    subscriptionStatusActive: 'Активна',
    subscriptionStatusExpiring: 'Истекает через {days} дн.',
    subscriptionStatusExpired: 'Просрочена',
    txDate: 'Дата',
    txPlan: 'Тариф',
    txAmount: 'Сумма',
    txMethod: 'Способ',
    txStatus: 'Статус',
    txStatusCompleted: 'Успешно',
    txStatusPending: 'В обработке',
    txStatusFailed: 'Отклонена',
    downloadReceipt: 'Скачать чек',
    paymentMethodsHint: 'Способ оплаты выбирается при оформлении подписки.',
    planNames: {
      free: 'Free',
      starter: 'Стартовая',
      business: 'Бизнес',
      corporate: 'Корпоративная',
      pro: 'Pro (legacy)',
    },
    planDescriptions: {
      free: 'Одна базовая вакансия',
      starter: '3 standard-публикации в месяц',
      business: '10 публикаций, расширенный поиск',
      corporate: 'Индивидуальный пакет',
      pro: 'Полный доступ',
    },
    feature: {
      post_one_vacancy: '1 активная вакансия',
      view_applications: 'Просмотр откликов',
      unlimited_vacancies: 'Неограниченно вакансий',
      student_search: 'Поиск студентов',
      invitations: 'Приглашения кандидатам',
      matching: 'Подбор по вакансии',
      analytics: 'Базовая аналитика',
      publication_quota: 'Квота публикаций',
      full_analytics: 'Полная аналитика',
      unlimited_invitations: 'Неограниченные приглашения',
      '3_standard_posts': '3 публикации Standard в месяц',
      basic_search: 'Базовый поиск',
      email_notifications: 'Email-уведомления',
      advanced_search: 'Расширенный поиск',
      '50_invitations': '50 приглашений в месяц',
      unlimited_posts: 'Неограниченные публикации',
      dedicated_manager: 'Персональный менеджер',
    },
  },
  sidebar: {
    dashboard: 'Обзор',
    wallet: 'Кошелёк',
    aiAssistant: 'AI-помощник',
    messages: 'Сообщения',
    applications: 'Отклики',
    invitations: 'Приглашения',
    profile: 'Профиль',
    notifications: 'Уведомления',
    myFreelance: 'Мои задачи',
    billing: 'Тарифы',
    promotion: 'Продвижение',
    companyProfile: 'О компании',
    moderationQueue: 'Очередь модерации',
    disputes: 'Споры',
    complaints: 'Жалобы',
    verifications: 'Верификация',
    staffTasks: 'Задачи от модераторов',
    settings: 'Настройки',
    users: 'Пользователи',
    finances: 'Финансы',
    audit: 'Аудит',
    search: 'Поиск',
  },
  wallet: {
    title: 'Кошелёк Steppy',
    balance: 'Баланс',
    withdraw: 'Вывод средств',
    amount: 'Сумма (₸)',
    cardLast4: 'Последние 4 цифры карты',
    minWithdraw: 'Минимальная сумма вывода — 5 000 ₸',
    submitWithdraw: 'Подать заявку',
    transactions: 'Последние операции',
    noTransactions: 'Операций пока нет',
    withdrawSubmitted: 'Заявка на вывод принята',
  },
  ai: {
    title: 'AI-помощник карьеры',
    subtitle: 'Сопроводительные письма, разбор резюме и подготовка к интервью.',
    tabChat: 'Чат',
    tabCover: 'Cover letter',
    tabResume: 'Резюме',
    tabInterview: 'Интервью',
    context: 'Контекст (резюме / профиль)',
    message: 'Ваш вопрос',
    vacancy: 'Описание вакансии',
    company: 'Компания',
    generate: 'Сгенерировать',
    result: 'Результат',
    disabled: 'AI отключён на сервере',
    profileCompletion: 'Заполненность профиля',
    missing: 'Не хватает',
  },
  messages: {
    title: 'Сообщения',
    noConversations: 'Диалогов пока нет',
    conversation: 'Диалог',
    placeholder: 'Напишите сообщение…',
    send: 'Отправить',
    selectConversation: 'Выберите диалог',
  },
  notifications: {
    title: 'Уведомления',
    empty: 'Нет уведомлений',
    settings: 'Настройки',
    markRead: 'Прочитать все',
    saved: 'Сохранено',
    settingsTitle: 'Настройки уведомлений',
    channels: 'Каналы доставки',
    type: 'Тип',
    inApp: 'В приложении',
    email: 'Email',
    push: 'Push',
    settingsSubtitle: 'Выберите, как получать уведомления по каждому типу событий.',
    pushHint: 'Браузерные push-уведомления (демо: нужен VAPID и service worker).',
    pushEnable: 'Включить push',
    pushEnabled: 'Push включён',
    pushDenied: 'Разрешение на уведомления отклонено',
    pushUnsupported: 'Push не поддерживается в этом браузере',
    backToList: 'К списку уведомлений',
    types: {
      application_status: 'Статус отклика',
      new_message: 'Новое сообщение',
      vacancy_approved: 'Вакансия одобрена',
      vacancy_rejected: 'Вакансия отклонена',
      withdrawal_pending: 'Вывод средств',
      freelance_update: 'Фриланс',
    },
  },
  moderator: {
    title: 'Панель модератора',
    pendingVacancies: 'Вакансии на проверке',
    pendingHackathons: 'Хакатоны на проверке',
    reviewQueue: 'Открыть очередь',
    vacancyQueue: 'Очередь вакансий',
    hackathonQueue: 'Очередь хакатонов',
    queueEmpty: 'Очередь пуста',
    approve: 'Одобрить',
    reject: 'Отклонить',
    revision: 'На доработку',
    comment: 'Комментарий для автора',
    reviewed: 'Решение сохранено',
    disputesTitle: 'Споры по фрилансу',
    disputesHint: 'Введите ID спора для разрешения (из системы учёта).',
    resolveDispute: 'Разрешить спор',
    disputeId: 'ID спора',
    resolution: 'Решение',
    favorStudent: 'В пользу студента',
    submitResolution: 'Сохранить решение',
    disputeResolved: 'Спор закрыт',
    pendingFreelance: 'Фриланс на проверке',
    openComplaints: 'Открытые жалобы',
    freelanceQueue: 'Очередь фриланса',
    complaintsTitle: 'Жалобы пользователей',
    noComplaints: 'Нет открытых жалоб',
    complaintUpheld: 'Нарушение подтверждено',
    complaintDismiss: 'Отклонить жалобу',
    complaintEscalate: 'Передать администратору',
    verificationsTitle: 'Верификация компаний',
    escalateToAdmin: 'Эскалация администратору',
    disputeEscalated: 'Спор передан администратору',
    escalateDefault: 'Требуется решение администратора',
    noDisputes: 'Нет открытых споров',
  },
  admin: {
    title: 'Админ-панель',
    activeStudents: 'Активных студентов (30 дн.)',
    activeRecruiters: 'Рекрутеров',
    activeVacancies: 'Активных вакансий',
    activeFreelance: 'Фриланс-задач',
    monthlyRevenue: 'Выручка за месяц',
    usersTitle: 'Пользователи',
    searchUsers: 'Поиск по email',
    userUpdated: 'Пользователь обновлён',
    blocked: 'заблокирован',
    block: 'Заблокировать',
    unblock: 'Разблокировать',
    financesTitle: 'Финансы',
    financesSubtitle: 'Платежи рекрутеров, эскроу фриланса и заявки на вывод средств студентов.',
    escrowHeld: 'Эскроу (удержано)',
    pendingWithdrawals: 'Заявки на вывод',
    noWithdrawals: 'Нет заявок в этом фильтре',
    approve: 'Одобрить',
    reject: 'Отклонить',
    withdrawalProcessed: 'Заявка обработана',
    tabPayments: 'Платежи',
    tabWithdrawals: 'Выводы',
    filterPending: 'Ожидают',
    filterAll: 'Все',
    transactionsTitle: 'Платёжные сессии',
    transactionsEmpty: 'Платежей пока нет',
    revenueBreakdown: 'Выручка за месяц по источникам',
    revenuePublications: 'Публикации вакансий',
    revenueSubscriptions: 'Подписки',
    revenueFreelance: 'Комиссия фриланса',
    revenueHackathons: 'Хакатоны',
    statMonthlyRevenue: 'Выручка (платежи)',
    statPendingWithdrawals: 'Выводы на рассмотрении',
    statPendingPayments: 'Платежи в обработке',
    statCompletedMonth: 'Успешных платежей за месяц',
    colDate: 'Дата',
    colRecruiter: 'Рекрутер',
    colPurpose: 'Назначение',
    colStatus: 'Статус',
    colAmount: 'Сумма',
    colMethod: 'Способ оплаты',
    purposeSubscription: 'Подписка',
    purposeOther: 'Прочее',
    withdrawalStatusPending: 'Ожидает',
    withdrawalStatusCompleted: 'Выполнен',
    withdrawalStatusRejected: 'Отклонён',
    auditTitle: 'Журнал аудита',
    auditEmpty: 'Записей нет',
    loadMore: 'Ещё',
    tariffsTitle: 'Тарифы',
    tariffsHint: 'Справочник тарифных планов платформы.',
    verificationsTitle: 'Верификация компаний',
    verificationReviewed: 'Решение сохранено',
    noVerifications: 'Нет заявок на проверке',
    recruiterId: 'ID работодателя',
    revenueChart: 'Структура выручки',
    settingsTitle: 'Системные настройки',
    settingsPlatform: 'Параметры платформы',
    settingsName: 'Название платформы',
    settingsEmail: 'Email поддержки',
    settingsCommission: 'Комиссия фриланса (%)',
    settingsAutoPublish: 'Автопубликация вакансий без модерации',
    settingsSaved: 'Настройки сохранены',
    staffTasksTitle: 'Задачи от модераторов',
    staffTasksHint: 'Эскалированные случаи, требующие решения администратора.',
    noStaffTasks: 'Нет открытых задач',
    taskResolution: 'Решение администратора',
    taskResolved: 'Задача закрыта',
    resolveTask: 'Принять решение',
    resetPassword: 'Сбросить пароль',
    grantSubscription: 'Выдать подписку',
  },
  wizard: {
    postJob: 'Публикация вакансии',
    step1: 'Основное',
    step2: 'Описание и навыки',
    step3: 'Локация и формат',
    step4: 'Уровень размещения',
    step5: 'Предпросмотр',
    next: 'Далее',
    publish: 'Отправить на модерацию',
    aiImprove: 'Улучшить с AI',
    tierHint: 'Standard и Premium списывают публикацию из квоты тарифа.',
    pendingReviewNote: 'После отправки вакансия получит статус «На модерации» (до 24 ч).',
    pendingReview: 'Вакансия отправлена на модерацию',
  },
  recommendations: {
    title: 'Рекомендованные вакансии',
    subtitle: 'Подобраны по вашему профилю и навыкам',
    noRecommendations: 'Нет рекомендаций',
    noRecommendationsDesc: 'Заполните профиль и навыки, чтобы получать подборку',
  },
  reviews: {
    title: 'Отзывы о стажировках',
    subtitle: 'Реальные отзывы студентов о компаниях',
    empty: 'Отзывов пока нет — будьте первым после стажировки.',
    browseJobs: 'Смотреть вакансии',
  },
  pagination: {
    prev: 'Назад',
    next: 'Далее',
    page: 'Страница',
  },
  hackathonWorkspace: {
    title: 'Рабочая область',
    subtitle: 'Загрузите артефакт и отправьте решение.',
    status: 'Статус',
    artifactKey: 'Ключ файла (artifact)',
    submit: 'Отправить решение',
    submitted: 'Решение отправлено',
  },
  hackathonTeam: {
    title: 'Команда',
    name: 'Название команды',
    create: 'Создать команду',
    created: 'Команда создана',
    inviteCode: 'Код приглашения',
  },
  hackathonJudging: {
    title: 'Судейство',
    leaderboard: 'Таблица результатов',
    noResults: 'Результаты ещё не опубликованы',
    internship: 'Стажировка',
    publish: 'Опубликовать результаты (демо)',
    published: 'Результаты опубликованы',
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
    freelance: 'Freelance',
    hackathons: 'Hackathons',
  },
  freelance: {
    title: 'Freelance tasks',
    noTasks: 'No open tasks',
    apply: 'Apply',
    escrow: 'Escrow (demo)',
    defaultProposal: 'Ready to complete this task',
    proposalSent: 'Proposal sent',
    postTask: 'Post task',
    create: 'Create task',
    budget: 'Budget (KZT)',
    category: 'Category',
    created: 'Task created',
    myTasks: 'My freelance tasks',
    complete: 'Complete & pay',
    browse: 'Browse tasks',
    noMyTasks: 'No active tasks yet',
    disputeReason: 'Describe the dispute',
    disputeOpened: 'Dispute opened',
    openDispute: 'Open dispute',
    proposals: 'Proposals',
    proposalsHint: 'Review and accept proposals in task management.',
    completed: 'Task completed',
  },
  hackathons: {
    title: 'Hackathons',
    noEvents: 'No published hackathons',
    register: 'Register',
    registered: 'Registered',
    create: 'Create hackathon',
    theme: 'Theme',
    prizePool: 'Prize pool (KZT)',
    published: 'Hackathon published',
    myEvents: 'My hackathons',
    participants: 'participants',
    all: 'All hackathons',
    my: 'My participations',
    format: 'Format',
    formatTeam: 'Team',
    formatSolo: 'Solo',
    rules: 'Participation rules',
    regOpens: 'Registration opens',
    regDeadline: 'Registration deadline',
    starts: 'Hackathon start',
    ends: 'Submission deadline',
    resultsAt: 'Results announced',
    teamMin: 'Min team size',
    maxReg: 'Max participants',
    regMode: 'Registration mode',
    regAuto: 'Automatic',
    regManual: 'Manual approval',
    prizeType: 'Prize type',
    prizeCash: 'Cash',
    prizeNonMonetary: 'Non-monetary',
    prizeNone: 'No prizes',
    taskReveal: 'Task reveal',
    taskAtStart: 'At start',
    taskInDesc: 'In description',
    taskBody: 'Task text',
    blindJudging: 'Blind judging',
    publish: 'Publish',
    jury: 'Jury',
    juryName: 'Name',
    juryTitle: 'Title',
    timeline: 'Timeline',
    submissions: 'Submissions',
    results: 'Results',
    pending: 'Pending',
    submittedForModeration: 'Hackathon submitted for moderation. It will appear in the catalog after approval.',
    visibleAfterModeration: 'Awaiting moderator approval — not visible to students at /hackathons yet.',
    statusDraft: 'Draft',
    statusPendingReview: 'Pending moderation',
    statusRegistrationOpen: 'Registration open',
    statusRejected: 'Rejected',
  },
  banners: {
    promotionTitle: 'Promotion',
    promotionSubtitle: 'Place banners on high-traffic platform slots',
    createCampaign: 'Create campaign',
    placementsMap: 'Ad slot map',
    priceWeek: 'Week',
    priceMonth: 'Month',
    slotFree: 'Available',
    slotBusy: 'Occupied',
    applySlot: 'Apply',
    historyTitle: 'Campaign history',
    historyEmpty: 'No campaigns yet',
    impressions: 'Impressions',
    clicks: 'Clicks',
    viewCampaign: 'Details',
    placement: 'Placement',
    uploadImage: 'Banner image',
    linkUrl: 'Link URL',
    startsAt: 'Start date',
    endsAt: 'End date',
    total: 'Total',
    rulesTitle: 'Placement rules',
    payAndSubmit: 'Pay and submit for review',
    submitted: 'Submitted for moderation',
    fillAll: 'Fill all required fields',
    uploadError: 'Image upload failed',
    requiredSize: 'Required size',
    campaignStatus: 'Campaign status',
    period: 'Period',
    rejectReason: 'Rejection reason',
    extendTitle: 'Extend placement',
    extend: 'Extend',
    extendCreated: 'Extension campaign created',
    adminTitle: 'Banner management',
    adminSubtitle: 'Ad slots, company moderation queue, and platform banners',
    adminCreate: 'Platform banner',
    adminCreateHint: 'No payment required — the banner goes live immediately after saving',
    adminCreated: 'Banner created',
    livePreview: 'Live preview',
    uploadDragHint: 'Drag PNG, JPG or WEBP here, or click to browse',
    rejectModalTitle: 'Rejection reason',
    imageRequirementsTitle: 'Image requirements',
    imageFormatsHint: 'Formats: PNG, JPG, JPEG, WEBP. Maximum file size — 10 MB.',
    imageToleranceHint:
      'Exact size (±5%) or the same aspect ratio at equal or higher resolution — including high-res sources (e.g. 9465×1171 JPEG for a 728×90 slot).',
    imageSizeInvalid: 'Size {{actual}} is not valid. Allowed: {{expected}}',
    publishPlatform: 'Publish',
    queueEmpty: 'No pending reviews',
    status: {
      draft: 'Draft',
      pending_payment: 'Pending payment',
      pending_review: 'Pending review',
      active: 'Active',
      completed: 'Completed',
      rejected: 'Rejected',
      cancelled: 'Cancelled',
    },
    tab: { map: 'Slot map', queue: 'Queue', create: 'Create', pricing: 'Pricing' },
  },
  portfolio: {
    title: 'Portfolio',
    internships: 'Internships',
    freelance: 'Freelance',
    achievements: 'Achievements',
    empty: 'No portfolio activity on the platform yet',
    none: 'None',
    place: 'place',
  },
  roles: { student: 'Student', recruiter: 'Recruiter', moderator: 'Moderator', admin: 'Admin' },
  employment: {
    anyType: 'Any type',
    remote: 'Remote',
    hybrid: 'Hybrid',
    onsite: 'On-site',
    fullTime: 'Full-time',
    partTime: 'Part-time',
  },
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
    popupBlocked: 'Your browser blocked the new tab. Allow pop-ups for this site.',
    filters: 'Filters',
    reset: 'Reset',
    apply: 'Apply',
    loadMore: 'Load more',
    next: 'Next',
    all: 'All',
  },
  search: {
    title: 'Search',
    placeholder: 'Global search',
  },
  onboarding: {
    continue: 'Continue onboarding',
    done: 'Profile updated',
    resumeUploaded: 'Resume uploaded',
    step1: 'Specialization',
    step2: 'Skills',
    step3: 'Profile photo',
    step4: 'Resume (optional)',
    step5: 'What interests you?',
    photoHint: 'Upload later in your profile section',
    finish: 'Finish',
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
    heroEyebrow: 'Steppy Marketplace',
    heroDiscover: 'Discover opportunities',
    heroSponsored: 'Learn more',
    blogSectionTitle: 'Tips & articles',
    blogSectionMore: 'All articles →',
    statVacancies: 'Vacancies in catalog',
    statFreelance: 'Freelance tasks',
    statHackathons: 'Hackathons',
    howItWorks: 'How it works',
    howStudent1: 'Create a profile and upload your resume',
    howStudent2: 'Browse internships, freelance and hackathons',
    howStudent3: 'Apply and chat with employers',
    howStudent4: 'Receive payouts to your Steppy wallet',
    howRecruiter1: 'Register your company and pick a plan',
    howRecruiter2: 'Publish a vacancy (moderation within 24h)',
    howRecruiter3: 'Search candidates and send invitations',
    howRecruiter4: 'Manage freelance, hackathons and analytics',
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
    invalidRole: 'Role must be student or recruiter',
    role: 'Role',
    roleStudent: 'Student',
    roleRecruiter: 'Recruiter',
    roleAdmin: 'Administrator',
    forgotPassword: 'Password recovery',
    resetPassword: 'New password',
    forgotHint: 'Enter your email and we will send a reset link.',
    forgotSubmit: 'Send link',
    forgotSent: 'If the account exists, an email was sent.',
    resetSubmit: 'Save password',
    resetSuccess: 'Password updated. Sign in with your new password.',
    resetInvalidToken: 'Invalid or expired reset link.',
    newPassword: 'New password',
    confirmPassword: 'Confirm password',
    passwordMismatch: 'Passwords do not match',
    forgotLink: 'Forgot password?',
    backToLogin: 'Back to login',
    setup2FA: 'Two-factor authentication',
    setup2FAHint: 'Scan the secret in your authenticator app and enter the code.',
    verify2FA: 'Verify',
    totpCode: 'Authenticator code',
    totpSecret: 'Secret key',
    generateSecret: 'Generate secret',
    openAuthenticator: 'Open in authenticator',
    enterTotp: 'Enter your 2FA code',
    twoFactorEnabled: '2FA enabled',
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
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    profileComplete: 'Profile is complete',
    profileProgress: 'Profile completion',
    improveProfile: 'Improve',
    activity: 'Activity feed',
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
    applyStudentOnly: 'Only students can apply. Sign in with a student account.',
    applyWrongRoleHint: 'You are signed in as recruiter or admin. Use a student account to apply.',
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
    skills: 'Skills',
    found: 'Found',
    classicPages: 'Paginated view',
    infiniteScroll: 'Infinite scroll',
    tabDescription: 'Description',
    tabCompany: 'Company',
    similar: 'Similar',
    companyInfoPlaceholder: 'Detailed company information will appear here soon.',
    favorite: 'Add to favorites',
    unfavorite: 'Remove from favorites',
    applyModalTitle: 'Apply for vacancy',
    generateCoverLetter: 'Generate with AI',
  },
  candidates: {
    title: 'Candidate matching',
    forVacancy: 'for vacancy',
    noCandidates: 'No candidates found',
    changeRequirements: 'Try adjusting vacancy requirements',
    city: 'City',
    experience: 'Experience',
    years: 'years',
    profileTitle: 'Candidate profile',
    invitationSent: 'Invitation sent',
    invitationError: 'Failed to send invitation',
    invitationAlready: 'Invitation already sent',
    profileNotFound: 'Candidate not found',
    profilePartialOnly: 'Only contact details available for now.',
    studentProfileBtn: 'View profile',
    vacancyMatchSubtitle: 'Ranked by match with vacancy requirements',
    matchLabel: 'match',
    foundPrefix: 'Found:',
    skillsMore: '+{n}',
    backToJobs: 'Back to jobs',
    backToList: 'Back to list',
    sendInvitation: 'Send invitation',
    profileDetails: 'About candidate',
    skillsHint: 'Technologies from the student profile',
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
    allStatuses: 'All statuses',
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
    github: 'GitHub',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
    visibilityTitle: 'Profile section visibility',
    visibility: {
      skills: 'Skills',
      education: 'Education',
      experience: 'Experience',
      portfolio: 'Portfolio',
      hackathons: 'Hackathons',
      reviews: 'Reviews',
    },
    visibilityOption: {
      public: 'Public',
      private: 'Only me',
      recruiters_only: 'Recruiters only',
    },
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
    vacancyPublished: 'Vacancy is live in the job catalog',
    companyNameRequired: 'Enter company name (step 1)',
    draftSaved: 'Draft saved. Use “Submit for review” in My jobs.',
    draftHint: 'Draft — submit for review to appear in the public catalog.',
    pendingReviewHint: 'Pending moderation — visible to students after approval.',
    submitForReview: 'Submit for review',
    myJobsHint: 'All your vacancies, including drafts and pending review.',
    statusDraft: 'Draft',
    statusPendingReview: 'Pending review',
    statusActive: 'Active',
    statusRejected: 'Rejected',
    statusNeedsRevision: 'Needs revision',
    statusArchived: 'Archived',
    hiring: 'Hiring',
    tasks: 'Tasks',
    events: 'Events',
  },
  billing: {
    title: 'Plans for companies',
    subtitle: 'Starter, Business and Corporate — publications, search and hiring analytics.',
    currentPlan: 'Current plan',
    vacancyUsage: 'Vacancies: {count} of {max}',
    expires: 'Valid until',
    demoNote: 'Demo mode: no real payment, subscription activates instantly.',
    freePrice: 'Free',
    perMonth: 'mo',
    perWeek: '7 days',
    subscribeDemo: 'Subscribe (demo)',
    alreadyPro: 'Pro is active',
    subscribed: 'Plan activated',
    promotionTitle: 'Vacancy boost',
    promotionDesc: 'Your vacancy appears at the top with a Hot badge for 7 days.',
    goToJobs: 'My vacancies',
    viewAnalytics: 'Open analytics',
    hotBadge: 'Hot',
    standardBadge: 'Standard',
    promoteDemo: 'Boost (demo)',
    featuredActive: 'Boost active',
    promoted: 'Vacancy boosted',
    proRequired: 'This feature requires a paid plan.',
    limitReached: 'Free plan allows only one vacancy.',
    upgradeCta: 'View plans',
    planBannerFree: 'You are on Free. Upgrade for student search.',
    planBannerPro: 'Paid plan is active.',
    managePlan: 'Manage plan',
    analyticsTitle: 'Hiring analytics',
    analyticsLocked: 'Analytics is available on Business and above.',
    statVacancies: 'Vacancies',
    statInvitations: 'Invitations',
    statApplications: 'Applications by status',
    invitationsSummary: 'Sent: {sent}, accepted: {accepted}',
    publicationsUsage: 'Publications: {used} of {quota}',
    currentPlanActive: 'Current plan',
    subscriptionRequired: 'Available on Business plan and above',
    verificationRequired:
      'Standard and Premium require company verification. Submit documents in your profile and wait for admin approval.',
    planLimitReached: 'Free vacancy limit reached. Use Basic with an available slot or upgrade your plan.',
    tabCurrent: 'Current plan',
    tabHistory: 'Payment history',
    tabPaymentMethods: 'Payment methods',
    tabCompare: 'Compare plans',
    historyEmpty: 'No payment history yet (demo).',
    demoCard: 'demo card',
    addCard: 'Add card',
    checkoutTitle: 'Subscribe to plan',
    checkoutDemo: 'Demo mode: no charge, plan activates immediately.',
    cardNumber: 'Card number',
    checkoutPay: 'Pay',
    testModeBanner: 'Test payment mode — no real charges.',
    confirmTitle: 'Confirm subscription',
    confirmSubtitle: 'Review plan and amount before paying.',
    confirmPeriod: 'Valid for 30 days from payment.',
    confirmProceed: 'Continue to payment',
    payTitle: 'Payment',
    payMethodKaspi: 'Kaspi Pay',
    payMethodCard: 'Bank card',
    payMethodStripe: 'Stripe (test)',
    payMethodKaspiHint: 'Scan QR in Kaspi app (demo).',
    payProcessing: 'Processing payment…',
    payDeclined: 'Payment declined. Try another card.',
    testCardHint: '4242… success; 4000… decline (test).',
    successTitle: 'Payment successful',
    successSubtitle: 'Your subscription is active.',
    successGoDashboard: 'Go to dashboard',
    successGoBilling: 'Billing',
    subscribeButton: 'Subscribe',
    subscriptionStatusActive: 'Active',
    subscriptionStatusExpiring: 'Expires in {days} days',
    subscriptionStatusExpired: 'Expired',
    txDate: 'Date',
    txPlan: 'Plan',
    txAmount: 'Amount',
    txMethod: 'Method',
    txStatus: 'Status',
    txStatusCompleted: 'Completed',
    txStatusPending: 'Pending',
    txStatusFailed: 'Failed',
    downloadReceipt: 'Download receipt',
    paymentMethodsHint: 'Choose payment method when subscribing.',
    planNames: {
      free: 'Free',
      starter: 'Starter',
      business: 'Business',
      corporate: 'Corporate',
      pro: 'Pro (legacy)',
    },
    planDescriptions: {
      free: 'One basic vacancy',
      starter: '3 standard publications per month',
      business: '10 publications, advanced search',
      corporate: 'Custom enterprise package',
      pro: 'Full access',
    },
    feature: {
      post_one_vacancy: '1 active vacancy',
      view_applications: 'View applications',
      unlimited_vacancies: 'Unlimited vacancies',
      student_search: 'Student search',
      invitations: 'Candidate invitations',
      matching: 'Vacancy matching',
      analytics: 'Basic analytics',
      publication_quota: 'Publication quota',
      full_analytics: 'Full analytics',
      unlimited_invitations: 'Unlimited invitations',
      '3_standard_posts': '3 standard posts per month',
      basic_search: 'Basic search',
      email_notifications: 'Email notifications',
      advanced_search: 'Advanced search',
      '50_invitations': '50 invitations per month',
      unlimited_posts: 'Unlimited publications',
      dedicated_manager: 'Dedicated manager',
    },
  },
  sidebar: {
    dashboard: 'Overview',
    wallet: 'Wallet',
    aiAssistant: 'AI assistant',
    messages: 'Messages',
    applications: 'Applications',
    invitations: 'Invitations',
    profile: 'Profile',
    notifications: 'Notifications',
    myFreelance: 'My tasks',
    billing: 'Billing',
    promotion: 'Promotion',
    companyProfile: 'Company',
    moderationQueue: 'Moderation queue',
    disputes: 'Disputes',
    complaints: 'Complaints',
    verifications: 'Verifications',
    staffTasks: 'Staff tasks',
    settings: 'Settings',
    users: 'Users',
    finances: 'Finances',
    audit: 'Audit',
    search: 'Search',
  },
  wallet: {
    title: 'Steppy wallet',
    balance: 'Balance',
    withdraw: 'Withdraw',
    amount: 'Amount (KZT)',
    cardLast4: 'Card last 4 digits',
    minWithdraw: 'Minimum withdrawal is 5,000 KZT',
    submitWithdraw: 'Submit request',
    transactions: 'Recent transactions',
    noTransactions: 'No transactions yet',
    withdrawSubmitted: 'Withdrawal request submitted',
  },
  ai: {
    title: 'Career AI assistant',
    subtitle: 'Cover letters, resume review and interview prep.',
    tabChat: 'Chat',
    tabCover: 'Cover letter',
    tabResume: 'Resume',
    tabInterview: 'Interview',
    context: 'Context (resume / profile)',
    message: 'Your question',
    vacancy: 'Vacancy description',
    company: 'Company',
    generate: 'Generate',
    result: 'Result',
    disabled: 'AI is disabled on server',
    profileCompletion: 'Profile completion',
    missing: 'Missing',
  },
  messages: {
    title: 'Messages',
    noConversations: 'No conversations yet',
    conversation: 'Conversation',
    placeholder: 'Type a message…',
    send: 'Send',
    selectConversation: 'Select a conversation',
  },
  notifications: {
    title: 'Notifications',
    empty: 'No notifications',
    settings: 'Settings',
    markRead: 'Mark all read',
    saved: 'Saved',
    settingsTitle: 'Notification settings',
    channels: 'Delivery channels',
    type: 'Type',
    inApp: 'In-app',
    email: 'Email',
    push: 'Push',
    settingsSubtitle: 'Choose how you receive alerts for each event type.',
    pushHint: 'Browser push notifications (demo: requires VAPID and a service worker).',
    pushEnable: 'Enable push',
    pushEnabled: 'Push enabled',
    pushDenied: 'Notification permission denied',
    pushUnsupported: 'Push is not supported in this browser',
    backToList: 'Back to notifications',
    types: {
      application_status: 'Application status',
      new_message: 'New message',
      vacancy_approved: 'Vacancy approved',
      vacancy_rejected: 'Vacancy rejected',
      withdrawal_pending: 'Withdrawal',
      freelance_update: 'Freelance',
    },
  },
  moderator: {
    title: 'Moderator dashboard',
    pendingVacancies: 'Vacancies pending review',
    pendingHackathons: 'Hackathons pending review',
    reviewQueue: 'Open queue',
    vacancyQueue: 'Vacancy queue',
    hackathonQueue: 'Hackathon queue',
    queueEmpty: 'Queue is empty',
    approve: 'Approve',
    reject: 'Reject',
    revision: 'Needs revision',
    comment: 'Comment for author',
    reviewed: 'Decision saved',
    disputesTitle: 'Freelance disputes',
    disputesHint: 'Enter dispute ID to resolve.',
    resolveDispute: 'Resolve dispute',
    disputeId: 'Dispute ID',
    resolution: 'Resolution',
    favorStudent: 'In favor of student',
    submitResolution: 'Save resolution',
    disputeResolved: 'Dispute resolved',
    pendingFreelance: 'Freelance pending review',
    openComplaints: 'Open complaints',
    freelanceQueue: 'Freelance queue',
    complaintsTitle: 'User complaints',
    noComplaints: 'No open complaints',
    complaintUpheld: 'Violation confirmed',
    complaintDismiss: 'Dismiss complaint',
    complaintEscalate: 'Escalate to admin',
    verificationsTitle: 'Company verification',
    escalateToAdmin: 'Escalate to admin',
    disputeEscalated: 'Dispute escalated',
    escalateDefault: 'Requires admin decision',
    noDisputes: 'No open disputes',
  },
  admin: {
    title: 'Admin dashboard',
    activeStudents: 'Active students (30d)',
    activeRecruiters: 'Recruiters',
    activeVacancies: 'Active vacancies',
    activeFreelance: 'Freelance tasks',
    monthlyRevenue: 'Monthly revenue',
    usersTitle: 'Users',
    searchUsers: 'Search by email',
    userUpdated: 'User updated',
    blocked: 'blocked',
    block: 'Block',
    unblock: 'Unblock',
    financesTitle: 'Finances',
    financesSubtitle: 'Recruiter payments, freelance escrow, and student withdrawal requests.',
    escrowHeld: 'Escrow held',
    pendingWithdrawals: 'Withdrawal requests',
    noWithdrawals: 'No requests in this filter',
    approve: 'Approve',
    reject: 'Reject',
    withdrawalProcessed: 'Request processed',
    tabPayments: 'Payments',
    tabWithdrawals: 'Withdrawals',
    filterPending: 'Pending',
    filterAll: 'All',
    transactionsTitle: 'Payment sessions',
    transactionsEmpty: 'No payments yet',
    revenueBreakdown: 'Monthly revenue by source',
    revenuePublications: 'Vacancy listings',
    revenueSubscriptions: 'Subscriptions',
    revenueFreelance: 'Freelance fee',
    revenueHackathons: 'Hackathons',
    statMonthlyRevenue: 'Revenue (payments)',
    statPendingWithdrawals: 'Pending withdrawals',
    statPendingPayments: 'Payments in progress',
    statCompletedMonth: 'Completed payments this month',
    colDate: 'Date',
    colRecruiter: 'Recruiter',
    colPurpose: 'Purpose',
    colStatus: 'Status',
    colAmount: 'Amount',
    colMethod: 'Payment method',
    purposeSubscription: 'Subscription',
    purposeOther: 'Other',
    withdrawalStatusPending: 'Pending',
    withdrawalStatusCompleted: 'Completed',
    withdrawalStatusRejected: 'Rejected',
    auditTitle: 'Audit log',
    auditEmpty: 'No entries',
    loadMore: 'Load more',
    tariffsTitle: 'Pricing plans',
    tariffsHint: 'Platform subscription plans reference.',
    verificationsTitle: 'Company verification',
    verificationReviewed: 'Decision saved',
    noVerifications: 'No pending requests',
    recruiterId: 'Recruiter ID',
    revenueChart: 'Revenue breakdown',
    settingsTitle: 'System settings',
    settingsPlatform: 'Platform parameters',
    settingsName: 'Platform name',
    settingsEmail: 'Support email',
    settingsCommission: 'Freelance commission (%)',
    settingsAutoPublish: 'Auto-publish vacancies without moderation',
    settingsSaved: 'Settings saved',
    staffTasksTitle: 'Tasks from moderators',
    staffTasksHint: 'Escalated cases requiring admin decision.',
    noStaffTasks: 'No open tasks',
    taskResolution: 'Admin resolution',
    taskResolved: 'Task resolved',
    resolveTask: 'Resolve',
    resetPassword: 'Reset password',
    grantSubscription: 'Grant subscription',
  },
  wizard: {
    postJob: 'Post vacancy',
    step1: 'Basics',
    step2: 'Description & skills',
    step3: 'Location & format',
    step4: 'Listing tier',
    step5: 'Preview',
    next: 'Next',
    publish: 'Submit for moderation',
    aiImprove: 'Improve with AI',
    tierHint: 'Standard and Premium use publication quota from your plan.',
    pendingReviewNote: 'Vacancy will be pending_review until moderation (up to 24h).',
    pendingReview: 'Vacancy submitted for moderation',
  },
  recommendations: {
    title: 'Recommended vacancies',
    subtitle: 'Matched to your profile and skills',
    noRecommendations: 'No recommendations yet',
    noRecommendationsDesc: 'Complete your profile to get personalized matches',
  },
  reviews: {
    title: 'Internship reviews',
    subtitle: 'Real student feedback about companies',
    empty: 'No reviews yet — be the first after your internship.',
    browseJobs: 'Browse jobs',
  },
  pagination: {
    prev: 'Previous',
    next: 'Next',
    page: 'Page',
  },
  hackathonWorkspace: {
    title: 'Workspace',
    subtitle: 'Upload artifact and submit your solution.',
    status: 'Status',
    artifactKey: 'Artifact file key',
    submit: 'Submit solution',
    submitted: 'Solution submitted',
  },
  hackathonTeam: {
    title: 'Team',
    name: 'Team name',
    create: 'Create team',
    created: 'Team created',
    inviteCode: 'Invite code',
  },
  hackathonJudging: {
    title: 'Judging',
    leaderboard: 'Leaderboard',
    noResults: 'Results not published yet',
    internship: 'Internship',
    publish: 'Publish results (demo)',
    published: 'Results published',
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
    freelance: 'Фриланс',
    hackathons: 'Хакатондар',
  },
  freelance: {
    title: 'Фриланс тапсырмалары',
    noTasks: 'Ашық тапсырмалар жоқ',
    apply: 'Өтініш беру',
    escrow: 'Эскроу (демо)',
    defaultProposal: 'Тапсырманы орындауға дайынмын',
    proposalSent: 'Өтініш жіберілді',
    postTask: 'Тапсырма жасау',
    create: 'Тапсырма жасау',
    budget: 'Бюджет (₸)',
    category: 'Санат',
    created: 'Тапсырма жасалды',
    myTasks: 'Менің тапсырмаларым',
    complete: 'Аяқтау және төлеу',
    browse: 'Кatalog',
    noMyTasks: 'Белсенді тапсырмалар жоқ',
    disputeReason: 'Даул причинасын сипаттаңыз',
    disputeOpened: 'Даул ашылды',
    openDispute: 'Даул ашу',
    proposals: 'Өтініштер',
    proposalsHint: 'Өтініштерді тапсырма басқару бөлімінде қараңыз.',
    completed: 'Тапсырма аяқталды',
  },
  hackathons: {
    title: 'Хакатондар',
    noEvents: 'Жарияланған хакатондар жоқ',
    register: 'Қатысу',
    registered: 'Тіркелдіңіз',
    create: 'Хакатон жасау',
    theme: 'Тақырып',
    prizePool: 'Жүлде қоры (₸)',
    published: 'Хакатон жарияланды',
    myEvents: 'Менің хакатондарым',
    participants: 'қатысушы',
    all: 'Барлық хакатондар',
    my: 'Менің қатысуларым',
    format: 'Формат',
    formatTeam: 'Командалық',
    formatSolo: 'Жеке',
    rules: 'Қатысу ережелері',
    regOpens: 'Тіркелу ашылады',
    regDeadline: 'Тіркелу мерзімі',
    starts: 'Басталуы',
    ends: 'Тапсыру мерзімі',
    resultsAt: 'Нәтиже жариялау',
    teamMin: 'Мин. команда',
    maxReg: 'Макс. қатысушы',
    regMode: 'Тіркелу режимі',
    regAuto: 'Автоматты',
    regManual: 'Қолмен',
    prizeType: 'Жүлде түрі',
    prizeCash: 'Ақшалай',
    prizeNonMonetary: 'Затты емес',
    prizeNone: 'Жүлде жоқ',
    taskReveal: 'Тапсырма',
    taskAtStart: 'Басталуда',
    taskInDesc: 'Сипаттамада',
    taskBody: 'Тапсырма мәтіні',
    blindJudging: 'Соқыр бағалау',
    publish: 'Жариялау',
    jury: 'Қазылар',
    juryName: 'Аты',
    juryTitle: 'Лауазымы',
    timeline: 'Кесте',
    submissions: 'Жұмыстар',
    results: 'Нәтижелер',
    pending: 'Күтуде',
    submittedForModeration: 'Хакатон модерацияға жіберілді. Мақұлданғаннан кейін каталогта көрінеді.',
    visibleAfterModeration: 'Модератор мақұлдауын күтуде — студенттерге /hackathons бетінде көрінбейді.',
    statusDraft: 'Жоба',
    statusPendingReview: 'Модерацияда',
    statusRegistrationOpen: 'Тіркелу ашық',
    statusRejected: 'Қабылданбады',
  },
  banners: {
    promotionTitle: 'Жарнама',
    promotionSubtitle: 'Платформаның трафикті беттерінде баннер орналастыру',
    createCampaign: 'Науқан жасау',
    placementsMap: 'Жарнама орындары',
    priceWeek: 'Апта',
    priceMonth: 'Ай',
    slotFree: 'Бос',
    slotBusy: 'Бос емес',
    applySlot: 'Өтінім',
    historyTitle: 'Науқан тарихы',
    historyEmpty: 'Науқандар жоқ',
    impressions: 'Көрсетілім',
    clicks: 'Басулар',
    viewCampaign: 'Толығырақ',
    placement: 'Орын',
    uploadImage: 'Баннер суреті',
    linkUrl: 'Сілтеме',
    startsAt: 'Басталу',
    endsAt: 'Аяқталу',
    total: 'Барлығы',
    rulesTitle: 'Орналастыру ережелері',
    payAndSubmit: 'Төлеу және модерацияға',
    submitted: 'Модерацияға жіберілді',
    fillAll: 'Барлық өрістерді толтырыңыз',
    uploadError: 'Сурет жүктелмеді',
    requiredSize: 'Керек өлшем',
    campaignStatus: 'Науқан мәртебесі',
    period: 'Кезең',
    rejectReason: 'Бас тарту себебі',
    extendTitle: 'Мерзімін ұзарту',
    extend: 'Ұзарту',
    extendCreated: 'Ұзарту науқаны жасалды',
    adminTitle: 'Баннерлерді басқару',
    adminSubtitle: 'Орындар, компаниялардың өтінімдері және платформа баннерлері',
    adminCreate: 'Платформа баннері',
    adminCreateHint: 'Төлемсіз — сақталғаннан кейін баннер бірден жарияланады',
    adminCreated: 'Баннер жасалды',
    livePreview: 'Алдын ала қарау',
    uploadDragHint: 'PNG, JPG немесе WEBP суретін осында апарыңыз немесе таңдаңыз',
    rejectModalTitle: 'Бас тарту себебі',
    imageRequirementsTitle: 'Суретке қойылатын талаптар',
    imageFormatsHint: 'Форматтар: PNG, JPG, JPEG, WEBP. Файлдың максималды өлшемі — 10 МБ.',
    imageToleranceHint:
      'Дәл өлшем (±5%) немесе ұсынылған өлшемнен кем емес ажыратымдық қатынасы — жоғары ажыратымдылықты JPEG қоса.',
    imageSizeInvalid: '{{actual}} өлшемі сәйкес емес. Қабылданады: {{expected}}',
    publishPlatform: 'Жариялау',
    queueEmpty: 'Кезек бос',
    status: {
      draft: 'Жоба',
      pending_payment: 'Төлем күтілуде',
      pending_review: 'Модерацияда',
      active: 'Белсенді',
      completed: 'Аяқталды',
      rejected: 'Қабылданбады',
      cancelled: 'Болдырмау',
    },
    tab: { map: 'Орындар', queue: 'Кезек', create: 'Жасау', pricing: 'Бағалар' },
  },
  portfolio: {
    title: 'Портфолио',
    internships: 'Тағылымдамалар',
    freelance: 'Фриланс',
    achievements: 'Жетістіктер',
    empty: 'Платформада портфолио жазбалары жоқ',
    none: 'Жазба жоқ',
    place: 'орын',
  },
  roles: { student: 'Студент', recruiter: 'Рекрутер', moderator: 'Модератор', admin: 'Админ' },
  employment: {
    anyType: 'Кез келген түр',
    remote: 'Қашықтан жұмыс',
    hybrid: 'Гибрид',
    onsite: 'Кеңседе',
    fullTime: 'Толық жұмыс',
    partTime: 'Жартылай жұмыс',
  },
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
    popupBlocked: 'Браузер жаңа терезені бұғаттады. Осы сайт үшін қалқымалы терезелерге рұқсат беріңіз.',
    filters: 'Сүзгілер',
    reset: 'Тазалау',
    apply: 'Қолдану',
    loadMore: 'Тағы жүктеу',
    next: 'Келесі',
    all: 'Барлығы',
  },
  search: {
    title: 'Іздеу',
    placeholder: 'Жалпы іздеу',
  },
  onboarding: {
    continue: 'Онбордингті жалғастыру',
    done: 'Профиль жаңартылды',
    resumeUploaded: 'Резюме жүктелді',
    step1: 'Мамандық',
    step2: 'Дағдылар',
    step3: 'Профиль фотосы',
    step4: 'Резюме (міндетті емес)',
    step5: 'Сізді не қызықтырады?',
    photoHint: 'Кейін профиль бөлімінде жүктей аласыз',
    finish: 'Аяқтау',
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
    heroEyebrow: 'Steppy Marketplace',
    heroDiscover: 'Бос орындарды көру',
    heroSponsored: 'Толығырақ',
    blogSectionTitle: 'Кеңестер мен мақалалар',
    blogSectionMore: 'Барлық материалдар →',
    statVacancies: 'Кatalogтағы бос орындар',
    statFreelance: 'Фриланс тапсырмалары',
    statHackathons: 'Хакатондар',
    howItWorks: 'Қалай жұмыс істейді',
    howStudent1: 'Профиль жасап, резюмені жүктеңіз',
    howStudent2: 'Стажировка, фриланс және хакатондарды іздеңіз',
    howStudent3: 'Өтініш беріп, жұмыс берушілермен сөйлесіңіз',
    howStudent4: 'Steppy әмиянына төлем алыңыз',
    howRecruiter1: 'Компанияны тіркеп, тариф таңдаңыз',
    howRecruiter2: 'Жарнама жариялаңыз (модерация 24 сағ.)',
    howRecruiter3: 'Кандидаттарды іздеп, шақыру жіберіңіз',
    howRecruiter4: 'Фриланс, хакатон және аналитиканы басқарыңыз',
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
    invalidRole: 'Рөл студент немесе рекрутер болуы керек',
    role: 'Рөл',
    roleStudent: 'Студент',
    roleRecruiter: 'Рекрутер',
    roleAdmin: 'Администратор',
    forgotPassword: 'Құпия сөзді қалпына келтіру',
    resetPassword: 'Жаңа құпия сөз',
    forgotHint: 'Email енгізіңіз — қалпына келтіру сілтемесін жібереміз.',
    forgotSubmit: 'Сілтеме жіберу',
    forgotSent: 'Есептік жазба болса, хат жіберілді.',
    resetSubmit: 'Құпия сөзді сақтау',
    resetSuccess: 'Құпия сөз жаңартылды. Жаңа құпия сөзбен кіріңіз.',
    resetInvalidToken: 'Жарамсыз немесе мерзімі өткен сілтеме.',
    newPassword: 'Жаңа құпия сөз',
    confirmPassword: 'Құпия сөзді растаңыз',
    passwordMismatch: 'Құпия сөздер сәйкес келмейді',
    forgotLink: 'Құпия сөзді ұмыттыңыз ба?',
    backToLogin: 'Кіруге оралу',
    setup2FA: 'Екі факторлы аутентификация',
    setup2FAHint: 'Аутентификаторға секретті сканерлеп, кодты енгізіңіз.',
    verify2FA: 'Растау',
    totpCode: 'Аутентификатор коды',
    totpSecret: 'Құпия кілт',
    generateSecret: 'Кілт генерациялау',
    openAuthenticator: 'Аутентификаторда ашу',
    enterTotp: '2FA кодын енгізіңіз',
    twoFactorEnabled: '2FA қосылды',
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
    goodMorning: 'Қайырлы таң',
    goodAfternoon: 'Қайырлы күн',
    goodEvening: 'Қайырлы кеш',
    profileComplete: 'Профиль толық толтырылған',
    profileProgress: 'Профиль толтырылуы',
    improveProfile: 'Жақсарту',
    activity: 'Белсенділік лентасы',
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
    applyStudentOnly: 'Тек студенттер өтінім жібере алады. Студент аккаунтымен кіріңіз.',
    applyWrongRoleHint: 'Сіз рекрутер немесе админ ретінде кірдіңіз. Өтінім үшін студент керек.',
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
    skills: 'Дағдылар',
    found: 'Табылды',
    classicPages: 'Беттермен көрсету',
    infiniteScroll: 'Шексіз прокрутка',
    tabDescription: 'Сипаттама',
    tabCompany: 'Компания',
    similar: 'Ұқсас',
    companyInfoPlaceholder: 'Компания туралы толық ақпарат жақында осында пайда болады.',
    favorite: 'Таңдаулыларға',
    unfavorite: 'Таңдаулылардан алу',
    applyModalTitle: 'Бос орынға өтінім',
    generateCoverLetter: 'AI арқылы генерациялау',
  },
  candidates: {
    title: 'Кандидаттарды іріктеу',
    forVacancy: 'жарнама бойынша',
    noCandidates: 'Кандидаттар табылмады',
    changeRequirements: 'Жарнама талаптарын өзгертіп көріңіз',
    city: 'Қала',
    experience: 'Тәжірибе',
    years: 'жыл',
    profileTitle: 'Кандидат профилі',
    invitationSent: 'Шақыру жіберілді',
    invitationError: 'Шақыру жіберу сәтсіз',
    invitationAlready: 'Шақыру бұрын жіберілген',
    profileNotFound: 'Кандидат табылмады',
    profilePartialOnly: 'Тек байланыс деректері жүктелді.',
    studentProfileBtn: 'Профильді ашу',
    vacancyMatchSubtitle: 'Жарнама талаптарына сәйкестік бойынша',
    matchLabel: 'сәйкестік',
    foundPrefix: 'Табылды:',
    skillsMore: '+{n}',
    backToJobs: 'Жарнамаларға',
    backToList: 'Тізімге қайту',
    sendInvitation: 'Шақыру жіберу',
    profileDetails: 'Кандидат туралы',
    skillsHint: 'Студент профилінен дағдылар',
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
    allStatuses: 'Барлық мәртебелер',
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
    github: 'GitHub',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
    visibilityTitle: 'Профиль бөлімдерінің көрінуі',
    visibility: {
      skills: 'Дағдылар',
      education: 'Білім',
      experience: 'Тәжірибе',
      portfolio: 'Портфолио',
      hackathons: 'Хакатондар',
      reviews: 'Пікірлер',
    },
    visibilityOption: {
      public: 'Ашық',
      private: 'Тек мен',
      recruiters_only: 'Тек жұмыс берушілер',
    },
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
    vacancyPublished: 'Жарнама каталогта көрінеді',
    companyNameRequired: 'Компания атауын енгізіңіз (1-қадам)',
    draftSaved: 'Жоба сақталды. «Модерацияға жіберу» батырмасын басыңыз.',
    draftHint: 'Жоба — каталогта көрінуі үшін модерацияға жіберіңіз.',
    pendingReviewHint: 'Модерацияда — мақұлданған соң студенттерге көрінеді.',
    submitForReview: 'Модерацияға жіберу',
    myJobsHint: 'Барлық жарнамалар, соның ішінде жобалар.',
    statusDraft: 'Жоба',
    statusPendingReview: 'Модерацияда',
    statusActive: 'Белсенді',
    statusRejected: 'Қабылданбады',
    statusNeedsRevision: 'Түзету',
    statusArchived: 'Мұрағат',
    hiring: 'Жалдау',
    tasks: 'Тапсырмалар',
    events: 'Іс-шаралар',
  },
  billing: {
    title: 'Компанияларға арналған тарифтер',
    subtitle: 'Starter, Business және Corporate — жариялау, іздеу және жалдау аналитикасы.',
    currentPlan: 'Ағымдағы тариф',
    vacancyUsage: 'Жарнамалар: {count} / {max}',
    expires: 'Мерзімі',
    demoNote: 'Демо: төлем жоқ, жазылым бірден қосылады.',
    freePrice: 'Тегін',
    perMonth: 'ай',
    perWeek: '7 күн',
    subscribeDemo: 'Pro қосу (демо)',
    alreadyPro: 'Pro белсенді',
    subscribed: 'Pro жазылымы қосылды',
    promotionTitle: 'Жарнаманы ілгерілету',
    promotionDesc: 'Жарнама каталогтың басында «Ыстық» белгісімен 7 күн көрінеді.',
    goToJobs: 'Жарнамаларыма',
    viewAnalytics: 'Аналитиканы ашу',
    hotBadge: 'Ыстық',
    standardBadge: 'Стандарт',
    promoteDemo: 'Ілгерілету (демо)',
    featuredActive: 'Ілгерілету белсенді',
    promoted: 'Жарнама ілгерілетілді',
    proRequired: 'Бұл функция Pro тарифінде.',
    limitReached: 'Тегін тарифте тек бір жарнама.',
    upgradeCta: 'Тарифті таңдау',
    planBannerFree: 'Сіз Free тарифтесіз. Pro — студент іздеу және шақырулар.',
    planBannerPro: 'Pro тарифі белсенді.',
    managePlan: 'Тарифті басқару',
    analyticsTitle: 'Жалдау аналитикасы',
    analyticsLocked: 'Аналитика Pro тарифінде.',
    statVacancies: 'Жарнамалар',
    statInvitations: 'Шақырулар',
    statApplications: 'Өтінімдер мәртебесі бойынша',
    invitationsSummary: 'Жіберілді: {sent}, қабылданды: {accepted}',
    publicationsUsage: 'Жариялаулар: {used} / {quota}',
    currentPlanActive: 'Ағымдағы тариф',
    subscriptionRequired: 'Business тарифінде және жоғарыда қолжетімді',
    verificationRequired:
      'Standard және Premium үшін компания верификациясы қажет. Профильде құжат жүктеп, админ мақұлдауын күтіңіз.',
    planLimitReached: 'Тегін жарнама лимиті толды. Basic таңдаңыз немесе жазылымды жаңартыңыз.',
    tabCurrent: 'Ағымдағы тариф',
    tabHistory: 'Төлем тарихы',
    tabPaymentMethods: 'Төлем әдістері',
    tabCompare: 'Тарифтерді салыстыру',
    historyEmpty: 'Төлем тарихы бос (демо).',
    demoCard: 'демо-карта',
    addCard: 'Карта қосу',
    checkoutTitle: 'Тарифті төлеу',
    checkoutDemo: 'Демо: ақша алынбайды, тариф бірден қосылады.',
    cardNumber: 'Карта нөмірі',
    checkoutPay: 'Төлеу',
    testModeBanner: 'Тест төлем режимі — нақты ақша алынбайды.',
    confirmTitle: 'Жазылымды растау',
    confirmSubtitle: 'Төлемге дейін тариф пен соманы тексеріңіз.',
    confirmPeriod: 'Мерзімі: төлемнен кейін 30 күн.',
    confirmProceed: 'Төлемге өту',
    payTitle: 'Төлем',
    payMethodKaspi: 'Kaspi Pay',
    payMethodCard: 'Банк картасы',
    payMethodStripe: 'Stripe (тест)',
    payMethodKaspiHint: 'Kaspi қосымшасында QR сканерлеңіз (демо).',
    payProcessing: 'Төлем өңделуде…',
    payDeclined: 'Төлем қабылданбады.',
    testCardHint: '4242… сәтті; 4000… бас тарту (тест).',
    successTitle: 'Төлем сәтті өтті',
    successSubtitle: 'Жазылым белсенді.',
    successGoDashboard: 'Жеке кабинет',
    successGoBilling: 'Биллинг',
    subscribeButton: 'Қосу',
    subscriptionStatusActive: 'Белсенді',
    subscriptionStatusExpiring: '{days} күннен кейін аяқталады',
    subscriptionStatusExpired: 'Мерзімі өткен',
    txDate: 'Күні',
    txPlan: 'Тариф',
    txAmount: 'Сома',
    txMethod: 'Әдіс',
    txStatus: 'Күйі',
    txStatusCompleted: 'Сәтті',
    txStatusPending: 'Өңделуде',
    txStatusFailed: 'Қабылданбады',
    downloadReceipt: 'Чек жүктеу',
    paymentMethodsHint: 'Төлем әдісі жазылым кезінде таңдалады.',
    planNames: {
      free: 'Free',
      starter: 'Starter',
      business: 'Business',
      corporate: 'Corporate',
      pro: 'Pro (legacy)',
    },
    planDescriptions: {
      free: 'Бір базалық жарнама',
      starter: 'Айына 3 standard жариялау',
      business: '10 жариялау, кеңейтілген іздеу',
      corporate: 'Жеке корпоративтік пакет',
      pro: 'Толық қол жеткізу',
    },
    feature: {
      post_one_vacancy: '1 белсенді жарнама',
      view_applications: 'Өтінімдерді көру',
      unlimited_vacancies: 'Шектеусіз жарнамалар',
      student_search: 'Студент іздеу',
      invitations: 'Кандидаттарға шақыру',
      matching: 'Жарнама бойынша сәйкестік',
      analytics: 'Негізгі аналитика',
      publication_quota: 'Жариялау квотасы',
      full_analytics: 'Толық аналитика',
      unlimited_invitations: 'Шектеусіз шақырулар',
      '3_standard_posts': 'Айына 3 standard жариялау',
      basic_search: 'Негізгі іздеу',
      email_notifications: 'Email хабарландырулар',
      advanced_search: 'Кеңейтілген іздеу',
      '50_invitations': 'Айына 50 шақыру',
      unlimited_posts: 'Шектеусіз жариялаулар',
      dedicated_manager: 'Жеке менеджер',
    },
  },
  sidebar: {
    dashboard: 'Шолу', wallet: 'Әмиян', aiAssistant: 'AI', messages: 'Хабарламалар',
    applications: 'Өтінімдер', invitations: 'Шақырулар', profile: 'Профиль', notifications: 'Хабарландырулар',
    myFreelance: 'Тапсырмалар', billing: 'Тарифтер', promotion: 'Жарнама', companyProfile: 'Компания', moderationQueue: 'Кезек',
    disputes: 'Даулар', complaints: 'Шағымдар', verifications: 'Верификация', staffTasks: 'Тапсырмалар',
    settings: 'Баптаулар', users: 'Пайдаланушылар', finances: 'Қаржы', audit: 'Аудит', search: 'Іздеу',
  },
  wallet: {
    title: 'Steppy әмияны', balance: 'Баланс', withdraw: 'Шығару', amount: 'Сома (₸)',
    cardLast4: 'Картаның 4 цифры', minWithdraw: 'Мин. 5 000 ₸', submitWithdraw: 'Жіберу',
    transactions: 'Операциялар', noTransactions: 'Жоқ', withdrawSubmitted: 'Қабылданды',
  },
  ai: {
    title: 'AI көмекші', subtitle: 'Cover letter, резюме', tabChat: 'Чат', tabCover: 'Cover letter',
    tabResume: 'Резюме', tabInterview: 'Сұхбат', context: 'Контекст', message: 'Сұрақ',
    vacancy: 'Бос орын', company: 'Компания', generate: 'Генерация', result: 'Нәтиже',
    disabled: 'AI өшірілген', profileCompletion: 'Профиль', missing: 'Жетіспейді',
  },
  messages: {
    title: 'Хабарламалар', noConversations: 'Жоқ', conversation: 'Диалог', placeholder: 'Хабарлама…',
    send: 'Жіберу', selectConversation: 'Диалог таңдаңыз',
  },
  notifications: {
    title: 'Хабарландырулар', empty: 'Жоқ', settings: 'Баптаулар', markRead: 'Оқу', saved: 'Сақталды',
    settingsTitle: 'Хабарландыру баптаулары', channels: 'Арналар', type: 'Түрі', inApp: 'Қосымша', email: 'Email', push: 'Push',
    settingsSubtitle: 'Әр оқиға түрі бойынша хабарландыру арналарын таңдаңыз.',
    pushHint: 'Браузер push (демо: VAPID қажет).',
    pushEnable: 'Push қосу', pushEnabled: 'Push қосылған', pushDenied: 'Хабарландыруға рұқсат жоқ',
    pushUnsupported: 'Браузер push қолдамайды', backToList: 'Хабарландырулар тізіміне',
    types: {
      application_status: 'Өтінім', new_message: 'Хабарлама', vacancy_approved: 'Мақұл',
      vacancy_rejected: 'Қабылданбады', withdrawal_pending: 'Шығару', freelance_update: 'Фриланс',
    },
  },
  moderator: {
    title: 'Модератор', pendingVacancies: 'Жарнамалар', pendingHackathons: 'Хакатондар',
    pendingFreelance: 'Фриланс', openComplaints: 'Шағымдар',
    reviewQueue: 'Кезек', vacancyQueue: 'Жарнамалар', hackathonQueue: 'Хакатондар', freelanceQueue: 'Фриланс',
    queueEmpty: 'Бос', complaintsTitle: 'Шағымдар', noComplaints: 'Жоқ',
    complaintUpheld: 'Растау', complaintDismiss: 'Қабылдамау', complaintEscalate: 'Админге',
    verificationsTitle: 'Верификация', escalateToAdmin: 'Эскалация', disputeEscalated: 'Жіберілді',
    escalateDefault: 'Админ шешімі', noDisputes: 'Жоқ',
    approve: 'Мақұлдау', reject: 'Қабылдамау', revision: 'Түзету', comment: 'Комментарий', reviewed: 'Сақталды',
    disputesTitle: 'Даулар', disputesHint: 'ID енгізіңіз', resolveDispute: 'Шешу', disputeId: 'ID',
    resolution: 'Шешім', favorStudent: 'Студентке', submitResolution: 'Сақтау', disputeResolved: 'Жабылды',
  },
  admin: {
    title: 'Админ', activeStudents: 'Студенттер', activeRecruiters: 'Рекрутерлер', activeVacancies: 'Жарнамалар',
    activeFreelance: 'Фриланс', monthlyRevenue: 'Табыс', usersTitle: 'Пайдаланушылар', searchUsers: 'Іздеу',
    userUpdated: 'Жаңартылды', blocked: 'бұғат', block: 'Бұғат', unblock: 'Ашу', financesTitle: 'Қаржы',
    financesSubtitle: 'Рекрутер төлемдері, эскроу және студент шығарулары.',
    escrowHeld: 'Эскроу', pendingWithdrawals: 'Шығару', noWithdrawals: 'Жоқ', approve: 'Мақұл', reject: 'Қабылдама',
    withdrawalProcessed: 'Өңделді', tabPayments: 'Төлемдер', tabWithdrawals: 'Шығару', filterPending: 'Күтуде',
    filterAll: 'Барлығы', transactionsTitle: 'Төлем сессиялары', transactionsEmpty: 'Төлем жоқ',
    revenueBreakdown: 'Айлық табыс', revenuePublications: 'Жарнамалар', revenueSubscriptions: 'Жазылым',
    revenueFreelance: 'Фриланс', revenueHackathons: 'Хакатон', statMonthlyRevenue: 'Табыс',
    statPendingWithdrawals: 'Шығару күтуде', statPendingPayments: 'Төлем өңделуде',
    statCompletedMonth: 'Айдағы сәтті төлем', colDate: 'Күні', colRecruiter: 'Рекрутер', colPurpose: 'Мақсат',
    colStatus: 'Күйі', colAmount: 'Сома', colMethod: 'Әдіс', purposeSubscription: 'Жазылым',
    purposeOther: 'Басқа', withdrawalStatusPending: 'Күтуде', withdrawalStatusCompleted: 'Орындалды',
    withdrawalStatusRejected: 'Қабылданбады', auditTitle: 'Аудит', auditEmpty: 'Жоқ', loadMore: 'Тағы',
    tariffsTitle: 'Тарифтер', tariffsHint: 'Платформа тарифтерінің анықтамасы.', verificationsTitle: 'Компания верификациясы',
    staffTasksTitle: 'Тапсырмалар', settingsTitle: 'Баптаулар', resetPassword: 'Құпиясөз',
    grantSubscription: 'Жазылым', taskResolved: 'Орындалды', settingsSaved: 'Сақталды',
    noStaffTasks: 'Жоқ',
    staffTasksHint: 'Модератор эскалациялары.',
    taskResolution: 'Шешім', resolveTask: 'Шешу',
    settingsPlatform: 'Платформа', settingsName: 'Атау', settingsEmail: 'Email',
    settingsCommission: 'Комиссия (%)', settingsAutoPublish: 'Автожариялау',
    revenueChart: 'Табыс', verificationReviewed: 'Сақталды', noVerifications: 'Жоқ', recruiterId: 'ID',
  },
  wizard: {
    postJob: 'Жарнама', step1: 'Негізгі', step2: 'Сипаттама', step3: 'Локация', step4: 'Деңгей', step5: 'Қарау',
    next: 'Келесі', publish: 'Модерацияға', aiImprove: 'AI', tierHint: 'Квота', pendingReviewNote: '24 сағ.',
    pendingReview: 'Жіберілді',
  },
  recommendations: {
    title: 'Ұсынылған бос орындар',
    subtitle: 'Профиль мен дағдыларға сәйкес',
    noRecommendations: 'Ұсыныстар жоқ',
    noRecommendationsDesc: 'Профильді толтырыңыз',
  },
  reviews: {
    title: 'Стажировка пікірлері',
    subtitle: 'Студенттердің нақты пікірлері',
    empty: 'Пікірлер әлі жоқ.',
    browseJobs: 'Бос орындарды көру',
  },
  pagination: {
    prev: 'Артқа',
    next: 'Алға',
    page: 'Бет',
  },
  hackathonWorkspace: {
    title: 'Алаң', subtitle: 'Шешім', status: 'Мәртебе', artifactKey: 'Файл', submit: 'Жіберу', submitted: 'Жіберілді',
  },
  hackathonTeam: {
    title: 'Команда', name: 'Атау', create: 'Жасау', created: 'Жасалды', inviteCode: 'Код',
  },
  hackathonJudging: {
    title: 'Бағалау', leaderboard: 'Кесте', noResults: 'Жоқ', internship: 'Стажировка', publish: 'Жариялау', published: 'Жарияланды',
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
  if (typeof value === 'string') return value
  if (locale !== 'ru') {
    const ruValue = getByPath(messages.ru as Record<string, unknown>, key)
    if (typeof ruValue === 'string') return ruValue
  }
  return key
}
