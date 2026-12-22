import { connect } from 'umi';
import { Col, Row } from 'antd';
import styles from './index.less';

interface Item {
  item_id: number;
  item_name: string;
  item_type: number;
}

function ItemPage({ item }: any) {
  const items: Item[] = item.items ?? [];

  return (
    <div className={styles.normal}>
      <Row gutter={[16, 16]}>
        {[...items].reverse().map((item) => (
          <Col xs={12} sm={8} md={6} lg={4} key={item.item_id}>
            <div className={styles.heroItem}>
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/itemimg/${item.item_id}.jpg`}
                alt={item.item_name}
              />
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default connect(({ item }: any) => ({ item }))(ItemPage);