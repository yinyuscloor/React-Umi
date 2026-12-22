import { connect } from 'umi';
import { Col, Row } from 'antd';
import styles from './index.less';

interface Hero {
  ename: number;
  cname: string;
  title: string;
  hero_type: number;
}

function HeroPage({ hero }: any) {
  const heros: Hero[] = hero.heros ?? [];

  return (
    <div className={styles.normal}>
      <Row gutter={[16, 16]}>
        {[...heros].reverse().map((item) => (
          <Col xs={12} sm={8} md={6} lg={4} key={item.ename}>
            <div className={styles.heroItem}>
              <img
                src={`https://game.gtimg.cn/images/yxzj/img201606/heroimg/${item.ename}/${item.ename}.jpg`}
                alt={item.cname}
              />
              <p>{item.cname}</p>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}

// 从全局 state 中取出 hero，注入 HeroPage，同时提供 dispatch。
// 最后默认导出连接了 Dva 数据的页面组件。
export default connect(({ hero }: any) => ({ hero }))(HeroPage);