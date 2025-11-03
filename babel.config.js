// babel.config.js
module.exports = {
    presets: ['babel-preset-expo'],
    plugins: [
        // ... autres plugins si tu en as (ex: module-resolver, etc.)
        'react-native-reanimated/plugin', // ← doit être en DERNIER
    ],
};