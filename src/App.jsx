import ForgetPassword from './Screens/Auth/Forget/Index';
import ForgetPasswordV2 from './Screens/Auth/Forget/ForgetPasswordV2';

function App() {
  const isV2 = window.location.pathname.toLowerCase().includes('/v2');

  return isV2 ? <ForgetPasswordV2 /> : <ForgetPassword />;
}

export default App;
