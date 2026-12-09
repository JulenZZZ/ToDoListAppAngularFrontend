/**
 * All the texts of the app. English is the reference: Spanish and Polish must have the same keys,
 * so a missing translation is a build error.
 */
const en = {
  app: {
    name: 'To Do List App',
    offline: 'You are offline. Changes will fail until the connection is back.',
    updateReady: 'A new version of the app is ready.',
    reload: 'Reload',
    slowServer: 'Waking up the server… The first request after a quiet period can take up to 45 seconds.',
    close: 'Close'
  },
  titles: {
    home: 'ToDoListApp',
    login: 'Log in',
    register: 'Sign up',
    tasks: 'My tasks',
    profile: 'Profile',
    analytics: 'Analytics',
    settings: 'Settings',
    help: 'Help',
    forgotPassword: 'Forgot password',
    resetPassword: 'New password',
    verifyEmail: 'Verify email'
  },
  nav: {
    openMenu: 'Open menu',
    tasks: 'Tasks',
    analytics: 'Analytics',
    settings: 'Settings',
    help: 'Help',
    profile: 'Profile',
    accountMenu: 'Account menu',
    logIn: 'Log in',
    signUp: 'Sign up',
    logOut: 'Log out',
    language: 'Language',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    demo: 'Demo'
  },
  errors: {
    unreachable: 'Cannot reach the server. Check your connection and try again.',
    loadTasks: 'Could not load your tasks.',
    createTask: 'Could not create the task.',
    saveTask: 'Could not save the task.',
    deleteTask: 'Could not delete the task.',
    moveTask: 'Could not move the task.',
    saveOrder: 'Could not save the new order.',
    logIn: 'Could not log in. Please try again later.',
    register: 'Could not create the account. Please try again.',
    tooManyAttempts: 'Too many attempts. Wait a minute and try again.',
    lockedOut: 'Too many wrong passwords. The account is locked for 5 minutes.',
    sessionExpired: 'Your session has ended. Log in again.',
    demo: 'Could not start the demo. Please try again.',
    loadLabels: 'Could not load your labels.',
    saveLabel: 'Could not save the label.',
    deleteLabel: 'Could not delete the label.',
    duplicateLabel: 'You already have a label with that name.',
    tooManyLabels: 'You have reached the limit of 50 labels.',
    saveSubtask: 'Could not save the subtask.',
    loadStats: 'Could not load your progress.'
  },
  landing: {
    heading: 'Your Free & Smart Task Manager',
    intro: 'Organize your life effortlessly. Our free task manager helps you stay productive, focused and in control—anytime, anywhere.',
    getStarted: 'Get Started',
    ctaHeading: 'Ready to get organized?',
    ctaText: 'Sign up now and start managing your tasks better, for free.',
    by: 'by',
    features: [
      { title: '100% Free', description: 'No subscriptions, no ads. Manage your tasks without limits or fees.' },
      { title: 'Fast & Simple', description: 'Clean interface and intuitive design. Add, edit, or complete tasks in seconds.' },
      { title: 'Due dates & your order', description: 'Set due dates, spot what is overdue at a glance and drag tasks into the order that suits you.' },
      { title: 'Priorities & labels', description: 'Mark what matters most, sort tasks with your own colored labels and filter by either.' },
      { title: 'Subtasks & repeats', description: 'Split a task into steps with a progress bar, and make tasks repeat every day, weekday, week, month or year.' },
      { title: 'Progress & streaks', description: 'See how many tasks you complete each week and keep your streak of days in a row going.' },
      { title: 'Cloud Synced', description: 'Your tasks are safe and accessible from any device, anytime.' },
      { title: 'Secure', description: 'Sessions in secure cookies that renew themselves, accounts locked after repeated wrong passwords, and password recovery by email.' },
      { title: 'Your data, your call', description: 'Download everything stored about you, or delete your account and tasks whenever you want.' },
      { title: 'Three languages', description: 'Use it in English, Spanish or Polish. It follows your browser language by default.' },
      { title: 'Dark Mode', description: 'Enjoy a modern look with light or dark themes, your choice.' },
      { title: 'Installable', description: 'Install it on your phone or computer and open it even without a connection.' }
    ],
    logIn: 'Log in',
    openTasks: 'Open my tasks',
    featuresHeading: 'Everything you need, nothing you don\'t',
    tryDemo: 'Try the demo'
  },
  auth: {
    loginTitle: 'Login',
    registerTitle: 'Register',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    nameRequired: 'Introduce your name.',
    emailRequired: 'Introduce an email.',
    emailInvalid: 'Incorrect email format.',
    passwordRequired: 'Introduce a password.',
    passwordLength: 'Must be at least 6 characters long.',
    passwordPattern: 'Must include uppercase, lowercase, number and symbol (like @, #, !...).',
    logIn: 'Login',
    loggingIn: 'Logging in…',
    register: 'Register',
    registering: 'Creating account…',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    haveAccount: 'Already have an account?',
    logInLink: 'Log in',
    loggedIn: 'Logged in successfully. Welcome back!',
    wrongCredentials: 'Incorrect email or password.',
    registered: 'Account created. Welcome!',
    forgotPassword: 'Forgot your password?',
    registeredVerify: 'Account created. We have sent you an email to verify your address.',
    tryDemo: 'Try the demo',
    demoHint: 'No sign-up: you get sample tasks to play with. Everything is deleted after 24 hours.',
    or: 'or',
    demoStarted: 'Demo started. The demo and its tasks are deleted after 24 hours.',
    startingDemo: 'Preparing your demo…'
  },
  tasks: {
    searchLabel: 'Search tasks',
    clearSearch: 'Clear search',
    matches: (shown: number, total: number) => `${shown} of ${total} tasks`,
    searchHintBefore: 'Press',
    searchHintAfter: 'to search',
    pending: 'Pending Tasks',
    completed: 'Completed Tasks',
    loading: 'Loading tasks…',
    noPendingMatch: (query: string) => `No pending tasks match "${query}".`,
    noPending: 'No pending tasks. Add one below.',
    noCompletedMatch: (query: string) => `No completed tasks match "${query}".`,
    noCompleted: 'No completed tasks yet.',
    newTitle: 'New Task Title',
    newTitlePlaceholder: 'Write task title...',
    newDescription: 'New Task Description',
    newDescriptionPlaceholder: 'Write task description...',
    dueDate: 'Due date',
    optional: 'Optional',
    clearDueDate: 'Clear due date',
    invalidDate: 'Use a valid date.',
    add: 'Add task',
    edit: (title: string) => `Edit ${title}`,
    delete: (title: string) => `Delete ${title}`,
    deleted: (title: string) => `"${title}" deleted`,
    undo: 'Undo',
    sortBy: 'Sort pending tasks by',
    sortDueDate: 'Due date',
    sortCustom: 'My order',
    dragHandle: (title: string) => `Drag ${title}`,
    dragHint: 'Drag tasks to reorder them or between columns to complete them.',
    reorderHint: 'Choose "My order" to reorder pending tasks.',
    movedToCompleted: (title: string) => `"${title}" completed`,
    movedToPending: (title: string) => `"${title}" is pending again`,
    markDone: (title: string) => `Mark ${title} as completed`,
    markPending: (title: string) => `Mark ${title} as pending`,
    filter: 'Filter',
    filterActive: (count: number) => `Filter, ${count} active`,
    filterPriority: 'Priority',
    filterLabels: 'Labels',
    clearFilters: 'Clear filters',
    manageLabels: 'Manage labels',
    noLabelsYet: 'No labels yet. Create them from "Manage labels".',
    noPendingFiltered: 'No pending tasks match the filters.',
    noCompletedFiltered: 'No completed tasks match the filters.',
    priorityChip: { 1: 'Low priority', 2: 'Medium priority', 3: 'High priority' } as Record<1 | 2 | 3, string>,
    checklist: (done: number, total: number) => `Subtasks: ${done} of ${total} done`,
    repeats: 'Repeats',
    repeatChip: { 1: 'Daily', 2: 'Weekdays', 3: 'Weekly', 4: 'Monthly', 5: 'Yearly' } as Record<1 | 2 | 3 | 4 | 5, string>,
    nextOccurrence: (title: string, date: string) => `"${title}" done. Next time: ${date}`
  },
  editDialog: {
    title: 'Edit Task',
    taskTitle: 'Title',
    titleRequired: 'Introduce a title.',
    description: 'Description',
    noDueDate: 'No due date',
    removeDueDate: 'Remove due date',
    completed: 'Completed',
    cancel: 'Cancel',
    save: 'Save',
    saving: 'Saving…',
    priority: 'Priority',
    priorities: { none: 'None', low: 'Low', medium: 'Medium', high: 'High' },
    labels: 'Labels',
    noLabels: 'You have no labels yet.',
    manageLabels: 'Manage labels',
    checklist: 'Subtasks',
    addItem: 'Add subtask',
    newItem: 'New subtask',
    itemTitle: (n: number) => `Subtask ${n}`,
    itemDone: (n: number) => `Subtask ${n} done`,
    removeItem: (title: string) => `Remove ${title}`,
    reorderItem: 'Drag to reorder, or press Alt+Up/Down in its field',
    checklistFull: 'A task can have up to 50 subtasks.',
    repeat: 'Repeat',
    recurrences: {
      none: 'Does not repeat',
      daily: 'Every day',
      weekdays: 'Every weekday (Mon–Fri)',
      weekly: 'Every week',
      monthly: 'Every month',
      yearly: 'Every year'
    },
    repeatHint: 'When you complete it, it comes back on its next date.'
  },
  labels: {
    title: 'Labels',
    intro: 'Group your tasks with your own labels, then filter by them.',
    name: 'Name',
    nameRequired: 'Give the label a name.',
    color: 'Color',
    colors: {
      red: 'Red',
      orange: 'Orange',
      yellow: 'Yellow',
      green: 'Green',
      teal: 'Teal',
      blue: 'Blue',
      purple: 'Purple',
      pink: 'Pink',
      gray: 'Gray'
    },
    add: 'Add label',
    newLabel: 'New label',
    empty: 'No labels yet. Add your first one below.',
    edit: (name: string) => `Edit ${name}`,
    delete: (name: string) => `Delete ${name}`,
    confirmDelete: (name: string) => `Delete "${name}"? Your tasks stay, without this label.`,
    deleted: (name: string) => `Label "${name}" deleted`,
    save: 'Save',
    cancel: 'Cancel',
    done: 'Done'
  },
  /** The demo's sample content, exactly as the API creates it (DemoService): shown in the user's language. */
  demo: {
    labels: { personal: 'Personal', work: 'Work', errands: 'Errands' },
    tasks: {
      passport: { title: 'Renew passport', description: 'Book an appointment at the office' },
      fruit: { title: 'Buy fruit', description: 'Apples, bananas and oranges' },
      presentation: { title: 'Prepare the presentation', description: 'Slides for Thursday' },
      grandma: { title: 'Call grandma', description: '' },
      rent: { title: 'Pay rent', description: '' }
    },
    subtasks: { outline: 'Write the outline', slides: 'Make the slides', rehearse: 'Rehearse' }
  },
  due: {
    overdue: (date: string) => `Overdue · ${date}`,
    today: 'Due today',
    tomorrow: 'Due tomorrow',
    on: (date: string) => `Due ${date}`
  },
  profile: {
    title: 'Profile',
    loading: 'Loading your profile…',
    account: 'Account',
    name: 'Name',
    email: 'Email',
    save: 'Save',
    nameSaved: 'Name updated.',
    verified: 'Verified',
    notVerified: 'Not verified',
    sendVerification: 'Send verification email',
    verificationSent: 'Email sent. Check your inbox.',
    password: 'Password',
    currentPassword: 'Current password',
    newPassword: 'New password',
    changePassword: 'Change password',
    passwordChanged: 'Password changed. Your other devices have been logged out.',
    sessionNote: 'Your session renews itself while you use the app and ends after 14 days without use.',
    data: 'Your data',
    exportText: 'Download everything stored about you (account and tasks) as a JSON file.',
    export: 'Download my data',
    dangerTitle: 'Delete account',
    deleteText: 'Deletes your account and all your tasks for good.',
    delete: 'Delete account',
    saveError: 'Could not save the changes.',
    exportError: 'Could not download your data.',
    settings: 'Settings',
    logOut: 'Log out',
    demoTitle: 'Demo account',
    demoText: 'This account and its tasks are deleted 24 hours after you started the demo.',
    createAccount: 'Create my own account'
  },
  recovery: {
    forgotTitle: 'Reset your password',
    forgotIntro: 'Enter your account email and we will send you a link to choose a new password.',
    send: 'Send link',
    sending: 'Sending…',
    sent: 'If an account uses that email, a link is on its way. Check your inbox and spam folder; it is valid for 3 hours.',
    unavailable: 'Password recovery by email is not available yet. Contact the author to recover your account.',
    backToLogin: 'Back to log in',
    resetTitle: 'Choose a new password',
    newPassword: 'New password',
    confirmPassword: 'Repeat the password',
    mismatch: 'The passwords do not match.',
    save: 'Save password',
    saving: 'Saving…',
    resetDone: 'Password changed. Log in with your new password.',
    invalidLink: 'This link is invalid or has expired. Ask for a new one.',
    requestNew: 'Ask for a new link',
    verifyTitle: 'Verify your email',
    verifying: 'Verifying your email…',
    verified: 'Your email is verified. Thank you!',
    goToTasks: 'Go to my tasks',
    goHome: 'Go to the home page'
  },
  deleteDialog: {
    title: 'Delete your account?',
    text: 'Your account and all your tasks will be deleted permanently. Enter your password to confirm.',
    password: 'Password',
    cancel: 'Cancel',
    confirm: 'Delete forever',
    deleting: 'Deleting…',
    wrongPassword: 'Incorrect password.',
    deleted: 'Your account has been deleted.',
    demoText: 'The demo and its tasks will be deleted now.'
  },
  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    darkMode: 'Dark mode',
    followingSystem: 'Following your system setting.',
    savedOnDevice: 'Saved on this device.',
    useSystem: 'Use system setting',
    language: 'Language'
  },
  analytics: {
    title: 'Analytics',
    loading: 'Loading tasks',
    emptyBefore: 'No tasks yet.',
    emptyLink: 'Add your first task',
    emptyAfter: 'to see your progress.',
    total: 'Total tasks',
    pending: 'Pending',
    completed: 'Completed',
    overdue: 'Overdue',
    dueToday: 'Due today',
    completion: 'Completion',
    completedTasks: 'Completed tasks',
    done: (percent: string) => `${percent} of your tasks are done.`,
    progress: 'History',
    streak: 'Days in a row',
    bestStreak: 'Best streak (days)',
    thisWeek: 'This week',
    allTime: 'Completed so far',
    perWeek: 'Completed per week',
    week: 'Week',
    weekBar: (date: string, count: number) => `Week of ${date}: ${count} completed`,
    noHistory: 'Complete a task to start your weekly chart and your streak.',
    untracked: 'Tasks completed before this chart existed are not counted in it.'
  },
  help: {
    title: 'Help',
    contactBefore: 'Something else? Contact the author at',
    questions: [
      {
        question: 'How do I add a task?',
        answer: 'Open Tasks, write a title (and an optional description and due date) in the bar at the bottom and press Enter or the add button.'
      },
      {
        question: 'How do I complete or edit a task?',
        answer: 'Press the pencil on a task, change what you need, tick "Completed" and save. You can also drag a task to the Completed column.'
      },
      {
        question: 'How do I set a due date?',
        answer: 'Pick a date in the "Due date" field when you add a task, or later in the edit dialog (the cross removes it). Overdue tasks are marked in red, and Analytics shows how many are overdue or due today.'
      },
      {
        question: 'How do I reorder my tasks?',
        answer: 'Pending tasks are sorted by due date. Choose "My order" above the list to drag them into the order you want; it is saved in your account.'
      },
      {
        question: 'How do I use priorities and labels?',
        answer: 'Press the pencil on a task and choose a priority (low, medium or high) and its labels. Create, rename, recolor or delete labels with "Manage labels". Use "Filter" above your tasks to show only some priorities or labels.'
      },
      {
        question: 'How do I add subtasks?',
        answer: 'In the edit dialog, press "Add subtask" for each step. Drag them, or use Alt + arrow keys, to reorder them. On the card, open the progress bar to tick them off.'
      },
      {
        question: 'How do I make a task repeat?',
        answer: 'In the edit dialog, choose how often in "Repeat": every day, on weekdays, every week, month or year. When you complete it, it stays pending and moves to its next date, with its subtasks unticked; "Undo" puts it back.'
      },
      {
        question: 'How is my streak counted?',
        answer: 'Analytics counts the days in a row on which you completed at least one task, and shows how many you completed each week. Today does not break your streak until it is over.'
      },
      {
        question: 'How do I delete a task?',
        answer: 'Press the bin on the task. You have 5 seconds to press "Undo" in the message at the bottom to get it back.'
      },
      {
        question: 'How do I find a task?',
        answer: 'Type in the search box above your tasks, or press "/" to jump to it. It matches titles, descriptions and subtasks, ignoring accents and capitals. Press Escape to clear it.'
      },
      {
        question: 'Can I install the app?',
        answer: 'Yes. In Chrome or Edge use "Install app" in the address bar or menu; on iPhone use Share › Add to Home Screen. It opens even without a connection, but changes need one.'
      },
      {
        question: 'Why was I logged out?',
        answer: 'Your session renews itself while you use the app. It ends when you log out, when your password changes, or after 14 days without using the app. Your tasks are saved.'
      },
      {
        question: 'What password can I use?',
        answer: 'At least 6 characters, with an uppercase letter, a lowercase letter, a number and a symbol.'
      },
      {
        question: 'How do I change the language or switch to dark mode?',
        answer: 'Use the buttons in the top bar or the options in Settings. By default the app follows your browser language and system theme.'
      },
      {
        question: 'I forgot my password. What do I do?',
        answer: 'Press "Forgot your password?" on the login page and enter your email. You will get a link, valid for 3 hours, to choose a new one. After 5 wrong passwords in a row the account locks for 5 minutes.'
      },
      {
        question: 'How do I download or delete my data?',
        answer: 'Open Profile from the account menu. "Download my data" saves your account, tasks, labels and completion history as a JSON file; "Delete account" removes everything after asking for your password.'
      },
      {
        question: 'Why does the app sometimes take a while to start?',
        answer: 'The server sleeps when nobody is using it. The first request after a quiet period can take up to 45 seconds while it wakes up; after that it answers quickly.'
      },
      {
        question: 'Can I try the app without signing up?',
        answer: 'Yes. Press "Try the demo" on the home or login page. You get your own demo account with sample tasks; it is deleted after 24 hours.'
      }
    ]
  }
};

