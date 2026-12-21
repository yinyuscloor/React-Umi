export default {
    namespace: 'item',
    state: {
        items: [],
    },
    reducers: {
        save(state, { payload }) {
            return { ...state, ...payload };
        },
    },
    effects: {},
};