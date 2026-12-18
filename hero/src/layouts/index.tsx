import { Layout, Menu } from 'antd';
import { Link, Outlet, useLocation } from 'umi';
import styles from './index.less';

const { Header, Content, Footer } = Layout;

const items = [
  { key: '/hero', label: <Link to="/hero">英雄</Link>},
  { key: '/item', label: <Link to="/item">局内道具</Link>},
  { key: '/summoner', label: <Link to="/summoner">召唤师技能</Link>},
]

export default function BasicLayout() {
  const { pathname } = useLocation();

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.logo}>王者荣耀资料库</div>
        <Menu
          className={styles.menu}
          theme='dark' 
          mode='horizontal' 
          items={items} 
          selectedKeys={[pathname]}
        />
      </Header>

      <Content className={styles.content}> 
        <div className={styles.panel}>
          <Outlet />
        </div>
      </Content>

      <Footer className={styles.footer}>Umi 4 入门教程</Footer>
    </Layout>
  );
}