export type Translations = typeof en;

const es: Translations = {
  app: {
    name: 'To Do List App',
    offline: 'Sin conexión. Los cambios fallarán hasta que vuelva la conexión.',
    updateReady: 'Hay una nueva versión de la app.',
    reload: 'Recargar',
    slowServer: 'Despertando el servidor… La primera petición tras un rato sin uso puede tardar hasta 45 segundos.',
    close: 'Cerrar'
  },
  titles: {
    home: 'ToDoListApp',
    login: 'Iniciar sesión',
    register: 'Crear cuenta',
    tasks: 'Mis tareas',
    profile: 'Perfil',
    analytics: 'Estadísticas',
    settings: 'Ajustes',
    help: 'Ayuda',
    forgotPassword: 'Recuperar contraseña',
    resetPassword: 'Nueva contraseña',
    verifyEmail: 'Verificar correo'
  },
  nav: {
    openMenu: 'Abrir menú',
    tasks: 'Tareas',
    analytics: 'Estadísticas',
    settings: 'Ajustes',
    help: 'Ayuda',
    profile: 'Perfil',
    accountMenu: 'Menú de la cuenta',
    logIn: 'Iniciar sesión',
    signUp: 'Crear cuenta',
    logOut: 'Cerrar sesión',
    language: 'Idioma',
    lightMode: 'Modo claro',
    darkMode: 'Modo oscuro',
    switchToLight: 'Cambiar a modo claro',
    switchToDark: 'Cambiar a modo oscuro',
    demo: 'Demo'
  },
  errors: {
    unreachable: 'No se puede conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.',
    loadTasks: 'No se han podido cargar tus tareas.',
    createTask: 'No se ha podido crear la tarea.',
    saveTask: 'No se ha podido guardar la tarea.',
    deleteTask: 'No se ha podido borrar la tarea.',
    moveTask: 'No se ha podido mover la tarea.',
    saveOrder: 'No se ha podido guardar el nuevo orden.',
    logIn: 'No se ha podido iniciar sesión. Inténtalo más tarde.',
    register: 'No se ha podido crear la cuenta. Inténtalo de nuevo.',
    tooManyAttempts: 'Demasiados intentos. Espera un minuto y vuelve a intentarlo.',
    lockedOut: 'Demasiadas contraseñas incorrectas. La cuenta queda bloqueada 5 minutos.',
    sessionExpired: 'Tu sesión ha terminado. Vuelve a iniciar sesión.',
    demo: 'No se ha podido iniciar la demo. Inténtalo de nuevo.',
    loadLabels: 'No se han podido cargar tus etiquetas.',
    saveLabel: 'No se ha podido guardar la etiqueta.',
    deleteLabel: 'No se ha podido borrar la etiqueta.',
    duplicateLabel: 'Ya tienes una etiqueta con ese nombre.',
    tooManyLabels: 'Has llegado al límite de 50 etiquetas.',
    saveSubtask: 'No se ha podido guardar la subtarea.',
    loadStats: 'No se ha podido cargar tu progreso.'
  },
  landing: {
    heading: 'Tu gestor de tareas gratuito e inteligente',
    intro: 'Organiza tu vida sin esfuerzo. Nuestro gestor de tareas gratuito te ayuda a ser productivo, centrarte y tener el control, cuando y donde quieras.',
    getStarted: 'Empezar',
    ctaHeading: '¿Listo para organizarte?',
    ctaText: 'Crea tu cuenta y empieza a gestionar mejor tus tareas, gratis.',
    by: 'por',
    features: [
      { title: '100 % gratis', description: 'Sin suscripciones ni anuncios. Gestiona tus tareas sin límites ni cuotas.' },
      { title: 'Rápido y sencillo', description: 'Interfaz limpia e intuitiva. Añade, edita o completa tareas en segundos.' },
      { title: 'Fechas y tu orden', description: 'Pon fechas límite, ve de un vistazo lo vencido y arrastra las tareas al orden que prefieras.' },
      { title: 'Prioridades y etiquetas', description: 'Marca lo más importante, agrupa las tareas con tus propias etiquetas de colores y filtra por ellas.' },
      { title: 'Subtareas y repeticiones', description: 'Divide una tarea en pasos con una barra de progreso y haz que se repita cada día, día laborable, semana, mes o año.' },
      { title: 'Progreso y rachas', description: 'Mira cuántas tareas completas cada semana y mantén tu racha de días seguidos.' },
      { title: 'En la nube', description: 'Tus tareas están seguras y disponibles desde cualquier dispositivo.' },
      { title: 'Seguro', description: 'Sesiones en cookies seguras que se renuevan solas, bloqueo tras varias contraseñas incorrectas y recuperación de contraseña por correo.' },
      { title: 'Tus datos, tu decisión', description: 'Descarga todo lo que guardamos sobre ti o borra tu cuenta y tus tareas cuando quieras.' },
      { title: 'Tres idiomas', description: 'Úsala en inglés, español o polaco. Por defecto sigue el idioma de tu navegador.' },
      { title: 'Modo oscuro', description: 'Un aspecto moderno con tema claro u oscuro, como prefieras.' },
      { title: 'Instalable', description: 'Instálala en el móvil o el ordenador y ábrela incluso sin conexión.' }
    ],
    logIn: 'Iniciar sesión',
    openTasks: 'Abrir mis tareas',
    featuresHeading: 'Todo lo que necesitas, nada que sobre',
    tryDemo: 'Probar la demo'
  },
  auth: {
    loginTitle: 'Iniciar sesión',
    registerTitle: 'Crear cuenta',
    name: 'Nombre',
    email: 'Email',
    password: 'Contraseña',
    nameRequired: 'Escribe tu nombre.',
    emailRequired: 'Escribe un email.',
    emailInvalid: 'El formato del email no es correcto.',
    passwordRequired: 'Escribe una contraseña.',
    passwordLength: 'Debe tener al menos 6 caracteres.',
    passwordPattern: 'Debe incluir mayúscula, minúscula, número y símbolo (como @, #, !...).',
    logIn: 'Entrar',
    loggingIn: 'Entrando…',
    register: 'Crear cuenta',
    registering: 'Creando la cuenta…',
    noAccount: '¿No tienes cuenta?',
    signUp: 'Créala',
    haveAccount: '¿Ya tienes cuenta?',
    logInLink: 'Inicia sesión',
    loggedIn: 'Sesión iniciada. ¡Bienvenido de nuevo!',
    wrongCredentials: 'Email o contraseña incorrectos.',
    registered: 'Cuenta creada. ¡Te damos la bienvenida!',
    forgotPassword: '¿Has olvidado tu contraseña?',
    registeredVerify: 'Cuenta creada. Te hemos enviado un correo para verificar tu dirección.',
    tryDemo: 'Probar la demo',
    demoHint: 'Sin registro: tendrás tareas de ejemplo para probar. Todo se borra a las 24 horas.',
    or: 'o',
    demoStarted: 'Demo iniciada. La demo y sus tareas se borran a las 24 horas.',
    startingDemo: 'Preparando tu demo…'
  },
  tasks: {
    searchLabel: 'Buscar tareas',
    clearSearch: 'Borrar búsqueda',
    matches: (shown, total) => `${shown} de ${total} tareas`,
    searchHintBefore: 'Pulsa',
    searchHintAfter: 'para buscar',
    pending: 'Tareas pendientes',
    completed: 'Tareas completadas',
    loading: 'Cargando tareas…',
    noPendingMatch: query => `Ninguna tarea pendiente coincide con "${query}".`,
    noPending: 'No hay tareas pendientes. Añade una abajo.',
    noCompletedMatch: query => `Ninguna tarea completada coincide con "${query}".`,
    noCompleted: 'Aún no hay tareas completadas.',
    newTitle: 'Título de la tarea',
    newTitlePlaceholder: 'Escribe el título...',
    newDescription: 'Descripción de la tarea',
    newDescriptionPlaceholder: 'Escribe la descripción...',
    dueDate: 'Fecha límite',
    optional: 'Opcional',
    clearDueDate: 'Quitar fecha límite',
    invalidDate: 'Escribe una fecha válida.',
    add: 'Añadir tarea',
    edit: title => `Editar ${title}`,
    delete: title => `Borrar ${title}`,
    deleted: title => `"${title}" borrada`,
    undo: 'Deshacer',
    sortBy: 'Ordenar pendientes por',
    sortDueDate: 'Fecha límite',
    sortCustom: 'Mi orden',
    dragHandle: title => `Arrastrar ${title}`,
    dragHint: 'Arrastra las tareas para ordenarlas, o a la otra columna para completarlas.',
    reorderHint: 'Elige "Mi orden" para ordenar las tareas pendientes.',
    movedToCompleted: title => `"${title}" completada`,
    movedToPending: title => `"${title}" vuelve a estar pendiente`,
    markDone: title => `Marcar ${title} como completada`,
    markPending: title => `Marcar ${title} como pendiente`,
    filter: 'Filtrar',
    filterActive: count => `Filtrar, ${count} activos`,
    filterPriority: 'Prioridad',
    filterLabels: 'Etiquetas',
    clearFilters: 'Quitar filtros',
    manageLabels: 'Gestionar etiquetas',
    noLabelsYet: 'Aún no tienes etiquetas. Créalas en "Gestionar etiquetas".',
    noPendingFiltered: 'Ninguna tarea pendiente coincide con los filtros.',
    noCompletedFiltered: 'Ninguna tarea completada coincide con los filtros.',
    priorityChip: { 1: 'Prioridad baja', 2: 'Prioridad media', 3: 'Prioridad alta' },
    checklist: (done, total) => `Subtareas: ${done} de ${total} hechas`,
    repeats: 'Se repite',
    repeatChip: { 1: 'Diaria', 2: 'Laborables', 3: 'Semanal', 4: 'Mensual', 5: 'Anual' },
    nextOccurrence: (title, date) => `"${title}" hecha. Próxima vez: ${date}`
  },
  editDialog: {
    title: 'Editar tarea',
    taskTitle: 'Título',
    titleRequired: 'Escribe un título.',
    description: 'Descripción',
    noDueDate: 'Sin fecha límite',
    removeDueDate: 'Quitar fecha límite',
    completed: 'Completada',
    cancel: 'Cancelar',
    save: 'Guardar',
    saving: 'Guardando…',
    priority: 'Prioridad',
    priorities: { none: 'Ninguna', low: 'Baja', medium: 'Media', high: 'Alta' },
    labels: 'Etiquetas',
    noLabels: 'Aún no tienes etiquetas.',
    manageLabels: 'Gestionar etiquetas',
    checklist: 'Subtareas',
    addItem: 'Añadir subtarea',
    newItem: 'Nueva subtarea',
    itemTitle: n => `Subtarea ${n}`,
    itemDone: n => `Subtarea ${n} hecha`,
    removeItem: title => `Quitar ${title}`,
    reorderItem: 'Arrastra para reordenar, o pulsa Alt+Arriba/Abajo en su campo',
    checklistFull: 'Una tarea puede tener hasta 50 subtareas.',
    repeat: 'Repetir',
    recurrences: {
      none: 'No se repite',
      daily: 'Cada día',
      weekdays: 'Días laborables (lun–vie)',
      weekly: 'Cada semana',
      monthly: 'Cada mes',
      yearly: 'Cada año'
    },
    repeatHint: 'Al completarla, vuelve en su siguiente fecha.'
  },
  labels: {
    title: 'Etiquetas',
    intro: 'Agrupa tus tareas con tus propias etiquetas y filtra por ellas.',
    name: 'Nombre',
    nameRequired: 'Ponle un nombre a la etiqueta.',
    color: 'Color',
    colors: {
      red: 'Rojo',
      orange: 'Naranja',
      yellow: 'Amarillo',
      green: 'Verde',
      teal: 'Turquesa',
      blue: 'Azul',
      purple: 'Morado',
      pink: 'Rosa',
      gray: 'Gris'
    },
    add: 'Añadir etiqueta',
    newLabel: 'Nueva etiqueta',
    empty: 'Aún no hay etiquetas. Añade la primera abajo.',
    edit: name => `Editar ${name}`,
    delete: name => `Borrar ${name}`,
    confirmDelete: name => `¿Borrar "${name}"? Tus tareas se quedan, sin esta etiqueta.`,
    deleted: name => `Etiqueta "${name}" borrada`,
    save: 'Guardar',
    cancel: 'Cancelar',
    done: 'Listo'
  },
  demo: {
    labels: { personal: 'Personal', work: 'Trabajo', errands: 'Recados' },
    tasks: {
      passport: { title: 'Renovar el pasaporte', description: 'Pedir cita en la comisaría' },
      fruit: { title: 'Comprar fruta', description: 'Manzanas, plátanos y naranjas' },
      presentation: { title: 'Preparar la presentación', description: 'Diapositivas del jueves' },
      grandma: { title: 'Llamar a la abuela', description: '' },
      rent: { title: 'Pagar el alquiler', description: '' }
    },
    subtasks: { outline: 'Escribir el guion', slides: 'Hacer las diapositivas', rehearse: 'Ensayar' }
  },
  due: {
    overdue: date => `Vencida · ${date}`,
    today: 'Vence hoy',
    tomorrow: 'Vence mañana',
    on: date => `Vence ${date}`
  },
  profile: {
    title: 'Perfil',
    loading: 'Cargando tu perfil…',
    account: 'Cuenta',
    name: 'Nombre',
    email: 'Correo',
    save: 'Guardar',
    nameSaved: 'Nombre actualizado.',
    verified: 'Verificado',
    notVerified: 'Sin verificar',
    sendVerification: 'Enviar correo de verificación',
    verificationSent: 'Correo enviado. Mira tu bandeja de entrada.',
    password: 'Contraseña',
    currentPassword: 'Contraseña actual',
    newPassword: 'Contraseña nueva',
    changePassword: 'Cambiar contraseña',
    passwordChanged: 'Contraseña cambiada. Se ha cerrado la sesión en tus otros dispositivos.',
    sessionNote: 'Tu sesión se renueva sola mientras usas la app y termina tras 14 días sin usarla.',
    data: 'Tus datos',
    exportText: 'Descarga todo lo que guardamos sobre ti (cuenta y tareas) en un archivo JSON.',
    export: 'Descargar mis datos',
    dangerTitle: 'Borrar cuenta',
    deleteText: 'Borra tu cuenta y todas tus tareas para siempre.',
    delete: 'Borrar cuenta',
    saveError: 'No se han podido guardar los cambios.',
    exportError: 'No se han podido descargar tus datos.',
    settings: 'Ajustes',
    logOut: 'Cerrar sesión',
    demoTitle: 'Cuenta demo',
    demoText: 'Esta cuenta y sus tareas se borran 24 horas después de empezar la demo.',
    createAccount: 'Crear mi propia cuenta'
  },
  recovery: {
    forgotTitle: 'Recupera tu contraseña',
    forgotIntro: 'Escribe el correo de tu cuenta y te enviaremos un enlace para elegir una contraseña nueva.',
    send: 'Enviar enlace',
    sending: 'Enviando…',
    sent: 'Si hay una cuenta con ese correo, el enlace va de camino. Mira tu bandeja de entrada y la carpeta de spam; vale durante 3 horas.',
    unavailable: 'La recuperación de contraseña por correo aún no está disponible. Contacta con el autor para recuperar tu cuenta.',
    backToLogin: 'Volver a iniciar sesión',
    resetTitle: 'Elige una contraseña nueva',
    newPassword: 'Contraseña nueva',
    confirmPassword: 'Repite la contraseña',
    mismatch: 'Las contraseñas no coinciden.',
    save: 'Guardar contraseña',
    saving: 'Guardando…',
    resetDone: 'Contraseña cambiada. Inicia sesión con la nueva.',
    invalidLink: 'Este enlace no es válido o ha caducado. Pide uno nuevo.',
    requestNew: 'Pedir un enlace nuevo',
    verifyTitle: 'Verifica tu correo',
    verifying: 'Verificando tu correo…',
    verified: 'Tu correo está verificado. ¡Gracias!',
    goToTasks: 'Ir a mis tareas',
    goHome: 'Ir al inicio'
  },
  deleteDialog: {
    title: '¿Borrar tu cuenta?',
    text: 'Tu cuenta y todas tus tareas se borrarán para siempre. Escribe tu contraseña para confirmar.',
    password: 'Contraseña',
    cancel: 'Cancelar',
    confirm: 'Borrar para siempre',
    deleting: 'Borrando…',
    wrongPassword: 'Contraseña incorrecta.',
    deleted: 'Tu cuenta se ha borrado.',
    demoText: 'La demo y sus tareas se borrarán ahora.'
  },
  settings: {
    title: 'Ajustes',
    appearance: 'Apariencia',
    darkMode: 'Modo oscuro',
    followingSystem: 'Sigue el ajuste de tu sistema.',
    savedOnDevice: 'Guardado en este dispositivo.',
    useSystem: 'Usar el ajuste del sistema',
    language: 'Idioma'
  },
  analytics: {
    title: 'Estadísticas',
    loading: 'Cargando tareas',
    emptyBefore: 'Aún no tienes tareas.',
    emptyLink: 'Añade la primera',
    emptyAfter: 'para ver tu progreso.',
    total: 'Tareas en total',
    pending: 'Pendientes',
    completed: 'Completadas',
    overdue: 'Vencidas',
    dueToday: 'Vencen hoy',
    completion: 'Progreso',
    completedTasks: 'Tareas completadas',
    done: percent => `Has completado el ${percent} de tus tareas.`,
    progress: 'Historial',
    streak: 'Días seguidos',
    bestStreak: 'Mejor racha (días)',
    thisWeek: 'Esta semana',
    allTime: 'Completadas hasta ahora',
    perWeek: 'Completadas por semana',
    week: 'Semana',
    weekBar: (date, count) => `Semana del ${date}: ${count} completadas`,
    noHistory: 'Completa una tarea para empezar tu gráfico semanal y tu racha.',
    untracked: 'Las tareas completadas antes de que existiera este gráfico no se cuentan en él.'
  },
  help: {
    title: 'Ayuda',
    contactBefore: '¿Otra duda? Contacta con el autor en',
    questions: [
      {
        question: '¿Cómo añado una tarea?',
        answer: 'Abre Tareas, escribe un título (y si quieres una descripción y una fecha límite) en la barra de abajo y pulsa Intro o el botón de añadir.'
      },
      {
        question: '¿Cómo completo o edito una tarea?',
        answer: 'Pulsa el lápiz de la tarea, cambia lo que necesites, marca "Completada" y guarda. También puedes arrastrarla a la columna de completadas.'
      },
      {
        question: '¿Cómo pongo una fecha límite?',
        answer: 'Elige una fecha en el campo "Fecha límite" al añadir la tarea, o después en el diálogo de edición (la cruz la quita). Las tareas vencidas se marcan en rojo, y Estadísticas muestra cuántas están vencidas o vencen hoy.'
      },
      {
        question: '¿Cómo ordeno mis tareas?',
        answer: 'Las tareas pendientes se ordenan por fecha límite. Elige "Mi orden" encima de la lista para arrastrarlas en el orden que quieras; se guarda en tu cuenta.'
      },
      {
        question: '¿Cómo uso las prioridades y las etiquetas?',
        answer: 'Pulsa el lápiz de una tarea y elige su prioridad (baja, media o alta) y sus etiquetas. Crea, renombra, cambia de color o borra etiquetas con "Gestionar etiquetas". Usa "Filtrar" encima de tus tareas para ver solo algunas prioridades o etiquetas.'
      },
      {
        question: '¿Cómo añado subtareas?',
        answer: 'En el diálogo de edición, pulsa "Añadir subtarea" para cada paso. Arrástralas, o usa Alt + flechas, para cambiar su orden. En la tarjeta, abre la barra de progreso para marcarlas.'
      },
      {
        question: '¿Cómo hago que una tarea se repita?',
        answer: 'En el diálogo de edición, elige la frecuencia en "Repetir": cada día, los días laborables, cada semana, mes o año. Al completarla sigue pendiente y pasa a su siguiente fecha, con las subtareas desmarcadas; "Deshacer" la devuelve.'
      },
      {
        question: '¿Cómo se cuenta mi racha?',
        answer: 'Estadísticas cuenta los días seguidos en los que completaste al menos una tarea y muestra cuántas completaste cada semana. Hoy no rompe tu racha hasta que termina.'
      },
      {
        question: '¿Cómo borro una tarea?',
        answer: 'Pulsa la papelera de la tarea. Tienes 5 segundos para pulsar "Deshacer" en el aviso de abajo y recuperarla.'
      },
      {
        question: '¿Cómo encuentro una tarea?',
        answer: 'Escribe en el buscador que hay encima de tus tareas, o pulsa "/" para ir a él. Busca en títulos, descripciones y subtareas, sin importar tildes ni mayúsculas. Pulsa Escape para borrarlo.'
      },
      {
        question: '¿Puedo instalar la app?',
        answer: 'Sí. En Chrome o Edge usa "Instalar aplicación" en la barra de direcciones o en el menú; en iPhone usa Compartir › Añadir a pantalla de inicio. Se abre incluso sin conexión, pero los cambios la necesitan.'
      },
      {
        question: '¿Por qué se ha cerrado mi sesión?',
        answer: 'Tu sesión se renueva sola mientras usas la app. Termina al cerrar sesión, al cambiar la contraseña o tras 14 días sin usarla. Tus tareas están guardadas.'
      },
      {
        question: '¿Qué contraseña puedo usar?',
        answer: 'Al menos 6 caracteres, con una mayúscula, una minúscula, un número y un símbolo.'
      },
      {
        question: '¿Cómo cambio el idioma o activo el modo oscuro?',
        answer: 'Usa los botones de la barra superior o las opciones de Ajustes. Por defecto la app usa el idioma de tu navegador y el tema de tu sistema.'
      },
      {
        question: 'He olvidado mi contraseña, ¿qué hago?',
        answer: 'Pulsa "¿Has olvidado tu contraseña?" en la página de inicio de sesión y escribe tu correo. Recibirás un enlace, válido durante 3 horas, para elegir una nueva. Tras 5 contraseñas incorrectas seguidas la cuenta se bloquea 5 minutos.'
      },
      {
        question: '¿Cómo descargo o borro mis datos?',
        answer: 'Abre Perfil desde el menú de la cuenta. "Descargar mis datos" guarda tu cuenta, tus tareas, tus etiquetas y tu historial de tareas completadas en un archivo JSON; "Borrar cuenta" lo elimina todo tras pedirte la contraseña.'
      },
      {
        question: '¿Por qué la app a veces tarda en arrancar?',
        answer: 'El servidor se duerme cuando nadie lo usa. La primera petición tras un rato sin uso puede tardar hasta 45 segundos mientras despierta; después responde rápido.'
      },
      {
        question: '¿Puedo probar la app sin registrarme?',
        answer: 'Sí. Pulsa "Probar la demo" en la página de inicio o en la de iniciar sesión. Tendrás tu propia cuenta demo con tareas de ejemplo; se borra a las 24 horas.'
      }
    ]
  }
};

