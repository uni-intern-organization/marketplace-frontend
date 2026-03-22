import type { CreateVacancyRequest } from '../types/vacancy'
import type { UpdateStudentProfileRequest } from '../types/profile'

/**
 * 2–3 примера резюме (профили студентов) для заполнения профиля или демо.
 * Использование: при регистрации студента можно подставить эти данные в форму профиля.
 */
export const seedResumes: UpdateStudentProfileRequest[] = [
  {
    full_name: 'Айгүл Нұрланқызы',
    phone: '+7 777 123 45 67',
    bio: 'Студентка 4 курса Назарбаев Университета, специальность «Компьютерные науки». Интересуюсь backend-разработкой и машинным обучением. Участвовала в хакатонах, есть опыт коммерческой разработки на Python.',
    skills: 'Python, SQL, Django, Git, Docker, машинное обучение',
    education: 'Назарбаев Университет, бакалавр Computer Science (2022–2026)',
    experience_years: 1,
    location: 'Астана',
    availability: 'hybrid',
  },
  {
    full_name: 'Дмитрий Петров',
    phone: '+7 705 987 65 43',
    bio: 'Фронтенд-разработчик, 3 курс КБТУ. Пишу на React и TypeScript, верстаю по макетам. Хочу пройти стажировку в продуктовой компании и поработать в команде над реальным проектом.',
    skills: 'JavaScript, TypeScript, React, HTML, CSS, Figma',
    education: 'КБТУ, бакалавр Информационные системы (2023–2027)',
    experience_years: 0,
    location: 'Алматы',
    availability: 'remote',
  },
  {
    full_name: 'Меруерт Касымова',
    phone: '+7 701 234 56 78',
    bio: 'Студентка магистратуры по Data Science. Опыт в аналитике данных и визуализации. Ищу стажировку в области аналитики или data engineering.',
    skills: 'Python, Pandas, SQL, Tableau, Excel, статистика',
    education: 'КИМЭП, магистр Data Science (2024–2026); бакалавр Экономика, КазНУ (2019–2023)',
    experience_years: 2,
    location: 'Алматы',
    availability: 'onsite',
  },
]

/**
 * 2–3 примера вакансий для создания через API или демо.
 * Использование: отправить через vacanciesApi.create() от имени рекрутера.
 */
export const seedVacancies: CreateVacancyRequest[] = [
  {
    title: 'Стажёр Backend (Python)',
    description: `Ищем стажёра в команду разработки сервисов.

Что предстоит:
• Разработка и поддержка API на Python (Django/FastAPI)
• Работа с БД (PostgreSQL), миграции, оптимизация запросов
• Участие в код-ревью и планировании спринтов

Условия: гибридный формат (офис в Астане 2–3 дня в неделю), гибкий график под учёбу.`,
    required_skills: 'Python, SQL, Git, основы REST API',
    location: 'Астана',
    employment_type: 'hybrid',
    min_experience_years: 0,
  },
  {
    title: 'Стажёр Frontend (React)',
    description: `Присоединяйся к команде продукта как frontend-стажёр.

Задачи:
• Верстка и реализация UI по макетам (Figma)
• Разработка компонентов на React + TypeScript
• Интеграция с backend API, тестирование

Ожидаем: знание React, базовый TypeScript/JavaScript, понимание вёрстки. Опыт с state management и тестами будет плюсом.`,
    required_skills: 'React, TypeScript, JavaScript, HTML, CSS',
    location: 'Алматы',
    employment_type: 'remote',
    min_experience_years: 0,
  },
  {
    title: 'Стажёр Data Analyst',
    description: `Стажировка в отделе аналитики.

Чем займёшься:
• Подготовка отчётов и дашбордов по продуктовым и бизнес-метрикам
• Работа с данными в SQL и Python (Pandas)
• Визуализация в Tableau / Power BI или аналогах

Требования: уверенный Excel, базовый SQL и Python, интерес к данным и продукту.`,
    required_skills: 'SQL, Python, Excel, визуализация данных',
    location: 'Алматы',
    employment_type: 'hybrid',
    min_experience_years: 0,
  },
]
