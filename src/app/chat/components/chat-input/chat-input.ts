import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
	selector: 'app-chat-input',
	imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
	templateUrl: './chat-input.html',
	styleUrl: './chat-input.scss',
})
export class ChatInput {
	protected readonly text = signal('');
	readonly send = output<string>();
	readonly disabled = input(false);

	handleEnter(event: any) {
		if (!event.shiftKey) {
			event.preventDefault();
			this.submit();
		}
	}

	protected submit() {
		const value = this.text().trim();

		if (!value) {
			return;
		}

		this.send.emit(value);
		this.text.set('');
	}
}
