import { Icon } from 'antd';

const IconLink = ({ icon, text }) => (
  <a style={{ marginRight: 9, display: 'inline', alignItems: 'center' }}>
    <Icon className="icon-shortcut-page-header" type={icon} />
    {text}
  </a>
);

const RIconLink = ({ icon, text }) => {
  return <IconLink icon={icon} text={text} />;
};

export default RIconLink;