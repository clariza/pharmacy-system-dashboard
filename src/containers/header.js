import { connect } from 'react-redux';
import Header from '../components/common/header/header';
import { fetchAll } from '../actions/setting';
import ConfigSite from '../configSite';

const mapStateToProps = state => {
  return {
    settings: state.settings,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onLogout: () => {
      localStorage.clear();
      window.location.href = ConfigSite.LOGIN_URL;
    },
    onFetchAllSettings: () => {
      dispatch(fetchAll(false));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Header);
