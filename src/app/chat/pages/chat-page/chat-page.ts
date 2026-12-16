import { Component, signal } from '@angular/core';
import { ChatWindow } from '../../components/chat-window/chat-window';
import { IChatMessage } from '../../model/chat-message';
import { ChatInput } from '../../components/chat-input/chat-input';
import { injectChatEndpoint } from '../../../api/chat.mutation';

@Component({
	selector: 'app-chat-page',
	imports: [ChatWindow, ChatInput],
	templateUrl: './chat-page.html',
	styleUrl: './chat-page.scss',
})
export class ChatPage {
	protected readonly messages = signal<IChatMessage[]>([]);
	private readonly chatMutation = injectChatEndpoint();
	protected readonly isSending = signal(false);

	protected send(message: string) {
		const userMessage: IChatMessage = {
			id: crypto.randomUUID(),
			role: 'user',
			content: message,
			createdAt: new Date(),
		};

		this.messages.update((messages) => [...messages, userMessage]);
		this.isSending.set(true);
		this.chatMutation.mutateAsync(
			{
				body: {
					question: message,
				},
			},
			{
				onSuccess: (response) => {
					this.messages.update((x) => [
						...x,
						{
							id: crypto.randomUUID(),
							role: 'assistant',
							content: response.answer ?? '',
							createdAt: new Date(),
						},
					]);
				},

				onError: () => {
					this.messages.update((x) => [
						...x,
						{
							id: crypto.randomUUID(),
							role: 'assistant',
							content: 'Something went wrong.',
							createdAt: new Date(),
						},
					]);
				},

				onSettled: () => {
					this.isSending.set(false);
				},
			}
		);
	}
}
