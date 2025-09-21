import { useState, useEffect } from 'react';
import { Col, Row, Table, Tag, DatePicker, Divider, Radio } from 'antd';
import { 
  XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend,
  BarChart, Bar, Area, AreaChart,
  ResponsiveContainer
} from 'recharts';
import DashboardCard from './../dashboard-card/dashboard-card';

import moment from 'moment';
import 'moment/locale/es';
import './dashboard.css';

// Configuración de moment
moment.locale('es');
const dateFormatQuery = 'YYYY-MM-DD';
const currentDate = moment(new Date()).format('hh:mm dddd DD, MMMM YYYY');

const columns = [{
  title: 'Producto',
  dataIndex: 'productName',
  key: 'productName'
}, {
  title: 'Cantidad',
  dataIndex: 'quantity',
  key: 'quantity'
}, {
  title: 'Expiración',
  dataIndex: 'expiration',
  key: 'expiration',
  render: text => (
    <span>
      <Tag color="red">
        {text.toUpperCase()}
      </Tag>
    </span>
  )
}];

const Dashboard = (props) => {
  const [period, setPeriod] = useState('month');
  const [isPeriodEnabled, setIsPeriodEnabled] = useState(false);
  const [startDateSelected, setStartDateSelected] = useState(
    moment().startOf('month').format(dateFormatQuery)
  );
  const [endDateSelected, setEndDateSelected] = useState(
    moment().endOf('month').format(dateFormatQuery)
  );

  useEffect(() => {
    populateCharts(
      moment().startOf('month').format(dateFormatQuery), 
      moment().endOf('month').format(dateFormatQuery)
    );
  }, []);

  const populateCharts = (startDate, endDate) => {
    props.onFetchAccountsByBranchAndDate(startDate, endDate);
    props.onFetchSalesByUser(startDate, endDate);
    props.onFetchSalesByProduct(startDate, endDate);
    props.onFetchIncomesByMarblingOrder(startDate, endDate);
    props.onFecthIncomesByGravestoneOrder(startDate, endDate);
    props.onFetchIncomesByDate(startDate, endDate);
    props.onFecthExpensesByDate(startDate, endDate);
    props.onFetchClientAccountDebtByDate(startDate, endDate);
    props.onFetchPaysByDate(startDate, endDate);
    props.onFetchExpiredProducts();
  };

  const onChangePeriod = (e) => {
    if (e?.target?.value) {
      let startDate = new Date();
      let endDate = new Date();
      let enablePeriod = false;

      if (period !== e.target.value) {
        if (e.target.value === 'day') {
          startDate = moment().format(dateFormatQuery);
          endDate = moment().add(1, 'days').format(dateFormatQuery);
        } else {
          if (e.target.value === 'other') {
            enablePeriod = true;
            startDate = moment().add(1, 'days').format(dateFormatQuery);
            endDate = moment().add(1, 'days').format(dateFormatQuery);
          } else {
            startDate = moment().startOf(e.target.value).format(dateFormatQuery);
            endDate = moment().endOf(e.target.value).format(dateFormatQuery);
          }
        }

        setStartDateSelected(startDate);
        setEndDateSelected(endDate);
        setIsPeriodEnabled(enablePeriod);
        setPeriod(e.target.value);

        populateCharts(startDate, endDate);
      }
    }
  };

  const onChangeStartDate = (date, dateString) => {
    if (dateString) {
      const startDate = moment(dateString).add(1, 'days').format(dateFormatQuery);
      setPeriod('other');
      setStartDateSelected(startDate);
      populateCharts(startDate, endDateSelected);
    }
  };

  const onChangeEndDate = (date, dateString) => {
    if (dateString) {
      const endDate = moment(dateString).add(1, 'days').format(dateFormatQuery);
      setPeriod('other');
      setEndDateSelected(endDate);
      populateCharts(startDateSelected, endDate);
    }
  };

  // Transformación de datos
  const accountsByBranchAndDateData = props.accountingRecordsByBranchAndDate?.map(data => ({
    Producto: data.product,
    Compras: data.buys,
    Ventas: data.sales
  })) || [];

  const salesByUser = props.salesByUser?.map(data => ({
    Usuario: data.user,
    Cantidad: data.quantity,
    Monto: data.amount
  })) || [];

  const salesByProduct = props.salesByProduct?.map(data => ({
    Producto: data.name,
    Cantidad: data.amount
  })) || [];

  const incomesByDate = props.incomesByDate ? {
    totalAmount: props.incomesByDate.totalAmount || '0',
    date: props.incomesByDate.date ? moment(new Date(props.incomesByDate.date)).format('ll') : '',
    lastAmount: props.incomesByDate.lastAmount || '0'
  } : {
    totalAmount: 0,
    date: currentDate,
    lastAmount: 0
  };

  const expensesByDate = props.expensesByDate ? {
    totalAmount: props.expensesByDate.totalAmount || '',
    date: props.expensesByDate.date ? moment(new Date(props.expensesByDate.date)).format('ll') : '',
    lastAmount: props.expensesByDate.lastAmount || ''
  } : {
    totalAmount: 0,
    date: currentDate,
    lastAmount: 0
  };

  const clientAccountDebtByDate = props.clientAccountDebtByDate?.length > 0 ? {
    totalAmount: props.clientAccountDebtByDate[0].totalAmount,
    date: moment(new Date(props.clientAccountDebtByDate[0].date)).format('ll'),
    lastAmount: props.clientAccountDebtByDate[0].lastAmount
  } : {
    totalAmount: 0,
    date: currentDate,
    lastAmount: 0
  };

  const paysByDate = props.paysByDate?.length > 0 ? {
    totalAmount: props.paysByDate[0].totalAmount,
    date: moment(new Date(props.paysByDate[0].date + ' ' + props.paysByDate[0].time)).format('LLL'),
    lastAmount: props.paysByDate[0].lastAmount
  } : {
    totalAmount: 0,
    date: currentDate,
    lastAmount: 0
  };

  const expiredProducts = props.expired?.map(ep => ({
    ...ep, 
    expiration: moment(new Date(ep.expiration)).format('MMMM YYYY').toUpperCase()
  })) || [];

  return (
    <div className="dashboard-container">
      <Row gutter={[16, 16]} className="dashboard-layout-row">
        {isPeriodEnabled && 
        <Col sm={24} md={24} lg={12} xl={12}>
          <label className="dashboard-period-label">Periodo:</label>
          <DatePicker 
            value={moment(new Date(startDateSelected), dateFormatQuery)} 
            disabled={!isPeriodEnabled}
            onChange={onChangeStartDate}
          />
          <Divider type="vertical"/>
          <DatePicker 
            value={moment(new Date(endDateSelected), dateFormatQuery)} 
            disabled={!isPeriodEnabled}
            onChange={onChangeEndDate}
          />
        </Col>}
        <Col sm={24} md={24} lg={isPeriodEnabled ? 12 : 24} xl={isPeriodEnabled ? 12 : 24}>
          <Radio.Group onChange={onChangePeriod} value={period} buttonStyle="solid">
            <Radio.Button value="day">D&iacute;a</Radio.Button>
            <Radio.Button value="week">Semana</Radio.Button>
            <Radio.Button value="month">Mes</Radio.Button>
            <Radio.Button value="year">A&ntilde;o</Radio.Button>
            <Radio.Button value="other">Otro...</Radio.Button>
          </Radio.Group>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col sm={24} md={24} lg={12} xl={6}>
          <DashboardCard 
            title="Total Ventas"
            icon="check"
            currency="Bs"
            timestamp={incomesByDate.date}
            totalAmount={incomesByDate.totalAmount}
            color="#FFF"
            background="#02D68F"
            loading={props.loading}
            lastAmountText="&Uacute;ltima Venta"
            lastAmount={incomesByDate.lastAmount}
          />
        </Col>
        <Col sm={24} md={24} lg={12} xl={6}>
          <DashboardCard 
            title="Total Gastos"
            icon="exclamation-circle"
            currency="Bs"
            timestamp={expensesByDate.date}
            totalAmount={expensesByDate.totalAmount}
            color="#FFF"
            background="#FF3D71"
            loading={props.loading}
            lastAmountText="&Uacute;ltimo Gasto"
            lastAmount={expensesByDate.lastAmount}
          />
        </Col>
        <Col sm={24} md={24} lg={12} xl={6}>
          <DashboardCard 
            title="Total por Cobrar"
            icon="warning"
            currency="Bs"
            timestamp={clientAccountDebtByDate.date}
            totalAmount={clientAccountDebtByDate.totalAmount}
            color="#FFF"
            background="#F29B15"
            loading={props.loading}
            lastAmountText="&Uacute;ltimo Cr&eacute;dito"
            lastAmount={clientAccountDebtByDate.lastAmount}
          />
        </Col>
        <Col sm={24} md={24} lg={12} xl={6}>
          <DashboardCard 
            title="Total Pagos"
            icon="dollar"
            currency="Bs"
            timestamp={paysByDate.date}
            totalAmount={paysByDate.totalAmount}
            color="#FFF"
            background="#00C0EF"
            loading={props.loading}
            lastAmountText="&Uacute;ltimo P&aacute;go"
            lastAmount={paysByDate.lastAmount}
          />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col sm={24} md={24} lg={12} xl={12}>
          <h4 className="dashboard-title-charts">Ventas por Producto</h4>
          <div className="chart-container-small">
            <ResponsiveContainer>
              <AreaChart data={salesByProduct} margin={{top: 10, bottom: 5, right: 30}} >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Producto" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area dataKey="Cantidad" fill="#42A5F5" stroke="#1890FF" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Col>
        <Col sm={24} md={24} lg={12} xl={12}>
          <h4 className="dashboard-title-charts">Ventas por Usuario</h4>
          <div className="chart-container-small">
            <ResponsiveContainer>
              <BarChart 
                data={salesByUser} 
                margin={{top: 30, right: 30, bottom: 5, left: 20}} 
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Usuario" />
                <YAxis yAxisId="left" orientation="left" stroke="#42A5F5"/>
                <YAxis yAxisId="right" orientation="right" stroke="#02D68F"/>
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="Cantidad" fill="#42A5F5" />
                <Bar yAxisId="right" dataKey="Monto" fill="#02D68F" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col sm={24} md={24} lg={12} xl={12} >
          <h4 className="dashboard-title-charts">Compras / Ventas</h4>
          <div className="chart-container-small">
            <ResponsiveContainer>
              <BarChart
                data={accountsByBranchAndDateData}
                margin={{top: 30, right: 30, bottom: 5, left: 20}}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Producto" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Compras" fill="#FF6384" />
                <Bar dataKey="Ventas" fill="#02D68F" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Col>
        <Col sm={24} md={24} lg={12} xl={12}>
          <h4 className="dashboard-title-charts">Expiraci&oacute;n Productos</h4>
          <div className="chart-container-small">
            <Table 
              dataSource={expiredProducts} 
              columns={columns} 
              size="small"
              pagination={false}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;