const pl: Translations = {
  app: {
    name: 'To Do List App',
    offline: 'Brak połączenia. Zmiany nie zostaną zapisane, dopóki połączenie nie wróci.',
    updateReady: 'Dostępna jest nowa wersja aplikacji.',
    reload: 'Odśwież',
    slowServer: 'Wybudzanie serwera… Pierwsze żądanie po dłuższej przerwie może potrwać do 45 sekund.',
    close: 'Zamknij'
  },
  titles: {
    home: 'ToDoListApp',
    login: 'Logowanie',
    register: 'Rejestracja',
    tasks: 'Moje zadania',
    profile: 'Profil',
    analytics: 'Statystyki',
    settings: 'Ustawienia',
    help: 'Pomoc',
    forgotPassword: 'Odzyskiwanie hasła',
    resetPassword: 'Nowe hasło',
    verifyEmail: 'Potwierdzenie e-maila'
  },
  nav: {
    openMenu: 'Otwórz menu',
    tasks: 'Zadania',
    analytics: 'Statystyki',
    settings: 'Ustawienia',
    help: 'Pomoc',
    profile: 'Profil',
    accountMenu: 'Menu konta',
    logIn: 'Zaloguj się',
    signUp: 'Zarejestruj się',
    logOut: 'Wyloguj się',
    language: 'Język',
    lightMode: 'Tryb jasny',
    darkMode: 'Tryb ciemny',
    switchToLight: 'Przełącz na tryb jasny',
    switchToDark: 'Przełącz na tryb ciemny',
    demo: 'Demo'
  },
  errors: {
    unreachable: 'Nie można połączyć się z serwerem. Sprawdź połączenie i spróbuj ponownie.',
    loadTasks: 'Nie udało się wczytać zadań.',
    createTask: 'Nie udało się utworzyć zadania.',
    saveTask: 'Nie udało się zapisać zadania.',
    deleteTask: 'Nie udało się usunąć zadania.',
    moveTask: 'Nie udało się przenieść zadania.',
    saveOrder: 'Nie udało się zapisać nowej kolejności.',
    logIn: 'Nie udało się zalogować. Spróbuj ponownie później.',
    register: 'Nie udało się utworzyć konta. Spróbuj ponownie.',
    tooManyAttempts: 'Zbyt wiele prób. Odczekaj minutę i spróbuj ponownie.',
    lockedOut: 'Zbyt wiele błędnych haseł. Konto jest zablokowane na 5 minut.',
    sessionExpired: 'Twoja sesja wygasła. Zaloguj się ponownie.',
    demo: 'Nie udało się uruchomić demo. Spróbuj ponownie.',
    loadLabels: 'Nie udało się wczytać etykiet.',
    saveLabel: 'Nie udało się zapisać etykiety.',
    deleteLabel: 'Nie udało się usunąć etykiety.',
    duplicateLabel: 'Masz już etykietę o tej nazwie.',
    tooManyLabels: 'Osiągnięto limit 50 etykiet.',
    saveSubtask: 'Nie udało się zapisać podzadania.',
    loadStats: 'Nie udało się wczytać postępów.'
  },
  landing: {
    heading: 'Twój darmowy i inteligentny menedżer zadań',
    intro: 'Organizuj swoje życie bez wysiłku. Nasz darmowy menedżer zadań pomaga ci być produktywnym, skupionym i mieć wszystko pod kontrolą — zawsze i wszędzie.',
    getStarted: 'Zacznij',
    ctaHeading: 'Gotowy, by się zorganizować?',
    ctaText: 'Zarejestruj się i zacznij lepiej zarządzać zadaniami, za darmo.',
    by: 'autor:',
    features: [
      { title: '100% za darmo', description: 'Bez subskrypcji i reklam. Zarządzaj zadaniami bez limitów i opłat.' },
      { title: 'Szybko i prosto', description: 'Przejrzysty i intuicyjny interfejs. Dodawaj, edytuj i kończ zadania w kilka sekund.' },
      { title: 'Terminy i własna kolejność', description: 'Ustawiaj terminy, od razu zobacz zaległe zadania i przeciągaj je w wygodnej kolejności.' },
      { title: 'Priorytety i etykiety', description: 'Zaznacz to, co najważniejsze, porządkuj zadania własnymi kolorowymi etykietami i filtruj po nich.' },
      { title: 'Podzadania i powtórki', description: 'Podziel zadanie na kroki z paskiem postępu i ustaw powtarzanie codziennie, w dni robocze, co tydzień, co miesiąc lub co rok.' },
      { title: 'Postępy i serie', description: 'Zobacz, ile zadań kończysz w każdym tygodniu, i utrzymuj serię dni z rzędu.' },
      { title: 'W chmurze', description: 'Twoje zadania są bezpieczne i dostępne z każdego urządzenia.' },
      { title: 'Bezpiecznie', description: 'Sesje w bezpiecznych ciasteczkach, które same się odnawiają, blokada konta po kilku błędnych hasłach i odzyskiwanie hasła e-mailem.' },
      { title: 'Twoje dane, twoja decyzja', description: 'Pobierz wszystko, co o tobie przechowujemy, albo usuń konto i zadania, kiedy chcesz.' },
      { title: 'Trzy języki', description: 'Po angielsku, hiszpańsku lub polsku. Domyślnie używa języka przeglądarki.' },
      { title: 'Tryb ciemny', description: 'Nowoczesny wygląd z jasnym lub ciemnym motywem, jak wolisz.' },
      { title: 'Do zainstalowania', description: 'Zainstaluj ją na telefonie lub komputerze i otwieraj nawet bez internetu.' }
    ],
    logIn: 'Zaloguj się',
    openTasks: 'Otwórz moje zadania',
    featuresHeading: 'Wszystko, czego potrzebujesz, nic ponadto',
    tryDemo: 'Wypróbuj demo'
  },
  auth: {
    loginTitle: 'Logowanie',
    registerTitle: 'Rejestracja',
    name: 'Imię',
    email: 'Email',
    password: 'Hasło',
    nameRequired: 'Wpisz swoje imię.',
    emailRequired: 'Wpisz adres email.',
    emailInvalid: 'Nieprawidłowy format adresu email.',
    passwordRequired: 'Wpisz hasło.',
    passwordLength: 'Musi mieć co najmniej 6 znaków.',
    passwordPattern: 'Musi zawierać wielką i małą literę, cyfrę i symbol (np. @, #, !...).',
    logIn: 'Zaloguj się',
    loggingIn: 'Logowanie…',
    register: 'Zarejestruj się',
    registering: 'Tworzenie konta…',
    noAccount: 'Nie masz konta?',
    signUp: 'Zarejestruj się',
    haveAccount: 'Masz już konto?',
    logInLink: 'Zaloguj się',
    loggedIn: 'Zalogowano. Witaj ponownie!',
    wrongCredentials: 'Nieprawidłowy email lub hasło.',
    registered: 'Konto utworzone. Witamy!',
    forgotPassword: 'Nie pamiętasz hasła?',
    registeredVerify: 'Konto utworzone. Wysłaliśmy e-mail, aby potwierdzić twój adres.',
    tryDemo: 'Wypróbuj demo',
    demoHint: 'Bez rejestracji: dostaniesz przykładowe zadania do wypróbowania. Wszystko zostanie usunięte po 24 godzinach.',
    or: 'lub',
    demoStarted: 'Demo uruchomione. Demo i jego zadania zostaną usunięte po 24 godzinach.',
    startingDemo: 'Przygotowywanie demo…'
  },
  tasks: {
    searchLabel: 'Szukaj zadań',
    clearSearch: 'Wyczyść wyszukiwanie',
    matches: (shown, total) => `${shown} z ${total} zadań`,
    searchHintBefore: 'Naciśnij',
    searchHintAfter: 'aby szukać',
    pending: 'Zadania do zrobienia',
    completed: 'Zadania ukończone',
    loading: 'Wczytywanie zadań…',
    noPendingMatch: query => `Żadne zadanie do zrobienia nie pasuje do "${query}".`,
    noPending: 'Brak zadań do zrobienia. Dodaj nowe poniżej.',
    noCompletedMatch: query => `Żadne ukończone zadanie nie pasuje do "${query}".`,
    noCompleted: 'Brak ukończonych zadań.',
    newTitle: 'Tytuł zadania',
    newTitlePlaceholder: 'Wpisz tytuł...',
    newDescription: 'Opis zadania',
    newDescriptionPlaceholder: 'Wpisz opis...',
    dueDate: 'Termin',
    optional: 'Opcjonalnie',
    clearDueDate: 'Usuń termin',
    invalidDate: 'Wpisz poprawną datę.',
    add: 'Dodaj zadanie',
    edit: title => `Edytuj ${title}`,
    delete: title => `Usuń ${title}`,
    deleted: title => `Usunięto "${title}"`,
    undo: 'Cofnij',
    sortBy: 'Sortuj zadania według',
    sortDueDate: 'Terminu',
    sortCustom: 'Mojej kolejności',
    dragHandle: title => `Przeciągnij ${title}`,
    dragHint: 'Przeciągaj zadania, aby zmienić kolejność, lub do drugiej kolumny, aby je ukończyć.',
    reorderHint: 'Wybierz "Mojej kolejności", aby ustawić zadania po swojemu.',
    movedToCompleted: title => `Ukończono "${title}"`,
    movedToPending: title => `"${title}" znów do zrobienia`,
    markDone: title => `Oznacz ${title} jako ukończone`,
    markPending: title => `Oznacz ${title} jako do zrobienia`,
    filter: 'Filtruj',
    filterActive: count => `Filtruj, aktywne: ${count}`,
    filterPriority: 'Priorytet',
    filterLabels: 'Etykiety',
    clearFilters: 'Wyczyść filtry',
    manageLabels: 'Zarządzaj etykietami',
    noLabelsYet: 'Nie masz jeszcze etykiet. Utwórz je w „Zarządzaj etykietami”.',
    noPendingFiltered: 'Żadne zadanie do zrobienia nie pasuje do filtrów.',
    noCompletedFiltered: 'Żadne ukończone zadanie nie pasuje do filtrów.',
    priorityChip: { 1: 'Niski priorytet', 2: 'Średni priorytet', 3: 'Wysoki priorytet' },
    checklist: (done, total) => `Podzadania: ${done} z ${total} zrobione`,
    repeats: 'Powtarza się',
    repeatChip: { 1: 'Codziennie', 2: 'Dni robocze', 3: 'Co tydzień', 4: 'Co miesiąc', 5: 'Co rok' },
    nextOccurrence: (title, date) => `„${title}” zrobione. Następnym razem: ${date}`
  },
  editDialog: {
    title: 'Edytuj zadanie',
    taskTitle: 'Tytuł',
    titleRequired: 'Wpisz tytuł.',
    description: 'Opis',
    noDueDate: 'Bez terminu',
    removeDueDate: 'Usuń termin',
    completed: 'Ukończone',
    cancel: 'Anuluj',
    save: 'Zapisz',
    saving: 'Zapisywanie…',
    priority: 'Priorytet',
    priorities: { none: 'Brak', low: 'Niski', medium: 'Średni', high: 'Wysoki' },
    labels: 'Etykiety',
    noLabels: 'Nie masz jeszcze etykiet.',
    manageLabels: 'Zarządzaj etykietami',
    checklist: 'Podzadania',
    addItem: 'Dodaj podzadanie',
    newItem: 'Nowe podzadanie',
    itemTitle: n => `Podzadanie ${n}`,
    itemDone: n => `Podzadanie ${n} zrobione`,
    removeItem: title => `Usuń ${title}`,
    reorderItem: 'Przeciągnij, aby zmienić kolejność, lub naciśnij Alt+Góra/Dół w jego polu',
    checklistFull: 'Zadanie może mieć do 50 podzadań.',
    repeat: 'Powtarzaj',
    recurrences: {
      none: 'Nie powtarza się',
      daily: 'Codziennie',
      weekdays: 'W dni robocze (pon–pt)',
      weekly: 'Co tydzień',
      monthly: 'Co miesiąc',
      yearly: 'Co rok'
    },
    repeatHint: 'Po ukończeniu wraca w następnym terminie.'
  },
  labels: {
    title: 'Etykiety',
    intro: 'Grupuj zadania własnymi etykietami i filtruj według nich.',
    name: 'Nazwa',
    nameRequired: 'Nadaj etykiecie nazwę.',
    color: 'Kolor',
    colors: {
      red: 'Czerwony',
      orange: 'Pomarańczowy',
      yellow: 'Żółty',
      green: 'Zielony',
      teal: 'Morski',
      blue: 'Niebieski',
      purple: 'Fioletowy',
      pink: 'Różowy',
      gray: 'Szary'
    },
    add: 'Dodaj etykietę',
    newLabel: 'Nowa etykieta',
    empty: 'Nie ma jeszcze etykiet. Dodaj pierwszą poniżej.',
    edit: name => `Edytuj ${name}`,
    delete: name => `Usuń ${name}`,
    confirmDelete: name => `Usunąć „${name}”? Zadania zostaną, bez tej etykiety.`,
    deleted: name => `Usunięto etykietę „${name}”`,
    save: 'Zapisz',
    cancel: 'Anuluj',
    done: 'Gotowe'
  },
  demo: {
    labels: { personal: 'Osobiste', work: 'Praca', errands: 'Sprawy' },
    tasks: {
      passport: { title: 'Odnowić paszport', description: 'Umówić wizytę w urzędzie' },
      fruit: { title: 'Kupić owoce', description: 'Jabłka, banany i pomarańcze' },
      presentation: { title: 'Przygotować prezentację', description: 'Slajdy na czwartek' },
      grandma: { title: 'Zadzwonić do babci', description: '' },
      rent: { title: 'Zapłacić czynsz', description: '' }
    },
    subtasks: { outline: 'Napisać scenariusz', slides: 'Zrobić slajdy', rehearse: 'Przećwiczyć' }
  },
  due: {
    overdue: date => `Po terminie · ${date}`,
    today: 'Termin: dziś',
    tomorrow: 'Termin: jutro',
    on: date => `Termin: ${date}`
  },
  profile: {
    title: 'Profil',
    loading: 'Wczytywanie profilu…',
    account: 'Konto',
    name: 'Imię',
    email: 'E-mail',
    save: 'Zapisz',
    nameSaved: 'Imię zaktualizowane.',
    verified: 'Potwierdzony',
    notVerified: 'Niepotwierdzony',
    sendVerification: 'Wyślij e-mail weryfikacyjny',
    verificationSent: 'E-mail wysłany. Sprawdź skrzynkę.',
    password: 'Hasło',
    currentPassword: 'Obecne hasło',
    newPassword: 'Nowe hasło',
    changePassword: 'Zmień hasło',
    passwordChanged: 'Hasło zmienione. Inne urządzenia zostały wylogowane.',
    sessionNote: 'Sesja odnawia się sama, gdy korzystasz z aplikacji, i kończy się po 14 dniach nieużywania.',
    data: 'Twoje dane',
    exportText: 'Pobierz wszystko, co o tobie przechowujemy (konto i zadania), jako plik JSON.',
    export: 'Pobierz moje dane',
    dangerTitle: 'Usuń konto',
    deleteText: 'Trwale usuwa twoje konto i wszystkie zadania.',
    delete: 'Usuń konto',
    saveError: 'Nie udało się zapisać zmian.',
    exportError: 'Nie udało się pobrać danych.',
    settings: 'Ustawienia',
    logOut: 'Wyloguj się',
    demoTitle: 'Konto demo',
    demoText: 'To konto i jego zadania zostaną usunięte 24 godziny po uruchomieniu demo.',
    createAccount: 'Załóż własne konto'
  },
  recovery: {
    forgotTitle: 'Zresetuj hasło',
    forgotIntro: 'Podaj e-mail swojego konta, a wyślemy link do ustawienia nowego hasła.',
    send: 'Wyślij link',
    sending: 'Wysyłanie…',
    sent: 'Jeśli istnieje konto z tym adresem, link jest już w drodze. Sprawdź skrzynkę i folder spam; link jest ważny 3 godziny.',
    unavailable: 'Odzyskiwanie hasła przez e-mail nie jest jeszcze dostępne. Skontaktuj się z autorem, aby odzyskać konto.',
    backToLogin: 'Wróć do logowania',
    resetTitle: 'Ustaw nowe hasło',
    newPassword: 'Nowe hasło',
    confirmPassword: 'Powtórz hasło',
    mismatch: 'Hasła nie są takie same.',
    save: 'Zapisz hasło',
    saving: 'Zapisywanie…',
    resetDone: 'Hasło zmienione. Zaloguj się nowym hasłem.',
    invalidLink: 'Ten link jest nieprawidłowy lub wygasł. Poproś o nowy.',
    requestNew: 'Poproś o nowy link',
    verifyTitle: 'Potwierdź e-mail',
    verifying: 'Potwierdzanie adresu e-mail…',
    verified: 'Twój e-mail jest potwierdzony. Dziękujemy!',
    goToTasks: 'Przejdź do zadań',
    goHome: 'Strona główna'
  },
  deleteDialog: {
    title: 'Usunąć konto?',
    text: 'Twoje konto i wszystkie zadania zostaną trwale usunięte. Wpisz hasło, aby potwierdzić.',
    password: 'Hasło',
    cancel: 'Anuluj',
    confirm: 'Usuń na zawsze',
    deleting: 'Usuwanie…',
    wrongPassword: 'Nieprawidłowe hasło.',
    deleted: 'Twoje konto zostało usunięte.',
    demoText: 'Demo i jego zadania zostaną teraz usunięte.'
  },
  settings: {
    title: 'Ustawienia',
    appearance: 'Wygląd',
    darkMode: 'Tryb ciemny',
    followingSystem: 'Zgodnie z ustawieniem systemu.',
    savedOnDevice: 'Zapisano na tym urządzeniu.',
    useSystem: 'Użyj ustawienia systemu',
    language: 'Język'
  },
  analytics: {
    title: 'Statystyki',
    loading: 'Wczytywanie zadań',
    emptyBefore: 'Nie masz jeszcze zadań.',
    emptyLink: 'Dodaj pierwsze zadanie',
    emptyAfter: 'aby zobaczyć postępy.',
    total: 'Wszystkie zadania',
    pending: 'Do zrobienia',
    completed: 'Ukończone',
    overdue: 'Po terminie',
    dueToday: 'Termin dziś',
    completion: 'Postęp',
    completedTasks: 'Ukończone zadania',
    done: percent => `Ukończono ${percent} twoich zadań.`,
    progress: 'Historia',
    streak: 'Dni z rzędu',
    bestStreak: 'Najlepsza seria (dni)',
    thisWeek: 'W tym tygodniu',
    allTime: 'Ukończone do tej pory',
    perWeek: 'Ukończone w tygodniu',
    week: 'Tydzień',
    weekBar: (date, count) => `Tydzień od ${date}: ukończono ${count}`,
    noHistory: 'Ukończ zadanie, aby rozpocząć wykres tygodniowy i serię.',
    untracked: 'Zadania ukończone przed pojawieniem się tego wykresu nie są w nim liczone.'
  },
  help: {
    title: 'Pomoc',
    contactBefore: 'Masz inne pytanie? Skontaktuj się z autorem:',
    questions: [
      {
        question: 'Jak dodać zadanie?',
        answer: 'Otwórz Zadania, wpisz tytuł (oraz opcjonalnie opis i termin) w pasku na dole i naciśnij Enter lub przycisk dodawania.'
      },
      {
        question: 'Jak ukończyć lub edytować zadanie?',
        answer: 'Naciśnij ołówek przy zadaniu, zmień to, co trzeba, zaznacz "Ukończone" i zapisz. Możesz też przeciągnąć zadanie do kolumny ukończonych.'
      },
      {
        question: 'Jak ustawić termin?',
        answer: 'Wybierz datę w polu "Termin" przy dodawaniu zadania albo później w oknie edycji (krzyżyk ją usuwa). Zadania po terminie są oznaczone na czerwono, a Statystyki pokazują, ile jest po terminie lub z terminem na dziś.'
      },
      {
        question: 'Jak zmienić kolejność zadań?',
        answer: 'Zadania do zrobienia są sortowane według terminu. Wybierz "Mojej kolejności" nad listą, aby przeciągać je w dowolnej kolejności; zapisuje się ona na twoim koncie.'
      },
      {
        question: 'Jak używać priorytetów i etykiet?',
        answer: 'Naciśnij ołówek przy zadaniu i wybierz priorytet (niski, średni lub wysoki) oraz etykiety. Twórz, zmieniaj nazwę lub kolor albo usuwaj etykiety w "Zarządzaj etykietami". Użyj "Filtruj" nad zadaniami, aby pokazać tylko niektóre priorytety lub etykiety.'
      },
      {
        question: 'Jak dodać podzadania?',
        answer: 'W oknie edycji naciśnij "Dodaj podzadanie" dla każdego kroku. Przeciągaj je albo użyj Alt + strzałek, aby zmienić kolejność. Na karcie rozwiń pasek postępu, aby je odhaczać.'
      },
      {
        question: 'Jak ustawić powtarzanie zadania?',
        answer: 'W oknie edycji wybierz częstotliwość w "Powtarzaj": codziennie, w dni robocze, co tydzień, co miesiąc lub co rok. Po ukończeniu zadanie zostaje do zrobienia i przechodzi na kolejny termin, a podzadania są odznaczane; "Cofnij" je przywraca.'
      },
      {
        question: 'Jak liczona jest moja seria?',
        answer: 'Statystyki liczą kolejne dni, w których ukończono co najmniej jedno zadanie, i pokazują, ile ukończono w każdym tygodniu. Dzisiejszy dzień nie przerywa serii, dopóki się nie skończy.'
      },
      {
        question: 'Jak usunąć zadanie?',
        answer: 'Naciśnij kosz przy zadaniu. Masz 5 sekund, aby nacisnąć "Cofnij" w komunikacie na dole i je odzyskać.'
      },
      {
        question: 'Jak znaleźć zadanie?',
        answer: 'Pisz w polu wyszukiwania nad zadaniami albo naciśnij "/", aby do niego przejść. Przeszukuje tytuły, opisy i podzadania, bez względu na znaki diakrytyczne i wielkość liter. Escape czyści pole.'
      },
      {
        question: 'Czy mogę zainstalować aplikację?',
        answer: 'Tak. W Chrome lub Edge użyj "Zainstaluj aplikację" w pasku adresu lub w menu; na iPhonie użyj Udostępnij › Do ekranu początkowego. Otwiera się nawet bez internetu, ale zmiany go wymagają.'
      },
      {
        question: 'Dlaczego zostałem wylogowany?',
        answer: 'Sesja odnawia się sama, gdy korzystasz z aplikacji. Kończy się po wylogowaniu, po zmianie hasła lub po 14 dniach nieużywania. Twoje zadania są zapisane.'
      },
      {
        question: 'Jakiego hasła mogę użyć?',
        answer: 'Co najmniej 6 znaków, w tym wielka litera, mała litera, cyfra i symbol.'
      },
      {
        question: 'Jak zmienić język lub włączyć tryb ciemny?',
        answer: 'Użyj przycisków na górnym pasku lub opcji w Ustawieniach. Domyślnie aplikacja używa języka przeglądarki i motywu systemu.'
      },
      {
        question: 'Nie pamiętam hasła. Co zrobić?',
        answer: 'Na stronie logowania naciśnij "Nie pamiętasz hasła?" i podaj e-mail. Dostaniesz link ważny 3 godziny, aby ustawić nowe hasło. Po 5 błędnych hasłach z rzędu konto blokuje się na 5 minut.'
      },
      {
        question: 'Jak pobrać lub usunąć moje dane?',
        answer: 'Otwórz Profil z menu konta. "Pobierz moje dane" zapisuje konto, zadania, etykiety i historię ukończonych zadań jako plik JSON; "Usuń konto" usuwa wszystko po podaniu hasła.'
      },
      {
        question: 'Dlaczego aplikacja czasem długo się uruchamia?',
        answer: 'Serwer usypia, gdy nikt go nie używa. Pierwsze żądanie po przerwie może potrwać do 45 sekund, zanim się wybudzi; potem odpowiada szybko.'
      },
      {
        question: 'Czy mogę wypróbować aplikację bez rejestracji?',
        answer: 'Tak. Naciśnij "Wypróbuj demo" na stronie głównej lub logowania. Dostaniesz własne konto demo z przykładowymi zadaniami; zostanie usunięte po 24 godzinach.'
      }
    ]
  }
};

export type Language = 'en' | 'es' | 'pl';

export const TRANSLATIONS: Record<Language, Translations> = { en, es, pl };

/** Locale used for dates and numbers in each language. */
export const LOCALES: Record<Language, string> = { en: 'en-US', es: 'es-ES', pl: 'pl-PL' };

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pl', label: 'Polski' }
];
