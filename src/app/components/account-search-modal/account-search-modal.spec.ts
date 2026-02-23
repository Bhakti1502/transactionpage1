import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountSearchModal } from './account-search-modal';

describe('AccountSearchModal', () => {
  let component: AccountSearchModal;
  let fixture: ComponentFixture<AccountSearchModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountSearchModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountSearchModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
