const SHARED_LIBRARY_URL = '/mfSharedLibrary';

const REMOTE_SHARED_ENTRY_URL = SHARED_LIBRARY_URL + '/remoteEntry.js';

export const environment = {
  production: false,
  mfSharedLibrary: {
    baseUrl: SHARED_LIBRARY_URL,
    remoteEntry: REMOTE_SHARED_ENTRY_URL,
  },
};
