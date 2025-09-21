import React, { useState, useEffect, useMemo, useCallback } from 'react';
import RTableComposed from '../common/r-table-composed';
import PaymentForm from './payment-form-table';
import esES from '../../assets/i18n/es_ES.json';

const TablePayment = ({
  onFetchAllPay,
  onFetchAllClient,
  onSavePay,
  onFetchOrdersByClient,
  onDelete,
  payments,
  clients,
  ordersClient,
  response,
  loading,
  counterRequest = 0
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  // Efecto para cargar datos iniciales
  useEffect(() => {
    onFetchAllPay?.();
    onFetchAllClient?.(false);
  }, [onFetchAllPay, onFetchAllClient]);

  // Memoizar las columnas para evitar re-renders innecesarios
  const columns = useMemo(() => [
    {
      title: esES.PAYMENT.ID,
      column: 'id',
      sorter: true,
      isKey: true,
    },
    {
      title: esES.PAYMENT.ORDER,
      column: 'order.id',
      sorter: true,
      search: true,
      nullable: true
    },
    {
      title: esES.PAYMENT.USER,
      column: 'user.userName',
      sorter: true,
      search: true,
      nullable: true
    },
    {
      title: esES.PAYMENT.AMOUNT,
      column: 'amount',
      sorter: true
    },
    {
      title: esES.PAYMENT.DATE,
      column: 'date',
      sorter: true,
      date: true
    },
    {
      title: esES.PAYMENT.TIME,
      column: 'time',
    },
    {
      title: esES.PAYMENT.BRANCH,
      column: 'branch.name',
      sorter: true
    },
    {
      title: esES.PAYMENT.TYPE,
      column: 'type',
      sorter: true
    },
    {
      title: esES.PAYMENT.OBSERVATION,
      column: 'observation'
    }
  ], []);

  // Componente de formulario memoizado
  const PaymentFormComponent = useCallback((data) => (
    <PaymentForm 
      loading={loading}
      save={onSavePay} 
      onFetchOrdersByClient={onFetchOrdersByClient}
      clients={clients} 
      ordersClient={ordersClient} 
      defaultData={data}
    />
  ), [loading, onSavePay, onFetchOrdersByClient, clients, ordersClient]);

  // Calcular el estado de loading
  const isLoading = useMemo(() => 
    loading || counterRequest > 0, 
    [loading, counterRequest]
  );

  return (
    <RTableComposed
      title={esES.PAYMENT.TITLE}
      form={PaymentFormComponent}
      columns={columns}
      datasources={payments}
      response={response}
      loading={isLoading}
      onDelete={onDelete}
      selectedRows={selectedRows}
      onSelectedRowsChange={setSelectedRows}
    />
  );
};

export default TablePayment;