import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { UserInfo } from '../models/auth';
import { AuthService } from './auth.service';
import { LabelService } from './label.service';
import { LanguageService } from './language.service';

describe('LabelService', () => {
  const api = `${environment.apiUrl}/api/labels`;
  let service: LabelService;
  let http: HttpTestingController;
  const user = signal<Partial<UserInfo> | null>({ isDemo: false });

  beforeEach(() => {
    user.set({ isDemo: false });
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withXhr()), provideHttpClientTesting(), { provide: AuthService, useValue: { user } }]
    });
    service = TestBed.inject(LabelService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const names = () => service.labels().map(label => label.name);

  it('loads, creates, renames and deletes, keeping the list sorted by name', () => {
    service.load().subscribe();
    http.expectOne(api).flush([
      { id: 1, name: 'Home', color: 'green' },
      { id: 2, name: 'Work', color: 'blue' }
    ]);
    expect(names()).toEqual(['Home', 'Work']);

    service.create({ name: 'Errands', color: 'orange' }).subscribe();
    const create = http.expectOne(api);
    expect(create.request.method).toBe('POST');
    expect(create.request.body).toEqual({ name: 'Errands', color: 'orange' });
    create.flush({ id: 3, name: 'Errands', color: 'orange' });
    expect(names()).toEqual(['Errands', 'Home', 'Work']);
    expect(service.byId().get(3)?.color).toBe('orange');

    service.update(2, { name: 'Activity', color: 'red' }).subscribe();
    const update = http.expectOne(`${api}/2`);
    expect(update.request.method).toBe('PUT');
    update.flush({ id: 2, name: 'Activity', color: 'red' });
    expect(names()).toEqual(['Activity', 'Errands', 'Home']);

    service.remove(1).subscribe();
    const remove = http.expectOne(`${api}/1`);
    expect(remove.request.method).toBe('DELETE');
    remove.flush(null);
    expect(names()).toEqual(['Activity', 'Errands']);
  });

  describe('in a demo', () => {
    function load(isDemo: boolean) {
      user.set({ isDemo });
      TestBed.inject(LanguageService).language.set('pl');
      service.load().subscribe();
      http.expectOne(api).flush([
        { id: 1, name: 'Personal', color: 'green' },
        { id: 2, name: 'Recados', color: 'orange' },
        { id: 3, name: 'Trabajo', color: 'blue' },
        { id: 4, name: 'Gimnasio', color: 'red' }
      ]);
    }

    it('shows the sample labels in the current language, sorted again', () => {
      load(true);
      expect(names()).toEqual(['Gimnasio', 'Osobiste', 'Praca', 'Sprawy']);
      expect(service.byId().get(3)?.name).toBe('Praca');

      TestBed.inject(LanguageService).language.set('en');
      expect(names()).toEqual(['Errands', 'Gimnasio', 'Personal', 'Work']);
    });

    it('leaves the labels of real accounts as they are', () => {
      load(false);
      expect(names()).toEqual(['Personal', 'Recados', 'Trabajo', 'Gimnasio']);
    });
  });
});
