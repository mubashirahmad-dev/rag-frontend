import { injectMutation, injectQueryClient } from '@tanstack/angular-query-experimental';
import {
	apiEndpointsChatEndpointMutation,
	apiEndpointsUploadDocumentEndpointMutation,
} from '../../api/client/@tanstack/angular-query-experimental.gen';
import { Options } from '../../api/client/client';
import {
	ApiEndpointsChatEndpointData,
	ApiEndpointsUploadDocumentEndpointData,
	ApiEndpointsUploadDocumentRequest,
} from '../../api/client';

export function injectChatEndpoint(options?: Partial<Options<ApiEndpointsChatEndpointData>> | undefined) {
	// const queryClient = injectQueryClient();

	return injectMutation(() => ({
		...apiEndpointsChatEndpointMutation({
			...options,
		}),

		// onSuccess: () => {
		// 	queryClient.invalidateQueries({
		// 		queryKey: getAllProductsQueryKey(),
		// 	});
		// },
	}));
}

export function injectUploadDocumentEndpoint(options?: Partial<Options<ApiEndpointsUploadDocumentEndpointData>>) {
	return injectMutation(() => ({
		...apiEndpointsUploadDocumentEndpointMutation({
			...options,
		}),
	}));
}
