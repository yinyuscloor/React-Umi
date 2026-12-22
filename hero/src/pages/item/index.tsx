import { connect } from 'umi';

function ItemPage({ item, dispatch }: any) {
  const loadLocalData = () => {
    dispatch({
      type: 'item/save',
      payload: {
        items: [{ item_id: 1111, item_name: '铁剑'}],
      },
    });
  };

  return (
    <div>
      <button onClick={loadLocalData}>加载本地数据</button>
      <pre>{JSON.stringify(item, null, 2)}</pre>
    </div>
  );
}

export default connect(({ item }: any) => ({ item }))(ItemPage);