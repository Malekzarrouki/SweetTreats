import { TestBed } from '@angular/core/testing';

import { SweetPresenterImpl } from './sweet-presenter-impl';

describe('SweetPresenterImpl', () => {
  let service: SweetPresenterImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SweetPresenterImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
