import request from '../utils/request';

const localData = [
    { ename: 105, cname: '廉颇', title: '正义爆轰', hero_type: 3},
    { ename: 106, cname: '小乔', title: '恋之微风', hero_type: 2},
];

export default {
    namespace: 'hero',
    state: {
        heros: [],
        error: '',
    },
    
    subscriptions: {
        setup({ dispatch, history }) {
            // 判断路径，进入英雄页时触发数据加载。
            const load = (pathname) => {
                if (pathname === '/hero') {
                    // 通知 Dva 执行当前 model 的 fetch Effect。
                    dispatch({ type: 'fetch'});
                }
            };

            // 首次打开或刷新页面时，立即检查当前路径。
            load(history.location.pathname);

            // 监听后续路由变化，并返回取消监听函数供清理订阅。
            return history.listen(({ location }) => {
                load(location.pathname);
            });
        },
    },

    effects: {
        *fetch(_action, { call, put }) {
            try {
                const data = yield call (request, '/api/herolist.json', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json; charset=utf-8',
                    },
                    body: JSON.stringify({ ename: 105 }),
                });

                yield put({
                    type: 'save',
                    payload: { heros: data, error: '' },
                });
            } catch (error) {
                console.error(error);
                yield put({
                    type: 'save',
                    payload: {
                        heros: localData,
                        error: '网络数据不可用，当前展示本地数据。',
                    },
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