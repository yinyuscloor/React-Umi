export default {
    namespace: 'hero',
    state: {
        heros: [],
    },
    reducers: {
        save(state, { payload }) {
            return { ...state, ...payload };
        },
    },
    effects: {},
};