import { Component, inject, signal } from '@angular/core';

import { ChatInput } from '../../components/chat-input/chat-input';
import { ChatWindow } from '../../components/chat-window/chat-window';
import { IChatMessage } from '../../model/chat-message';
import { ChatStreamService } from '../../../api/chat.queries';

@Component({
	selector: 'app-stream-chat',
	imports: [ChatWindow, ChatInput],
	templateUrl: './stream-chat.html',
	styleUrl: './stream-chat.scss',
})
export class StreamChat {
	private readonly streamService = inject(ChatStreamService);
	protected readonly messages = signal<IChatMessage[]>([]);
	protected readonly isSending = signal(false);

	protected send(question: string) {
		const user: IChatMessage = {
			id: crypto.randomUUID(),
			role: 'user',
			content: question,
			createdAt: new Date(),
		};

		const assistant: IChatMessage = {
			id: crypto.randomUUID(),
			role: 'assistant',
			content: '',
			createdAt: new Date(),
		};

		this.messages.update((x) => [...x, user, assistant]);

		this.isSending.set(true);

		this.streamService.stream(
			question,

			(chunk) => {
				this.messages.update((messages) => {
					const copy = [...messages];

					copy[copy.length - 1] = {
						...copy[copy.length - 1],
						content: copy[copy.length - 1].content + chunk,
					};

					return copy;
				});
			},

			() => {
				this.isSending.set(false);
			},

			() => {
				this.isSending.set(false);
			}
		);
	}
}
