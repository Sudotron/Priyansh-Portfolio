import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './Component/App';
import './styles.css';
import './Component/lab.css';
import './Component/v3.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
document.addEventListener('pointermove',e=>{
 const el=e.target.closest('.mini,.lab')
 if(!el)return
 const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 for(const [key,value] of Object.entries({rx:(.5-y)*7+'deg',ry:(x-.5)*8+'deg',mx:x*100+'%',my:y*100+'%'}))el.style.setProperty('--'+key,value)
})
