import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/invoiceConfig';
import InvoiceConfigComponent from '../components/invoice-config-component/invoice-config-table';

const mapStateToProps = state => {
  return {
    invoiceConfigs: state.invoiceConfigs,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllInvoiceConfig: () => {
      dispatch(fetchAll(false));
    },
    onSaveInvoiceConfig: (invoiceConfig, isNew) => {
      if (isNew) {
        dispatch(create(invoiceConfig));
      } else {
        dispatch(edit(invoiceConfig));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(InvoiceConfigComponent);
