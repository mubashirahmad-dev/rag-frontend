import { inject, Injectable } from '@angular/core';
import { injectMutation, injectQuery } from '@tanstack/angular-query-experimental';
import { apiEndpointsUploadDocumentEndpointMutation } from '../../api/client/@tanstack/angular-query-experimental.gen';

@Injectable({
	providedIn: 'root',
})
export class ChatStreamService {
	stream(
		question: string,
		onChunk: (chunk: string) => void,
		onComplete?: () => void,
		onError?: (error: unknown) => void
	) {
		const url = `https://localhost:7051/chat/stream?question=${encodeURIComponent(question)}`;

		const eventSource = new EventSource(url);

		eventSource.onmessage = (event) => {
			if (event.data === '[DONE]') {
				eventSource.close();
				onComplete?.();
				return;
			}

			onChunk(event.data);
		};

		eventSource.onerror = (error) => {
			eventSource.close();
			onError?.(error);
		};

		return () => eventSource.close();
	}
}
