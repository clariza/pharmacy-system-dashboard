import React, { useContext, useEffect, useState } from 'react';
import { 
  Spin, 
  Card, 
  Divider, 
  AutoComplete, 
  Row, 
  Col, 
  DatePicker, 
  Button, 
  Descriptions 
} from 'antd';
import RTable from './../common/r-table';
import SaleContext from './../sale-component/sale-products-context';
import './inventory-output.css';

const { RangePicker } = DatePicker;
const { Option } = AutoComplete;

const columns = [
  // ... (columnas se mantienen igual)
];

const MAX_LENGTH_RESULT = 20;

export default function TabQueryOutput(props) {
  const { loading, response, onQueryOutputs } = useContext(SaleContext);
  const [filterProducts, setFilterProducts] = useState([]);
  const [filterMarks, setFilterMarks] = useState([]);
  const [filterWarehouses, setFilterWarehouses] = useState([]);
  const [product, setProduct] = useState({ id: undefined });
  const [mark, setMark] = useState({ id: undefined });
  const [warehouse, setWarehouse] = useState({ id: undefined });
  const [dateRange, setDateRange] = useState([undefined, undefined]);
  const [totalCosts, setTotalCosts] = useState(0);
  const [totalRevenues, setTotalRevenues] = useState(0);

  // Cálculo de totales con useMemo para optimización
  useEffect(() => {
    if (Array.isArray(props.queryOutputs) && props.queryOutputs.length > 0) {
      const { totalCosts: costs, totalRevenues: revenues } = props.queryOutputs.reduce(
        (acc, item) => {
          acc.totalCosts += (item.buyPrice * item.quantity);
          acc.totalRevenues += (item.salePrice * item.quantity);
          return acc;
        },
        { totalCosts: 0, totalRevenues: 0 }
      );
      
      setTotalCosts(costs);
      setTotalRevenues(revenues);
    } else {
      setTotalCosts(0);
      setTotalRevenues(0);
    }
  }, [props.queryOutputs]);

  // Función genérica para manejar autocomplete
  const handleAutocompleteChange = (val, fieldName) => {
    if (!val) {
      switch(fieldName) {
        case 'product':
          setProduct({ id: undefined });
          break;
        case 'mark':
          setMark({ id: undefined });
          break;
        case 'warehouse':
          setWarehouse({ id: undefined });
          break;
        default:
          break;
      }
    }
  };

  // Función genérica para búsqueda
  const handleSearch = (searchText, dataArray, setFilterFunction) => {
    if (searchText) {
      const result = dataArray.filter(item =>
        item.name.toLowerCase().startsWith(searchText.toLowerCase())
      );
      setFilterFunction(result.slice(0, MAX_LENGTH_RESULT));
    } else {
      setFilterFunction([]);
    }
  };

  // Función genérica para selección
  const handleSelect = (idStr, filterArray, setFunction) => {
    const foundItem = filterArray.find(item => String(item.id) === idStr);
    if (foundItem) {
      setFunction(foundItem);
    }
  };

  const handleRangeChange = (dates) => {
    if (dates && dates.length === 2) {
      setDateRange([
        dates[0]?.format('YYYY-MM-DD'),
        dates[1]?.format('YYYY-MM-DD')
      ]);
    } else {
      setDateRange([undefined, undefined]);
    }
  };

  const clickQueryOutputs = () => {
    if (typeof onQueryOutputs === 'function') {
      onQueryOutputs({ 
        startDate: dateRange[0], 
        endDate: dateRange[1], 
        productId: product.id, 
        warehouseId: warehouse.id, 
        markId: mark.id 
      });
    }
  };

  // Renderizado de opciones con useMemo para optimización
  const optProducts = React.useMemo(() => 
    filterProducts.map(pr => (
      <Option key={String(pr.id)} value={String(pr.id)}>
        {pr.name}
      </Option>
    )), [filterProducts]
  );

  const optMarks = React.useMemo(() =>
    filterMarks.map(m => (
      <Option key={String(m.id)} value={String(m.id)}>
        {m.name}
      </Option>
    )), [filterMarks]
  );

  const optWarehouses = React.useMemo(() =>
    filterWarehouses.map(wh => (
      <Option key={String(wh.id)} value={String(wh.id)}>
        {wh.name}
      </Option>
    )), [filterWarehouses]
  );

  return (
    <Spin tip="Cargando..." spinning={loading}>
      <Card title="Consultas Salidas Inventario">
        <Row gutter={[8, 18]}>
          <Col xs={24} sm={24} md={24} lg={7} xl={7}>
            <AutoComplete 
              allowClear={true}
              onSearch={(text) => handleSearch(text, props.products || [], setFilterProducts)}
              onSelect={(id) => handleSelect(id, filterProducts, setProduct)}
              onChange={(val) => handleAutocompleteChange(val, 'product')}
              options={optProducts}
              className="autocomplete-query-outputs" 
              size="large" 
              placeholder="Item"
            />
          </Col>
          <Col xs={24} sm={24} md={24} lg={4} xl={4}>
            <AutoComplete
              allowClear={true}
              onSearch={(text) => handleSearch(text, props.marks || [], setFilterMarks)}
              onSelect={(id) => handleSelect(id, filterMarks, setMark)}
              onChange={(val) => handleAutocompleteChange(val, 'mark')}
              options={optMarks}
              className="autocomplete-query-outputs" 
              size="large" 
              placeholder="Línea"
            />
          </Col>
          <Col xs={24} sm={24} md={24} lg={4} xl={4}>
            <AutoComplete 
              allowClear={true}
              onSearch={(text) => handleSearch(text, props.warehouses || [], setFilterWarehouses)}
              onSelect={(id) => handleSelect(id, filterWarehouses, setWarehouse)}
              onChange={(val) => handleAutocompleteChange(val, 'warehouse')}
              options={optWarehouses}
              className="autocomplete-query-outputs" 
              size="large" 
              placeholder="Almacen"
            />
          </Col>
          <Col xs={24} sm={24} md={24} lg={6} xl={6}>
            <RangePicker onChange={handleRangeChange} size="large" />
          </Col>
          <Col xs={24} sm={24} md={24} lg={3} xl={3}>
            <Button 
              size="large" 
              type="primary" 
              icon="search" 
              onClick={clickQueryOutputs}
              loading={loading}
            >
              Consultar
            </Button>
          </Col>
        </Row>
        <Row gutter={[8, 18]}>
          <Col span={24}>
            <Descriptions bordered title="Resultados">
              <Descriptions.Item label="Total Gasto">
                {totalCosts.toFixed(2)} Bs.
              </Descriptions.Item>
              <Descriptions.Item label="Total Ganancia">
                {totalRevenues.toFixed(2)} Bs.
              </Descriptions.Item>
              <Descriptions.Item label="Beneficio Neto">
                {(totalRevenues - totalCosts).toFixed(2)} Bs.
              </Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
      </Card>
      <Divider />
      <RTable
        columns={columns}
        response={response}
        loading={loading}
        dataSource={props.queryOutputs || []}
      />
    </Spin>
  );
}