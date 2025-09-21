import { useState, useEffect, useContext, useCallback, useActionState } from 'react';
import { Layout, Spin, message } from 'antd';
import { generateEmptyProducts } from './../../common/r-util';
import SaleToolbar from './../sale-toolbar/SaleToolbar';
import SaleProductList from './../sale-products-list/SaleProductList';
import SaleProductConfirmModal from './../sale-products-confirm/SaleProductsConfirmModal';
import SaleContext from './../sale-products-context';
import SalePdfTemplate from './../sale-pdf-template/';
import pdfMake from 'pdfmake/build/pdfmake';

// Importar y configurar fuentes manualmente
try {
  const pdfFonts = require('pdfmake/build/vfs_fonts');
  pdfMake.vfs = pdfFonts.pdfMake.vfs || pdfFonts.vfs;
} catch (error) {
  console.error('Error al cargar fuentes PDF:', error);
}

const { Content } = Layout;
const USER = JSON.parse(localStorage.getItem('user'));

const EMPTY_SALE = {
  client: undefined,
  userId: USER ? USER.id : '',
  warehouseId: USER ? USER.warehouseId : '',
  typePay: 'cash',
  description: undefined,
  selectedProducts: generateEmptyProducts(5, 'id'),
  totalPrice: 0,
  finalPrice: 0,
  discountPercentage: 0,
  discountCash: 0
};

export default function SalePane() {
  const { warehouseProducts, loading, saveSaleData, response } = useContext(SaleContext);

  const [visibleModal, setVisibleModal] = useState(false);
  const [saleData, setSaleData] = useState(EMPTY_SALE);
  const [searchProductCriteria, setSearchProductCriteria] = useState(undefined);

  // Usar useActionState para manejar el estado de las acciones
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      try {
        const formatedData = formatSaleData(saleData);
        await saveSaleData(formatedData);
        const template = new SalePdfTemplate(USER, saleData);
        pdfMake.createPdf(template.docDefinition).open();
        return null;
      } catch (err) {
        return err.message;
      }
    },
    null
  );

  const handleKeyPress = useCallback((event) => {
    switch(event.key) {
      case 'F3':
        //Search by commercial name 
        setSearchProductCriteria('name');
        break;
      case 'F4':
        //Search by active
        setSearchProductCriteria('active');
        break;
      default:
        break;
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);

    // remove the event listener
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  useEffect(() => {
    if (response && response.status && response.status === 201) {
      setSaleData(EMPTY_SALE);
      setVisibleModal(false);
      message.success('Venta guardada exitosamente');
    }
  }, [response]);

  function getCalculatedPrice(selectedProducts) {
    let price = 0;
    if (Array.isArray(selectedProducts)) {
      selectedProducts.forEach(p => {
        if (p.total) {
          price += parseFloat(p.total);
        }
      });
    }

    return price;
  }

  function addEmptyProduct() {
    setSaleData({
      ...saleData, 
      selectedProducts: [...saleData.selectedProducts, 
        { id: Date.now() }
      ]
    });
  }

  function addProductSelectedById(recordId, productId, products) {
    if (recordId && productId) {
      const product = products.find(p => String(p.id) === String(productId));
      if (product) {
        const existProduct = saleData.selectedProducts.find(p => String(p.id) === String(product.id));
        let updatedProductsSel = [];

        if (existProduct) {
          updatedProductsSel = saleData.selectedProducts.map(p => {
            if (p.id === existProduct.id) {
              const quantity = parseFloat(existProduct.quantity) + 1;
              const total = parseFloat(product.salePrice) * quantity;

              return {...product, quantity, total};
            }

            if (p.id === recordId) {
              return { id: Date.now() };
            }

            return p;
          });
        } else {
          updatedProductsSel = saleData.selectedProducts.map(p => {
            if (p.id === recordId) {
              const quantity = 1;
              const total = parseFloat(product.salePrice);

              return {...product, quantity, total};
            }

            return p;
          });
        }

        const priceProductsSelected = getCalculatedPrice(updatedProductsSel);

        setSaleData({
          ...saleData, 
          selectedProducts: updatedProductsSel,
          totalPrice: priceProductsSelected
        });
      }
    }
  }

  function clearProductSelectedById(recordId) {
    if (recordId) {
      const { selectedProducts } = saleData;
      const product = selectedProducts.find(p => String(p.id) === String(recordId));
      if (product) {
        const updatedProductsSel = selectedProducts.map(p => {
          if (p.id === recordId) {
            return { id: Date.now() };
          }

          return p;
        });

        const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
        setSaleData({
          ...saleData, 
          selectedProducts: updatedProductsSel,
          totalPrice: priceProductsSelected
        });
      }
    }
  }

  function removeSelectedProduct(selected) {
    const updatedProductsSel = [...saleData.selectedProducts.filter(p => p.id !== selected.id)];
    const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
    setSaleData({
      ...saleData,
      selectedProducts: updatedProductsSel,
      totalPrice: priceProductsSelected
    });
  }

  function isValidProduct(product) {
    return product && saleData.selectedProducts.find(p => p.id === product.id);
  }

  function updateProductSelected(selected, values) {
    if (isValidProduct(selected)) {
      const updatedProductsSel = saleData.selectedProducts.map(product => {
        return product.id === selected.id ? {...product, ...values} : product;
      });

      const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
      setSaleData({
        ...saleData,
        selectedProducts: updatedProductsSel,
        totalPrice: priceProductsSelected
      });
    }
  }

  function updateSaleData(data) {
    setSaleData({...saleData, ...data });
  }

  function formatSaleData(data) {
    if (data.selectedProducts) {
      const products = data.selectedProducts.filter(p => p.id && p.name);
      const result = {...data, products};
      delete result.selectedProducts;

      return result;
    }

    return data;
  }

  function onSaveSale() {
    submitAction();
  }

  return (
    <Layout>
      <Content style={{backgroundColor: '#fff'}}>
        <Spin size="large" spinning={loading || isPending} tip="Cargando...">
          {error && <div style={{color: 'red', padding: '10px'}}>Error: {error}</div>}
          <SaleToolbar 
            selectedProducts={saleData.selectedProducts} 
            setVisible={setVisibleModal}
            addEmptyProduct={addEmptyProduct}
          />
          <SaleProductList
            products={warehouseProducts}
            selectedProducts={saleData.selectedProducts}
            addProductSelectedById={addProductSelectedById}
            clearProductSelectedById={clearProductSelectedById}
            updateProductSelected={updateProductSelected}
            removeSelectedProduct={removeSelectedProduct}
            searchProductCriteria={searchProductCriteria}
          />
          <SaleProductConfirmModal 
            updateSaleData={updateSaleData}
            totalPrice={saleData.totalPrice}
            finalPrice={saleData.finalPrice}
            discountPercentage={saleData.client ? 
              saleData.client.discountPercentage : 0}
            visible={visibleModal}
            onSaveSale={onSaveSale}
            loading={loading || isPending}
            onClose={() => setVisibleModal(false)}
          />
        </Spin>
      </Content>
    </Layout> 
  );
}