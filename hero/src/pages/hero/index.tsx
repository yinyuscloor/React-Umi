import { connect } from 'umi';
import { Col, Row, Card, Radio } from 'antd';
import styles from './index.less';

interface Hero {
  ename: number;
  cname: string;
  title: string;
  hero_type: number;
}

const heroTypes = [
  { type: 0, name: '全部' },
  { type: 1, name: '战士' },
  { type: 2, name: '法师' },
  { type: 3, name: '坦克' },
  { type: 4, name: '刺客' },
  { type: 5, name: '射手' },
  { type: 6, name: '辅助' },
]

const radiOptions = heroTypes.map((item => ({
  value: item.type,
  label: item.name,
})))

function HeroPage({ hero, dispatch }: any) {
  const heros: Hero[] = hero.heros ?? [];
  const filterKey = hero.filterKey ?? 0;
  const visibleHeros = heros.filter(
    (item) => filterKey === 0 || item.hero_type === filterKey,
  );

  return (
    <div className={styles.normal}>
      <Card className={styles.radioPanel}>
        <Radio.Group
          options={radiOptions}
          optionType="button"
          value={hero.filterKey}
          onChange={(event) => {
            dispatch({
              type: 'hero/save',
              payload: {
                filterKey: event.target.value,
              },
            });
          }}
        />
      </Card>

      <Row gutter={[16, 16 ]}>
        {[...visibleHeros].reverse().map((item) => (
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