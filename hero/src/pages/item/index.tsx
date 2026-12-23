import { connect } from 'umi';
import { Col, Row, Card, Radio } from 'antd';
import styles from './index.less';

interface Item {
  item_id: number;
  item_name: string;
  item_type: number;
}

const itemTypes = [
  { type: 0, name: '全部' },
  { type: 1, name: '攻击' },
  { type: 2, name: '法术' },
  { type: 3, name: '防御' },
  { type: 4, name: '移动' },
  { type: 5, name: '打野' },
  { type: 7, name: '辅助' },
]

const radiOptions = itemTypes.map((item => ({
  value: item.type,
  label: item.name,
})))

function ItemPage({ item, dispatch }: any) {
  const items: Item[] = item.items ?? [];
  const filterKey = item.filterKey ?? 0;
  const visibleItems = items.filter(
    (item) => filterKey === 0 || item.item_type === filterKey,
  );

  return (
    <div className={styles.normal}>
      <Card className={styles.radioPanel}>
        <Radio.Group
          options={radiOptions}
          optionType="button"
          value={item.filterKey}
          onChange={(event) => {
            dispatch({
              type: 'item/save',
              payload: {
                filterKey: event.target.value,
              },
            });
          }}
        />
      </Card>

      <Row gutter={[16, 16]}>
        {[...visibleItems].reverse().map((item) => (
          <Col xs={12} sm={8} md={6} lg={4} key={item.item_id}>
            <div className={styles.heroItem}>
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/itemimg/${item.item_id}.jpg`}
                alt={item.item_name}
              />
              <p>{item.item_name}</p>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default connect(({ item }: any) => ({ item }))(ItemPage);