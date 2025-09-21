import React, { Component } from 'react';
import { Row, Col, Divider, 
  Spin, message } from 'antd';
import RTable from '../common/r-table';
import esES from '../../assets/i18n/es_ES.json';
import equal from 'fast-deep-equal';

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;

class TableInvoiceConfig extends Component {

  state = { 
      selectedRows: [] ,
      loading: false
    }
  

  componentDidMount() {
    this.props.onFetchAllInvoiceConfig();
    this.props.onFetchAllBranch();
  }

  componentDidUpdate(prevProps) {
    if(!equal(this.props.response, prevProps.response)) {
      this.displayResponseMessage(this.props.response);
    }

    if(!equal(this.props.loading, prevProps.loading)) {
      this.setState({loading: this.props.loading});
    }

    if(!equal(this.props.invoiceConfigs, prevProps.invoiceConfigs)) {
      this.formatInvoiceConfigs();
    }
  }

  formatInvoiceConfigs = () => {
    const result = [];
    if (this.props.invoiceConfigs && Array.isArray(this.props.invoiceConfigs) && 
      this.props.invoiceConfigs.length > 0) {
      this.props.invoiceConfigs.forEach(invoiceConfig => {
        result.push({...invoiceConfig});
      });
    }

    this.setState({ invoiceConfigs: result });
  }

  displayResponseMessage = (response) => {
    if (response.status === 201 || response.status === 204) {
      message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
    }
  };

  columns = [{
    title: esES.INVOICE_CONFIG.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  },{
    title: esES.INVOICE_CONFIG.ID_BRANCH,
    column: 'idBranch',
    sorter: true
  }, {
    title: esES.INVOICE_CONFIG.BRANCH_NAME,
    column: 'branch.name',
    sorter: true
  },{
    title: esES.INVOICE_CONFIG.WORK_TYPE,
    column: 'workType',
    sorter: true,
    search: true,
  }, {
    title: esES.INVOICE_CONFIG.NIT,
    column: 'nit',
    sorter: true,
    search: true
  }, {
    title: esES.INVOICE_CONFIG.DUE_DATE,
    column: 'expirationDate',
    sorter: true,
    date: true
  },
  {
    title: esES.INVOICE_CONFIG.AUTHORIZATION_NUMBER,
    column: 'numberAuthorization',
    sorter: true
  },
];

  render() {
    return (<Row type="flex" justify="center">
    <Col xs={24} sm={24} md={24} lg={24} xl={24}>
      <h2>{esES.INVOICE_CONFIG.TITLE}</h2>
      <Row><Col><Divider/></Col></Row>
      <Row>
        <Col>
        <Spin tip={esES.TABLE.SPINNER} spinning={this.state.loading}>
          <RTable 
            custom={this.customCell}
            columns={this.columns}
            datasources={this.props.invoiceConfigs}
            rowSelection={this.rowSelection}
            onDelete={this.props.onDelete}
            onEdit={this.showEdit}
            isBoxVisible={this.state.showTableSetting}/>
        </Spin>
        </Col>
      </Row>
    </Col>
  </Row>
      
      );
  };
}

export default TableInvoiceConfig;
