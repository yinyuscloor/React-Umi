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

export default connect(({ hero }: any) => ({ hero }))(HeroPage);