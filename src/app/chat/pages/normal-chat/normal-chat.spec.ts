import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NormalChat } from './normal-chat';

describe('NormalChat', () => {
	let component: NormalChat;
	let fixture: ComponentFixture<NormalChat>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [NormalChat],
		}).compileComponents();

		fixture = TestBed.createComponent(NormalChat);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
