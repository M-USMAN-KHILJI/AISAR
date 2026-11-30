import ForgetPassword from './Screens/Auth/Forget/Index';
import ForgetPasswordV2 from './Screens/Auth/Forget/ForgetPasswordV2';
import HomeV1 from './Screens/Home/homev1/homev1';
import HomeV2 from './Screens/Home/Homev2/homev2';
import HomeV3 from './Screens/Home/Homev3/homev3';

function App() {
  const path = window.location.pathname.toLowerCase();

  if (path.includes('/home')) {
    return <HomeV3 />;
  }
  if (path.includes('/homev2')) {
    return <HomeV2 />;
  }
  if (path.includes('/v2')) {
    return <ForgetPasswordV2 />;
  }
  if (path.includes('/forget')) {
    return <ForgetPassword />;
  }

  return <HomeV1 />;
}

export default App;
