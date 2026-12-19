import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('App routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  const cases = [
    { url: '/', heading: 'Dashboard' },
    { url: '/customers', heading: 'Customers' },
    { url: '/does-not-exist', heading: '404 - Page not found' },
  ];

  for (const { url, heading } of cases) {
    it(`should show "${heading}" for ${url}`, async () => {
      const harness = await RouterTestingHarness.create(url);
      await harness.fixture.whenStable();

      expect(harness.fixture.nativeElement.querySelector('h1')?.textContent).toContain(heading);
    });
  }
});
