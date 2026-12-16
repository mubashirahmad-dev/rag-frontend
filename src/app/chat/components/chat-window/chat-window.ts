import { Component, input } from '@angular/core';
import { IChatMessage } from '../../model/chat-message';
import { ChatMessage } from '../chat-message/chat-message';

@Component({
	selector: 'app-chat-window',
	imports: [ChatMessage],
	templateUrl: './chat-window.html',
	styleUrl: './chat-window.scss',
})
export class ChatWindow {
	readonly messages = input.required<IChatMessage[]>();
	readonly loading = input(false);
}
