import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth.service';
import { beforeEach, describe, it } from 'node:test';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });
});
