import { connect } from 'react-redux';
import { fetchProfile, updateProfile } from '../actions/profile';
import ProfileComponent from '../components/profile-component/profile-form';

const mapStateToProps = state => {
  return {
    profile: state.profile,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onFetchProfile: () => {
      dispatch(fetchProfile(false));
    },
    onUpdateProfile: (profile) => {
      dispatch(updateProfile(profile));
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(ProfileComponent);
