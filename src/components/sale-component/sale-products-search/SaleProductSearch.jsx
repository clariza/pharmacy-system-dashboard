import React, { useState } from 'react';
import { Collapse } from 'antd';
import SaleProductGrid from './../sale-products-grid/SaleProductsGrid';
import SearchFieldProduct from './SearchFieldProduct';
import './sale-products-search.css';

const { Panel } = Collapse;

export default function SaleProductSearch({ products }) {

  const [filteredProducts, setFilteredProducts] = useState([]);

  return (
    <Collapse className="panel-sale-product-search">
      <Panel header="Buscar Items">
        <SearchFieldProduct 
          products={products}
          setFilteredProducts={setFilteredProducts}
        />
        <SaleProductGrid products={filteredProducts}/>
      </Panel>
    </Collapse>
  );
}