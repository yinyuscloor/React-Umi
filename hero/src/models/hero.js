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
        *fetch(_action, { put }) {
            // 准备英雄列表数据，当前使用本地静态数据。
            const data = [
                {
                    ename: 105,
                    cname: '廉颇',
                    title: '正义爆轰',
                    hero_type: 3,
                },
                {
                    ename: 106,
                    cname: '小乔',
                    title: '恋之微风',
                    hero_type: 2,
                },
            ];

            // 触发 save Reducer，将英雄列表写入 state.heros。
            yield put({
                type: 'save',
                payload: { heros: data},
            });
        },
    },
};