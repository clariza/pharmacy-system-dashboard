import { connect } from 'react-redux';
import { edit, fetchAll, remove, updateEnterpriseName, updateNit } from '../actions/setting';
import SettingComponent from './../components/setting-component/Setting';

const mapStateToProps = state => {
  return {
    settings: state.settings,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllSettings: () => {
      dispatch(fetchAll(false));
    },
    onSaveSetting: (setting) => {
      dispatch(edit(setting));
    },
    onSaveEnterpriseName: (value) => {
      dispatch(updateEnterpriseName(value))
    },
    onSaveNit: (value) => {
      dispatch(updateNit(value))
    },
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(SettingComponent);
