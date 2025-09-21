import { Layout } from 'antd';
import './footer.css';

const { Footer } = Layout;

const FooterApp = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Footer className="app-footer">
      Pharmacy System Inventory © {currentYear}
    </Footer>
  );
};

export default FooterApp;