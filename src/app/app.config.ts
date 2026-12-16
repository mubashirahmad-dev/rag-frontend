import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';
import { routes } from './app.routes';
import { provideHeyApiClient } from '../api/client/client/client.gen';
import { client } from '../api/client/client.gen';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 60 * 24, // 24 hours
			gcTime: 1000 * 60 * 60 * 24, // 24 hours
		},
	},
});

export const appConfig: ApplicationConfig = {
	providers: [provideRouter(routes), provideTanStackQuery(queryClient), provideHeyApiClient(client)],
};
