import { Component, computed, input } from '@angular/core';
import { IChatMessage } from '../../model/chat-message';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-chat-message',
	imports: [MatCardModule, MatIcon],
	templateUrl: './chat-message.html',
	styleUrl: './chat-message.scss',
})
export class ChatMessage {
	readonly message = input.required<IChatMessage>();

	protected readonly isUser = computed(() => this.message().role === 'user');
}
