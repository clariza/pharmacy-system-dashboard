import React, { useState, useEffect, useCallback, useMemo, Suspense } from 'react';
import { Button, Card, Row, Col, 
  Spin, Select, DatePicker, Divider } from 'antd';
import { PrinterOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';
import RTable from '../common/r-table';
import moment from 'moment';
import './kardex.css'

import KardexPdfTemplate from './kardex-pdf-template';

// Configuración segura de pdfMake sin imports problemáticos
let pdfMake = null;
let pdfMakeReady = false;

// Función para inicializar pdfMake de forma segura
const initPdfMake = () => {
  if (pdfMakeReady) return pdfMake;

  try {
    // Intentar cargar pdfMake dinámicamente
    const pdfMakeModule = require('pdfmake/build/pdfmake');
    pdfMake = pdfMakeModule.default || pdfMakeModule;

    if (pdfMake) {
      // Intentar configurar fuentes
      try {
        const pdfFonts = require('pdfmake/build/vfs_fonts');
        if (pdfFonts?.pdfMake?.vfs) {
          pdfMake.vfs = pdfFonts.pdfMake.vfs;
        } else if (pdfFonts?.vfs) {
          pdfMake.vfs = pdfFonts.vfs;
        } else {
          // Fallback con fuentes básicas
          pdfMake.fonts = {
            Roboto: {
              normal: 'Helvetica',
              bold: 'Helvetica-Bold',
              italics: 'Helvetica-Oblique',
              bolditalics: 'Helvetica-BoldOblique'
            }
          };
        }
        pdfMakeReady = true;
      } catch (fontError) {
        console.warn('Error cargando fuentes PDF:', fontError);
        // Configurar fuentes de fallback
        pdfMake.fonts = {
          Roboto: {
            normal: 'Helvetica',
            bold: 'Helvetica-Bold',
            italics: 'Helvetica-Oblique',  
            bolditalics: 'Helvetica-BoldOblique'
          }
        };
        pdfMakeReady = true;
      }
    }
  } catch (error) {
    console.error('Error inicializando pdfMake:', error);
    // Crear mock básico para evitar errores
    pdfMake = {
      createPdf: () => ({
        open: () => alert('Error: No se puede generar el PDF. Recarga la página.'),
        download: () => alert('Error: No se puede descargar el PDF. Recarga la página.')
      })
    };
    pdfMakeReady = false;
  }

  return pdfMake;
};

const dateFormatQuery = 'YYYY-MM-DD HH:mm:ss';
const { Option, OptGroup } = Select;

// Custom hook para manejar localStorage de manera más segura
const useUser = () => {
  return useMemo(() => {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  }, []);
};

// Componente de fallback para Suspense
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '400px' 
  }}>
    <Spin size="large" tip="Cargando Kardex..." />
  </div>
);

