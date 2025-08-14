module.exports = {
    name: '@mfev1/container',  // must match Nx project name
    remotes: [['marketing_2', 'http://localhost:8081/remoteEntry.js']],
    shared: (libraryName, sharedConfig) => sharedConfig,
};
