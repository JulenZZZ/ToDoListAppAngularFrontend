import { byDueDate, daysUntil, dueInfo, fromIsoDate, toIsoDate } from './due-date';

describe('due dates', () => {
  // Wednesday, 3 December 2026, late in the evening so a UTC conversion would change the day
  const today = new Date(2026, 11, 3, 23, 30);

  it('converts between local dates and YYYY-MM-DD without shifting the day', () => {
    expect(toIsoDate(new Date(2026, 0, 9, 23, 59))).toBe('2026-01-09');
    expect(toIsoDate(null)).toBeNull();
    expect(fromIsoDate('2026-01-09')).toEqual(new Date(2026, 0, 9));
    expect(fromIsoDate(null)).toBeNull();
  });

  it('counts whole days from today', () => {
    expect(daysUntil('2026-12-03', today)).toBe(0);
    expect(daysUntil('2026-12-02', today)).toBe(-1);
    expect(daysUntil('2027-01-01', today)).toBe(29);
  });

  it('describes the due date of a pending task', () => {
    const pending = (dueDate: string | null) => dueInfo({ dueDate, completed: false }, today);

    expect(pending(null)).toBeNull();
    expect(pending('2026-12-01')).toEqual({ state: 'overdue', text: 'Overdue · Tue, Dec 1' });
    expect(pending('2026-12-03')).toEqual({ state: 'today', text: 'Due today' });
    expect(pending('2026-12-04')).toEqual({ state: 'soon', text: 'Due tomorrow' });
    expect(pending('2026-12-20')).toEqual({ state: 'later', text: 'Due Dec 20' });
    expect(pending('2027-02-01')).toEqual({ state: 'later', text: 'Due Feb 1, 2027' });
  });

  it('never marks a completed task as overdue', () => {
    expect(dueInfo({ dueDate: '2026-11-01', completed: true }, today)?.state).toBe('later');
  });

  it('sorts by the nearest date and leaves tasks without one at the end', () => {
    const dates = ['2026-12-10', null, '2026-12-01', null, '2026-12-05'];
    expect(dates.map(dueDate => ({ dueDate })).sort(byDueDate).map(t => t.dueDate))
      .toEqual(['2026-12-01', '2026-12-05', '2026-12-10', null, null]);
  });
});
