import { Descriptions, Alert } from 'antd';
import { thousands_separators } from '../../common/r-util';
import './sale-products-result.css';

const SaleProductResult = ({ price }) => {
  return (
    <Descriptions 
      bordered 
      column={1} 
      size="small" 
      className="description-container"
    >
      <Descriptions.Item label="TOTAL">
        <Alert
          message={`${thousands_separators(price)} Bs.`}
          description="Precio final sujeto a descuentos."
          type="warning"
          showIcon
        />
      </Descriptions.Item>
    </Descriptions>
  );
};

export default SaleProductResult;