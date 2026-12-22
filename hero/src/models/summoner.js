import { querySummoner } from '@/services/api';

export default {
    namespace: 'summoner',
    state: {
        summoners: [],
        error: '',
    },
    
    subscriptions: {
        setup({ dispatch, history }) {
            const load = (pathname) => {
                if (pathname === '/summoner') {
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
                const summoners = yield call(querySummoner);

                yield put({
                    type: 'save',
                    payload: { summoners: summoners, error: '' },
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