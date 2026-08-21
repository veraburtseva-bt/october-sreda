const octoberSredaPublish = {
  updatedAt: '2026-08-21',
  decision:
    'Хостинг — Vercel. Имя для Марка — october.bt-comfort.ru. Без show. Без www: там сайт Бюро',
  customerUrl: 'https://october.bt-comfort.ru/',
  serviceUrl: 'https://october-sreda.vercel.app/',
  github: {
    account: 'veraburtseva-bt',
    repo: 'october-sreda',
    visibility: 'private',
    localFolder: 'C:\\Users\\burtseva-v\\.claude\\projects\\october-sreda'
  },
  firstTimeGoal:
    'Сначала страница появляется на служебном адресе Vercel. Потом IT добавляет имя october.bt-comfort.ru. Марку отдаём только второе',
  doNot: [
    'Не вешать эту страницу на www.bt-comfort.ru и на корень bt-comfort.ru',
    'Не использовать october.show.bt-comfort.ru',
    'Не менять A-запись @ / www',
    'Не делать wildcard *.bt-comfort.ru',
    'Не переносить всю зону DNS на Vercel',
    'Не слать Марку *.vercel.app и preview-ссылку с длинным хвостом'
  ],
  veraSteps: [
    {
      id: 'github-repo',
      title: 'Создать репозиторий',
      items: [
        'Открыть https://github.com/new, войти как veraburtseva-bt',
        'Имя: october-sreda. Private. Без README, gitignore и license',
        'Create repository'
      ]
    },
    {
      id: 'github-push',
      title: 'Залить папку через GitHub Desktop',
      items: [
        'File → Add local repository → папка october-sreda',
        'Если спросит создать репозиторий — да',
        'Publish: имя october-sreda, аккаунт veraburtseva-bt, Keep this code private',
        'Commit и Push. На GitHub должны быть index.html, app.js, styles.css, data/, assets/'
      ]
    },
    {
      id: 'vercel',
      title: 'Выложить на Vercel',
      items: [
        'https://vercel.com/login → Continue with GitHub',
        'Add New → Project → Import october-sreda',
        'Framework Preset: Other. Root не менять. Build не нужен. Deploy',
        'Проверить служебный адрес с телефона вне офисного Wi-Fi',
        'Если серый экран Log in: Settings → Deployment Protection — прод открыт без логина'
      ]
    },
    {
      id: 'dns-it',
      title: 'Попросить IT одну DNS-запись',
      items: [
        'Зона bt-comfort.ru живёт на srv-dc-1.hvac.spb.ru, не в панели регистратора',
        'Письмо — поле itRequest ниже. Одна CNAME october, не www и не show'
      ]
    },
    {
      id: 'vercel-domain',
      title: 'Когда IT скажет, что запись есть',
      items: [
        'Написать в чат Cursor',
        'В проекте Vercel: Settings → Domains → Add → october.bt-comfort.ru',
        'Дождаться Valid / SSL',
        'Марку слать только https://october.bt-comfort.ru/'
      ]
    }
  ],
  itRequest: {
    to: 'IT / администратор DNS зоны bt-comfort.ru',
    subject: 'Просьба добавить поддомен october.bt-comfort.ru, не трогая основной сайт',
    body: [
      'Нужен поддомен для одной клиентской страницы Бюро. Основной сайт bt-comfort.ru и www не менять.',
      '',
      'Добавить в зоне bt-comfort.ru одну запись:',
      '',
      'Тип: CNAME',
      'Имя / хост: october',
      'Значение: cname.vercel-dns.com',
      'TTL: 3600',
      '',
      'Если панель требует точку в конце значения — оставить как cname.vercel-dns.com.',
      'Если Vercel после привязки покажет другой target (вида xxxx.vercel-dns-017.com) — пришлём уточнение.',
      '',
      'Не делать: не менять A-запись @ / bt-comfort.ru, не менять www, не добавлять show, не делать *.bt-comfort.ru, не делегировать всю зону на другие NS.'
    ].join('\n')
  }
};
