import { Translations, TRANSLATIONS } from '../i18n/translations';
import { Task } from '../models/task';

type DemoTexts = Translations['demo'];

/** Every text of one kind in every language, to its key: the demo is made in one language and shown in any. */
function keysByText<K extends string>(texts: (demo: DemoTexts) => Record<K, string>): Map<string, K> {
  return new Map(
    Object.values(TRANSLATIONS).flatMap(t =>
      Object.entries<string>(texts(t.demo))
        .filter(([, text]) => text)
        .map(([key, text]) => [text, key as K] as const)
    )
  );
}

type SampleTask = keyof DemoTexts['tasks'];
const LABELS = keysByText(demo => demo.labels);
const TITLES = keysByText(demo => pick(demo.tasks, 'title'));
const DESCRIPTIONS = keysByText(demo => pick(demo.tasks, 'description'));
const SUBTASKS = keysByText(demo => demo.subtasks);

function pick(tasks: DemoTexts['tasks'], field: 'title' | 'description'): Record<SampleTask, string> {
  return Object.fromEntries(Object.entries(tasks).map(([key, task]) => [key, task[field]])) as Record<SampleTask, string>;
}

/** A sample label's name in the current language; any other name as it is. */
export function demoLabelName(name: string, demo: DemoTexts): string {
  const key = LABELS.get(name);
  return key ? demo.labels[key] : name;
}

/**
 * A sample task with its title, description and checklist in the current language. Texts the user has
 * changed are left as they are, and so is a task with nothing to translate (the same object comes back).
 */
export function localizeDemoTask(task: Task, demo: DemoTexts): Task {
  const titleKey = TITLES.get(task.title);
  const descriptionKey = DESCRIPTIONS.get(task.description);
  const title = titleKey ? demo.tasks[titleKey].title : task.title;
  const description = descriptionKey ? demo.tasks[descriptionKey].description : task.description;
  let subtasksChanged = false;
  const subtasks = (task.subtasks ?? []).map(subtask => {
    const key = SUBTASKS.get(subtask.title);
    if (!key || demo.subtasks[key] === subtask.title) {
      return subtask;
    }
    subtasksChanged = true;
    return { ...subtask, title: demo.subtasks[key] };
  });
  return title === task.title && description === task.description && !subtasksChanged
    ? task
    : { ...task, title, description, subtasks };
}
