import { Card, Spin } from 'antd';
import { DollarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import './dashboard-card.css';

const DashboardCard = (props) => {
  const addCommaSeparator = (x) => {
    return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
  };

  // Si el icono se pasa como string, necesitaríamos un mapeo
  // Pero como no sabemos qué iconos se usan, asumiremos que se pasa un componente de icono
  const IconComponent = props.icon;

  return (
    <Spin spinning={props.loading}>
      <Card className="dashboard-card-container" style={{color: props.color, backgroundColor: props.background}}>
        <div className="dashboard-card" style={{backgroundColor: props.background}}>
          <div className="dashboard-card-container-title">
            <label style={{color: props.color}}>{props.title}</label>
            {IconComponent && <IconComponent style={{ fontSize: '16px', color: props.color }} />}
          </div>
          <p className="dashboard-card-big-content">{addCommaSeparator(props.totalAmount)} {props.currency}</p>
          <hr className="dashboard-card-divider"/>
          <div className="dashboard-card-footer">
            <DollarOutlined />&nbsp;
            {props.lastAmountText} <strong>{addCommaSeparator(props.lastAmount)}</strong> {props.currency}
          </div>
          <div className="dashboard-card-footer"><ClockCircleOutlined />&nbsp;{props.timestamp}</div>
        </div>
      </Card>
    </Spin>
  );
};

export default DashboardCard;