const KardexComposed = (props) => {
  const user = useUser();
  
  // Estado del componente
  const [startDateSelected, setStartDateSelected] = useState(
    moment().startOf('month').format(dateFormatQuery)
  );
  const [endDateSelected, setEndDateSelected] = useState(
    moment().endOf('month').format(dateFormatQuery)
  );
  const [productId, setProductId] = useState(undefined);

  // Columnas memoizadas
  const columns = useMemo(() => [{
    title: esES.INVENTORY.ID,
    column: 'id',
  }, {
    title: esES.INVENTORY.BARCODE,
    column: 'barcode',
  }, {
    title: esES.INVENTORY.PRODUCT,
    column: 'product',
  }, {
    title: esES.INVENTORY.WAREHOUSE,
    column: 'warehouse'
  }, {
    title: esES.INVENTORY.DATE_CREATED,
    column: 'datetime',
    date: true
  }, {
    title: esES.INVENTORY.INPUT.TITLE,
    column: 'input',
  }, {
    title: esES.INVENTORY.OUTPUT.TITLE,
    column: 'output',
  }], []);

  // Función para poblar el kardex
  const populateKardex = useCallback((startDate, endDate, productIdParam) => {
    if (productIdParam) {
      props.onFetchKardexByProductAndDate(startDate, endDate, productIdParam);
    } else {
      props.onFetchKardexByProductAndDate(startDate, endDate);
    }
  }, [props]);

  // Effect para carga inicial
  useEffect(() => {
    props.onFecthAllProductsBuy();
    props.onFetchKardexByProductAndDate(startDateSelected, endDateSelected);
  }, [props, startDateSelected, endDateSelected]);

  // Handlers memoizados
  const onChangeStartDate = useCallback((date, dateString) => {
    if (dateString) {
      const startDate = moment(dateString).format(dateFormatQuery);
      setStartDateSelected(startDate);
      populateKardex(startDate, endDateSelected, productId);
    }
  }, [endDateSelected, productId, populateKardex]);

  const onChangeEndDate = useCallback((date, dateString) => {
    if (dateString) {
      const endDate = moment(dateString).add(23, 'hours').add(59, 'minutes').format(dateFormatQuery);
      setEndDateSelected(endDate);
      populateKardex(startDateSelected, endDate, productId);
    }
  }, [startDateSelected, productId, populateKardex]);

  const handleProductChange = useCallback((value) => {
    setProductId(value);
    populateKardex(startDateSelected, endDateSelected, value);
  }, [startDateSelected, endDateSelected, populateKardex]);

  const onClickPrint = useCallback(() => {
    if (Array.isArray(props.kardex) && props.kardex.length > 0 && user) {
      try {
        // Inicializar pdfMake si no está listo
        const pdfInstance = initPdfMake();
        
        if (!pdfInstance || !pdfMakeReady) {
          alert('Error: No se puede generar el PDF. Por favor, recarga la página e intenta nuevamente.');
          return;
        }

        // Crear template y generar PDF
        const template = new KardexPdfTemplate(
          startDateSelected, 
          endDateSelected, 
          props.kardex, 
          user.name
        );

        if (template.docDefinition) {
          pdfInstance.createPdf(template.docDefinition).open();
        } else {
          throw new Error('No se pudo generar la definición del documento');
        }
        
      } catch (error) {
        console.error('Error generando PDF:', error);
        alert(`Error generando el reporte PDF: ${error.message || 'Error desconocido'}`);
      }
    } else {
      // Mensajes específicos para diferentes casos
      if (!props.kardex || props.kardex.length === 0) {
        alert('No hay datos en el kardex para generar el reporte.');
      } else if (!user) {
        alert('Información de usuario no disponible. Por favor, inicia sesión nuevamente.');
      }
    }
  }, [props.kardex, startDateSelected, endDateSelected, user]);

  // Componente de grupo de productos memoizado
  const ProductGroup = useMemo(() => {
    if (!props.uniqueInputProducts) return null;

    return (
      <OptGroup label={esES.INVENTORY.PRODUCT}>
        {props.uniqueInputProducts.map(p => (
          <Option key={p.productId} value={p.productId}>
            {toPascalCase(p.productName)}
          </Option>
        ))}
      </OptGroup>
    );
  }, [props.uniqueInputProducts]);

  // Valores de fecha memoizados
  const startDateValue = useMemo(() => 
    moment(new Date(startDateSelected), dateFormatQuery), 
    [startDateSelected]
  );

  const endDateValue = useMemo(() => 
    moment(new Date(endDateSelected), dateFormatQuery), 
    [endDateSelected]
  );

  // Check si se puede imprimir
  const canPrint = useMemo(() => 
    Array.isArray(props.kardex) && props.kardex.length > 0,
    [props.kardex]
  );

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Card title={esES.INVENTORY.KARDEX}>
        <Row gutter={[24, 24]} justify="end">
          <Col>
            <label className="from-to-label">{esES.INVENTORY.FROM}</label>
            <DatePicker 
              value={startDateValue} 
              onChange={onChangeStartDate}
            />
            <Divider type="vertical"/>
            <label className="from-to-label">{esES.INVENTORY.TO}</label>
            <DatePicker 
              value={endDateValue} 
              onChange={onChangeEndDate}
            />
          </Col>
          <Col>
            <Select 
              className="kardex-product"
              showSearch
              optionFilterProp="children"
              allowClear={true}
              onChange={handleProductChange} 
              name="product" 
              placeholder={esES.INVENTORY.PRODUCT}
            >
              {ProductGroup} 
            </Select>
          </Col>
        </Row>
        
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <Spin tip={esES.TABLE.SPINNER} spinning={props.loading}>
              <RTable 
                columns={columns}
                datasources={props.kardex}
              />
            </Spin>
          </Col>
        </Row>
        
        <Row gutter={[24, 24]} justify="center">
          <Col>
            <Button 
              type="primary" 
              size="large" 
              disabled={!canPrint} 
              onClick={onClickPrint}
              icon={<PrinterOutlined />}
            >
              {esES.INVENTORY.PRINT}
            </Button>
          </Col>
        </Row>
      </Card>
    </Suspense>
  );
};

export default KardexComposed;