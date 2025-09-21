import React, { useState } from 'react';
import { Row, Col, Button, InputNumber, Card, Typography, Space, Divider } from 'antd';
import { CalculatorOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function ExchangeCalculate({ price }) {
  const [exchange, setExchange] = useState(0);
  const [inputValue, setInputValue] = useState('');

  function calculate(amount) {
    const ex = price ? amount - price : 0;
    setExchange(ex);
  }

  function onChangeExchange(val) {
    setInputValue(val);
    val ? calculate(val) : setExchange(0);
  }

  function resetCalculator() {
    setExchange(0);
    setInputValue('');
  }

  const commonAmounts = [5, 10, 20, 50, 100, 200];

  return (
    <Card 
      title={
        <Space>
          <CalculatorOutlined />
          Calculadora de Cambio
        </Space>
      }
      style={{ 
        maxWidth: 600, 
        margin: '20px auto',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px'
      }}
      extra={
        <Button 
          icon={<ReloadOutlined />} 
          onClick={resetCalculator}
          size="small"
        >
          Reiniciar
        </Button>
      }
    >
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        <div>
          <Text strong style={{ marginBottom: 8, display: 'block' }}>
            Ingrese el monto a calcular:
          </Text>
          <InputNumber
            style={{ width: '100%' }}
            size="large"
            value={inputValue}
            onChange={onChangeExchange}
            placeholder="Ej: 100.00"
            min={0}
            step={0.5}
            precision={2}
            formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={value => value.replace(/\$\s?|(,*)/g, '')}
          />
        </div>

        <Divider style={{ margin: '16px 0' }}>Montos rápidos</Divider>

        <Row gutter={[8, 8]}>
          {commonAmounts.map(amount => (
            <Col xs={8} sm={6} md={4} key={amount}>
              <Button 
                style={{ width: '100%' }}
                type="primary"
                onClick={() => {
                  setInputValue(amount);
                  calculate(amount);
                }}
              >
                ${amount}
              </Button>
            </Col>
          ))}
        </Row>

        <Divider style={{ margin: '16px 0' }} />

        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12}>
            <Text strong>Precio del artículo:</Text>
          </Col>
          <Col xs={24} sm={12}>
            <Text code style={{ fontSize: '18px' }}>
              ${price?.toFixed(2) || '0.00'}
            </Text>
          </Col>

          <Col xs={24} sm={12}>
            <Text strong>Monto recibido:</Text>
          </Col>
          <Col xs={24} sm={12}>
            <Text code style={{ fontSize: '18px' }}>
              ${inputValue ? parseFloat(inputValue).toFixed(2) : '0.00'}
            </Text>
          </Col>

          <Col xs={24} sm={12}>
            <Text strong style={{ color: exchange >= 0 ? '#389e0d' : '#cf1322' }}>
              Cambio a devolver:
            </Text>
          </Col>
          <Col xs={24} sm={12}>
            <Title 
              level={3} 
              style={{ 
                margin: 0, 
                color: exchange >= 0 ? '#389e0d' : '#cf1322' 
              }}
            >
              ${exchange.toFixed(2)}
            </Title>
          </Col>
        </Row>

        {exchange < 0 && (
          <Text type="danger" style={{ display: 'block', textAlign: 'center' }}>
            El monto recibido es insuficiente. Faltan ${(-exchange).toFixed(2)}
          </Text>
        )}
      </Space>
    </Card>
  );
}