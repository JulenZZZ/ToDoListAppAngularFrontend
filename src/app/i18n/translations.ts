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
    help: 'Help'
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
    switchToDark: 'Switch to dark mode'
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
    register: 'Could not create the account. Please try again.'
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
      { title: 'Cloud Synced', description: 'Your tasks are safe and accessible from any device, anytime.' },
      { title: 'Dark Mode', description: 'Enjoy a modern look with light or dark themes, your choice.' },
      { title: 'Secure', description: 'Your data is protected with secure authentication and encrypted storage.' },
      { title: 'Installable', description: 'Install it on your phone or computer and open it even without a connection.' }
    ]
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
    registered: 'Account created. You can now log in.'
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
    movedToPending: (title: string) => `"${title}" is pending again`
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
    saving: 'Saving…'
  },
  due: {
    overdue: (date: string) => `Overdue · ${date}`,
    today: 'Due today',
    tomorrow: 'Due tomorrow',
    on: (date: string) => `Due ${date}`
  },
  profile: {
    title: 'Profile',
    name: 'Name',
    email: 'Email',
    sessionEnds: 'Session ends',
    sessionNote: '(sessions last one hour)',
    settings: 'Settings',
    logOut: 'Log out'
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
    done: (percent: string) => `${percent} of your tasks are done.`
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
        question: 'How do I delete a task?',
        answer: 'Press the bin on the task. You have 5 seconds to press "Undo" in the message at the bottom to get it back.'
      },
      {
        question: 'How do I find a task?',
        answer: 'Type in the search box above your tasks, or press "/" to jump to it. It matches titles and descriptions, ignoring accents and capitals. Press Escape to clear it.'
      },
      {
        question: 'Can I install the app?',
        answer: 'Yes. In Chrome or Edge use "Install app" in the address bar or menu; on iPhone use Share › Add to Home Screen. It opens even without a connection, but changes need one.'
      },
      {
        question: 'Why was I logged out?',
        answer: 'For security, a session lasts one hour. Log in again to continue; your tasks are saved.'
      },
      {
        question: 'What password can I use?',
        answer: 'At least 6 characters, with an uppercase letter, a lowercase letter, a number and a symbol.'
      },
      {
        question: 'How do I change the language or switch to dark mode?',
        answer: 'Use the buttons in the top bar or the options in Settings. By default the app follows your browser language and system theme.'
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
    help: 'Ayuda'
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
    switchToDark: 'Cambiar a modo oscuro'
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
    register: 'No se ha podido crear la cuenta. Inténtalo de nuevo.'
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
      { title: 'En la nube', description: 'Tus tareas están seguras y disponibles desde cualquier dispositivo.' },
      { title: 'Modo oscuro', description: 'Un aspecto moderno con tema claro u oscuro, como prefieras.' },
      { title: 'Seguro', description: 'Tus datos están protegidos con autenticación segura y almacenamiento cifrado.' },
      { title: 'Instalable', description: 'Instálala en el móvil o el ordenador y ábrela incluso sin conexión.' }
    ]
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
    registered: 'Cuenta creada. Ya puedes iniciar sesión.'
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
    movedToPending: title => `"${title}" vuelve a estar pendiente`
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
    saving: 'Guardando…'
  },
  due: {
    overdue: date => `Vencida · ${date}`,
    today: 'Vence hoy',
    tomorrow: 'Vence mañana',
    on: date => `Vence ${date}`
  },
  profile: {
    title: 'Perfil',
    name: 'Nombre',
    email: 'Email',
    sessionEnds: 'La sesión termina',
    sessionNote: '(las sesiones duran una hora)',
    settings: 'Ajustes',
    logOut: 'Cerrar sesión'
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
    done: percent => `Has completado el ${percent} de tus tareas.`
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
        question: '¿Cómo borro una tarea?',
        answer: 'Pulsa la papelera de la tarea. Tienes 5 segundos para pulsar "Deshacer" en el aviso de abajo y recuperarla.'
      },
      {
        question: '¿Cómo encuentro una tarea?',
        answer: 'Escribe en el buscador que hay encima de tus tareas, o pulsa "/" para ir a él. Busca en títulos y descripciones, sin importar tildes ni mayúsculas. Pulsa Escape para borrarlo.'
      },
      {
        question: '¿Puedo instalar la app?',
        answer: 'Sí. En Chrome o Edge usa "Instalar aplicación" en la barra de direcciones o en el menú; en iPhone usa Compartir › Añadir a pantalla de inicio. Se abre incluso sin conexión, pero los cambios la necesitan.'
      },
      {
        question: '¿Por qué se ha cerrado mi sesión?',
        answer: 'Por seguridad, una sesión dura una hora. Vuelve a iniciar sesión para continuar; tus tareas están guardadas.'
      },
      {
        question: '¿Qué contraseña puedo usar?',
        answer: 'Al menos 6 caracteres, con una mayúscula, una minúscula, un número y un símbolo.'
      },
      {
        question: '¿Cómo cambio el idioma o activo el modo oscuro?',
        answer: 'Usa los botones de la barra superior o las opciones de Ajustes. Por defecto la app usa el idioma de tu navegador y el tema de tu sistema.'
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
    help: 'Pomoc'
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
    switchToDark: 'Przełącz na tryb ciemny'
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
    register: 'Nie udało się utworzyć konta. Spróbuj ponownie.'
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
      { title: 'W chmurze', description: 'Twoje zadania są bezpieczne i dostępne z każdego urządzenia.' },
      { title: 'Tryb ciemny', description: 'Nowoczesny wygląd z jasnym lub ciemnym motywem, jak wolisz.' },
      { title: 'Bezpiecznie', description: 'Twoje dane chroni bezpieczne uwierzytelnianie i szyfrowane przechowywanie.' },
      { title: 'Do zainstalowania', description: 'Zainstaluj ją na telefonie lub komputerze i otwieraj nawet bez internetu.' }
    ]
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
    registered: 'Konto utworzone. Możesz się teraz zalogować.'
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
    movedToPending: title => `"${title}" znów do zrobienia`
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
    saving: 'Zapisywanie…'
  },
  due: {
    overdue: date => `Po terminie · ${date}`,
    today: 'Termin: dziś',
    tomorrow: 'Termin: jutro',
    on: date => `Termin: ${date}`
  },
  profile: {
    title: 'Profil',
    name: 'Imię',
    email: 'Email',
    sessionEnds: 'Sesja kończy się',
    sessionNote: '(sesja trwa godzinę)',
    settings: 'Ustawienia',
    logOut: 'Wyloguj się'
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
    done: percent => `Ukończono ${percent} twoich zadań.`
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
        question: 'Jak usunąć zadanie?',
        answer: 'Naciśnij kosz przy zadaniu. Masz 5 sekund, aby nacisnąć "Cofnij" w komunikacie na dole i je odzyskać.'
      },
      {
        question: 'Jak znaleźć zadanie?',
        answer: 'Pisz w polu wyszukiwania nad zadaniami albo naciśnij "/", aby do niego przejść. Przeszukuje tytuły i opisy, bez względu na znaki diakrytyczne i wielkość liter. Escape czyści pole.'
      },
      {
        question: 'Czy mogę zainstalować aplikację?',
        answer: 'Tak. W Chrome lub Edge użyj "Zainstaluj aplikację" w pasku adresu lub w menu; na iPhonie użyj Udostępnij › Do ekranu początkowego. Otwiera się nawet bez internetu, ale zmiany go wymagają.'
      },
      {
        question: 'Dlaczego zostałem wylogowany?',
        answer: 'Ze względów bezpieczeństwa sesja trwa godzinę. Zaloguj się ponownie, aby kontynuować; twoje zadania są zapisane.'
      },
      {
        question: 'Jakiego hasła mogę użyć?',
        answer: 'Co najmniej 6 znaków, w tym wielka litera, mała litera, cyfra i symbol.'
      },
      {
        question: 'Jak zmienić język lub włączyć tryb ciemny?',
        answer: 'Użyj przycisków na górnym pasku lub opcji w Ustawieniach. Domyślnie aplikacja używa języka przeglądarki i motywu systemu.'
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
