import { connect } from 'umi';
import { Col, Row } from 'antd';
import styles from './index.less';

interface Summoner {
  summoner_id: number;
  summoner_name: string;
}

function SummonerPage({ summoner }: any) {
  const summoners: Summoner[] = summoner.summoners ?? [];

  return (
    <div className={styles.normal}>
      <Row gutter={[16, 16]}>
        {[...summoners].reverse().map((item) => (
          <Col xs={12} sm={8} md={6} lg={4} key={item.summoner_id}>
            <div className={styles.heroItem}>
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/summoner/${item.summoner_id}.jpg`}
                alt={item.summoner_name}
              />
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default connect(({ summoner }: any) => ({ summoner }))(SummonerPage);