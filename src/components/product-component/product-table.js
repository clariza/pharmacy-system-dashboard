import { useState, useEffect, useRef } from 'react';
import { Spin } from 'antd';
import RTableComposed from '../common/r-table-composed';
import equal from 'fast-deep-equal';
import FormProduct from './product-form';
import esES from './es_ES.json';

const TableProduct = ({ 
  onFetchAllProduct = () => console.warn('onFetchAllProduct no está definida'), 
  onFetchAllMark = () => console.warn('onFetchAllMark no está definida'), 
  products = [], 
  marks = [], 
  response = null, 
  onSaveProduct = () => console.warn('onSaveProduct no está definida'), 
  onDelete = () => console.warn('onDelete no está definida') 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const prevProductsRef = useRef();
  const hasFetchedData = useRef(false);

  useEffect(() => {
    // Evitar llamadas múltiples en desarrollo con React Strict Mode
    if (!hasFetchedData.current) {
      if (typeof onFetchAllProduct === 'function') {
        onFetchAllProduct();
      } else {
        console.error('onFetchAllProduct is not a function');
      }
      
      if (typeof onFetchAllMark === 'function') {
        onFetchAllMark();
      } else {
        console.error('onFetchAllMark is not a function');
      }
      
      hasFetchedData.current = true;
    }
  }, [onFetchAllProduct, onFetchAllMark]);

  useEffect(() => {
    if (products && !equal(products, prevProductsRef.current)) {
      const length = products.length;
      const allWithClass = Array.from(
        document.getElementsByClassName('ant-table-placeholder')
      );

      if (allWithClass.length > 0 && length > 0) {
        const timer = setTimeout(() => {
          setLoading(false);
        }, 5000);
        return () => clearTimeout(timer);
      } else {
        setLoading(false);
      }
    }
    prevProductsRef.current = products;
  }, [products]);

  const columns = [
    {
      title: esES.PRODUCT.ID,
      column: 'id',
      sorter: true,
      isKey: true,
    }, {
      title: esES.PRODUCT.BARCODE,
      column: 'barcode',
      search: true,
      nullable: true
    }, {
      title: esES.PRODUCT.NAME,
      column: 'name',
      sorter: true,
      search: true
    }, {
      title: esES.PRODUCT.ACTIVE,
      column: 'active',
      sorter: true,
      search: true,
      nullable: true
    }, {
      title: esES.PRODUCT.MARK,
      column: 'mark.name',
      sorter: true,
      search: true,
      nullable: true
    }, {
      title: esES.PRODUCT.DESCRIPTION,
      column: 'description'
    }, {
      title: esES.PRODUCT.OPERATION,
      action: true
    },
  ];

  return (
    <Spin tip="Cargando..." spinning={loading}>
      <RTableComposed
        title={esES.PRODUCT.TITLE}
        form={data => <FormProduct 
          save={onSaveProduct}
          marks={marks}
          defaultData={data}/>}
        columns={columns}
        datasources={products}
        response={response}
        onDelete={onDelete}>
      </RTableComposed>
    </Spin>
  );
};

export default TableProduct;