import './assets/css/main.css';
import './assets/css/media-queries.css';
import icon1 from './assets/img/icons/hackatons.svg';
import icon2 from './assets/img/icons/profile.svg';
import icon3 from './assets/img/icons/notifications.svg';
import logo from './assets/img/logotype.svg';
import Header from './Header.js';
import ToolsPanel from './ToolsPanel.js';
import { Outlet } from 'react-router-dom';

function App() {
  return (
     <div class="app">
      <Header logo={logo}></Header>
      <ToolsPanel icon1={icon1} icon2={icon2} icon3={icon3}></ToolsPanel>
      <Outlet></Outlet>
     </div>
  );
}

export default App;
