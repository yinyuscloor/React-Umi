import { queryItem } from '@/services/api';

export default {
    namespace: 'item',
    state: {
        items: [],
        error: '',
        filterKey: 0,
    },
    
    subscriptions: {
        setup({ dispatch, history }) {
            const load = (pathname) => {
                if (pathname === '/item') {
                    dispatch({ type: 'fetch'});
                }
            };
            load(history.location.pathname);

            return history.listen(({ location }) => {
                load(location.pathname);
            });
        },
    },

    effects: {
        *fetch(_action, { call, put }) {
            try {
                const items = yield call(queryItem);

                yield put({
                    type: 'save',
                    payload: { items: items, error: '' },
                });
            } catch (error) {
                console.error(error);
                yield put({
                    type: 'save',
                    payload: {error: '网络数据不可用，当前展示本地数据。' },
                });
            }
        },
    },

    reducers: {
        save(state, { payload }) {
            return { ...state, ...payload };
        },
    },
};