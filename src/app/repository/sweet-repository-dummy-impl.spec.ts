import { TestBed } from '@angular/core/testing';

import { SweetRepositoryDummyImpl } from './sweet-repository-dummy-impl';

describe('SweetRepositoryDummyImpl', () => {
  let service: SweetRepositoryDummyImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SweetRepositoryDummyImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
