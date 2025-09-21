import { useState, useEffect } from 'react';
import { InputNumber, Descriptions, Alert, Card, Row, Col, Statistic } from 'antd';
import { thousands_separators } from '../../common/r-util';
import './sale-products-discount.css';

const SaleProductDiscount = (props) => {
  const { price, discountPercentage: initialDiscountPercentage, isDiscountEnabled, updateSaleData } = props;
  
  const [totalInitial] = useState(price);
  const [totalFinal, setTotalFinal] = useState(price);
  const [discount, setDiscount] = useState({
    percentage: 0,
    cash: 0
  });

  useEffect(() => {
    updateSaleData({
      finalPrice: totalFinal,
      discountPercentage: discount.percentage,
      discountCash: discount.cash
    });
  }, [discount, totalFinal, updateSaleData]);

  useEffect(() => {
    if (initialDiscountPercentage) {
      onChangeDiscountPercentage(initialDiscountPercentage);
    }
  }, [initialDiscountPercentage]);

  const onChangeDiscountPercentage = (value) => {
    if (value === null || value === undefined) {
      value = 0;
    }

    const discountVal = parseFloat(value);
    const discountCash = (totalInitial * (discountVal / 100)).toFixed(2);

    setDiscount({
      percentage: discountVal,
      cash: !isNaN(discountCash) ? parseFloat(discountCash) : 0,
    });
    setTotalFinal(totalInitial - discountCash);
  };

  const onChangeDiscountCash = (value) => {
    if (value === null || value === undefined) {
      value = 0;
    }

    const discountPercent = (parseFloat(value) / totalInitial * 100).toFixed(2);

    setDiscount({
      cash: parseFloat(value),
      percentage: !isNaN(discountPercent) ? parseFloat(discountPercent) : 0
    });

    setTotalFinal(totalInitial - value);
  };

  return (
    <Card 
      title="Descuentos y Total" 
      size="small" 
      className="discount-card"
      bordered={false}
    >
      {isDiscountEnabled && (
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <div className="discount-field">
              <label>Precio Original</label>
              <InputNumber 
                size="large" 
                className="discount-input" 
                min={0} 
                max={10000000} 
                value={totalInitial}
                disabled
                formatter={value => `Bs. ${thousands_separators(value)}`}
              />
            </div>
          </Col>
          <Col span={12}>
            <div className="discount-field">
              <label>Descuento %</label>
              <InputNumber 
                size="large" 
                className="discount-input" 
                onChange={onChangeDiscountPercentage} 
                min={0} 
                max={100} 
                value={discount.percentage}
                formatter={value => `${value}%`}
                parser={value => value.replace('%', '')}
              />
            </div>
          </Col>
          <Col span={12}>
            <div className="discount-field">
              <label>Descuento Bs</label>
              <InputNumber 
                size="large" 
                className="discount-input" 
                onChange={onChangeDiscountCash} 
                min={0} 
                max={10000000} 
                value={discount.cash}
                formatter={value => `Bs. ${thousands_separators(value)}`}
              />
            </div>
          </Col>
          <Col span={12}>
            <div className="discount-field">
              <label>Monto con Descuento</label>
              <InputNumber 
                size="large" 
                className="discount-input" 
                value={totalFinal}
                disabled
                formatter={value => `Bs. ${thousands_separators(value)}`}
              />
            </div>
          </Col>
        </Row>
      )}
      
      <div className="total-section">
        <Statistic
          title="TOTAL A PAGAR"
          value={totalFinal}
          precision={2}
          valueStyle={{ color: '#3f8600', fontSize: '24px' }}
          prefix="Bs."
          formatter={value => thousands_separators(value)}
        />
        <div className="total-description">
          Precio final sujeto a descuentos
        </div>
      </div>
    </Card>
  );
};

export default SaleProductDiscount;