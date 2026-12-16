import { Routes } from '@angular/router';
import { ChatPage } from './chat/pages/chat-page/chat-page';
import { MainLayout } from './layout/main-layout/main-layout';
import { StreamChat } from './chat/pages/stream-chat/stream-chat';
import { UploadDocument } from './documents/pages/upload-document/upload-document';

export const routes: Routes = [
	{
		path: '',
		component: MainLayout,
		children: [
			{
				path: '',
				redirectTo: 'chat',
				pathMatch: 'full',
			},
			{
				path: 'chat',
				component: ChatPage,
			},
			{
				path: 'stream-chat',
				component: StreamChat,
			},
			{
				path: 'documents/upload',
				component: UploadDocument,
			},
		],
	},
];
