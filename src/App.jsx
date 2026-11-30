import ForgetPassword from './Screens/Auth/Forget/Index';
import ForgetPasswordV2 from './Screens/Auth/Forget/ForgetPasswordV2';
import Home from './Screens/Home/Home/home';

function App() {
  const path = window.location.pathname.toLowerCase();

  if (path.includes('/v2')) {
    return <ForgetPasswordV2 />;
  }
  if (path.includes('/forget')) {
    return <ForgetPassword />;
  }

  return <Home />;
}

export default App;
