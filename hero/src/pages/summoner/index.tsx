import { connect } from 'umi';

function SummonerPage({ summoner, dispatch }: any) {
  const loadLocalData = () => {
    dispatch({
      type: 'summoner/save',
      payload: {
        summoners: [{ summoner_id: 80104, summoner_name: '惩击'}],
      },
    });
  };

  return (
    <div>
      <button onClick={loadLocalData}>加载本地数据</button>
      <pre>{JSON.stringify(summoner, null, 2)}</pre>
    </div>
  );
}

export default connect(({ summoner }: any) => ({ summoner }))(SummonerPage);