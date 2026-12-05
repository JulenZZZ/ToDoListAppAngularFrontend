import { computed, signal } from '@angular/core';
import { of } from 'rxjs';
import { Label, LabelChanges } from '../../models/label';
import { LabelService } from '../../services/label.service';

export const MOCK_LABELS: Label[] = [
  { id: 10, name: 'Errands', color: 'orange' },
  { id: 11, name: 'Work', color: 'blue' }
];

/** A LabelService that keeps its labels in memory, with spies on every call. */
export function mockLabelService(initial: Label[] = MOCK_LABELS) {
  const all = signal<Label[]>([...initial]);
  let nextId = 100;
  const service = {
    labels: all.asReadonly(),
    byId: computed(() => new Map(all().map(label => [label.id, label]))),
    load: jasmine.createSpy('load').and.callFake(() => of(all())),
    create: jasmine.createSpy('create').and.callFake((changes: LabelChanges) => {
      const label = { id: nextId++, ...changes };
      all.update(labels => [...labels, label]);
      return of(label);
    }),
    update: jasmine.createSpy('update').and.callFake((id: number, changes: LabelChanges) => {
      const label = { id, ...changes };
      all.update(labels => labels.map(l => (l.id === id ? label : l)));
      return of(label);
    }),
    remove: jasmine.createSpy('remove').and.callFake((id: number) => {
      all.update(labels => labels.filter(l => l.id !== id));
      return of(undefined);
    })
  };
  return service as typeof service & Pick<LabelService, 'labels' | 'byId'>;
}
