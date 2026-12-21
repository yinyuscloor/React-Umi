export default {
    namespace: 'summoner',
    state: {
        summoners: [],
    },
    reducers: {
        save(state, { payload }) {
            return { ...state, ...payload };
        },
    },
    effects: {},
};