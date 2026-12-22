import { connect } from 'umi';

function HeroPage({ hero, dispatch }: any) {
  const loadLocalData = () => {
    dispatch({
      type: 'hero/save',
      payload: {
        heros: [{ ename: 105, cname: '廉颇'}],
      },
    });
  };

  return (
    <div>
      <button onClick={loadLocalData}>加载本地数据</button>
      <pre>{JSON.stringify(hero, null, 2)}</pre>
    </div>
  );
}

// 从全局 state 中取出 hero，注入 HeroPage，同时提供 dispatch。
// 最后默认导出连接了 Dva 数据的页面组件。
export default connect(({ hero }: any) => ({ hero }))(HeroPage);