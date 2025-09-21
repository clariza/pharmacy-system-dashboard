import { Card, Descriptions, Row, Col, Statistic, Tag, Divider } from 'antd';
import { ShoppingOutlined, BarcodeOutlined, AppstoreOutlined, ShopOutlined } from '@ant-design/icons';

const DescriptionProductTable = ({ product, warehouseAvailability }) => {
  return (
    <div className="product-detail-container">
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card 
            title={
              <span>
                <ShoppingOutlined style={{ marginRight: 8 }} />
                Información del Producto
              </span>
            }
            bordered={false}
            className="product-info-card"
          >
            <Descriptions bordered column={1} size="middle">
              <Descriptions.Item 
                label={
                  <span>
                    <AppstoreOutlined style={{ marginRight: 4 }} />
                    Nombre
                  </span>
                }
              >
                {product?.name || 'No especificado'}
              </Descriptions.Item>
              
              <Descriptions.Item 
                label={
                  <span>
                    <BarcodeOutlined style={{ marginRight: 4 }} />
                    Código de barras
                  </span>
                }
              >
                {product?.barcode ? (
                  <Tag color="blue">{product.barcode}</Tag>
                ) : (
                  'No especificado'
                )}
              </Descriptions.Item>
              
              <Descriptions.Item 
                label={
                  <span>
                    <AppstoreOutlined style={{ marginRight: 4 }} />
                    Estado
                  </span>
                }
              >
                {product?.active ? (
                  <Tag color="green">Activo</Tag>
                ) : (
                  <Tag color="red">Inactivo</Tag>
                )}
              </Descriptions.Item>
              
              <Descriptions.Item 
                label={
                  <span>
                    <ShopOutlined style={{ marginRight: 4 }} />
                    Marca
                  </span>
                }
              >
                {product?.mark?.name ? (
                  <Tag color="purple">{product.mark.name}</Tag>
                ) : (
                  'No especificada'
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>
      
      <Divider />
      
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card 
            title={
              <span>
                <ShopOutlined style={{ marginRight: 8 }} />
                Disponibilidad en Almacenes
              </span>
            }
            bordered={false}
            className="availability-card"
          >
            <Descriptions bordered column={1} size="middle">
              {warehouseAvailability?.map(wa => (
                <Descriptions.Item 
                  label={wa.warehouseName} 
                  key={wa.warehouseId}
                >
                  <Statistic
                    value={wa.availability}
                    valueStyle={{
                      color: wa.availability > 0 ? '#3f8600' : '#cf1322',
                      fontSize: '16px'
                    }}
                    suffix="unidades"
                  />
                </Descriptions.Item>
              ))}
            </Descriptions>
            
            {(!warehouseAvailability || warehouseAvailability.length === 0) && (
              <div style={{ textAlign: 'center', padding: '16px', color: '#8c8c8c' }}>
                No hay información de disponibilidad
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DescriptionProductTable;