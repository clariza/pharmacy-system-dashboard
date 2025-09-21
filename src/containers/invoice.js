import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/invoice';
import { fetchAll as fetchAllInvoiceConfig } from '../actions/invoiceConfig';
// import { fetchAll as fetchAllOrder } from '../actions/order';
import InvoiceComponent from '../components/invoice-component/invoice-table';

const mapStateToProps = state => {
  return {
    invoices: state.invoices,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllInvoice: () => {
      dispatch(fetchAll());
    },
    onFetchAllInvoiceConfig: () => {
      dispatch(fetchAllInvoiceConfig(false));
    },
    onFetchAllOrder: () => {
      // dispatch(fetchAllOrder(false));
    },
    onSaveInvoice: (invoice, isNew) => {
      if (isNew) {
        dispatch(create(invoice));
      } else {
        dispatch(edit(invoice));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(InvoiceComponent);
