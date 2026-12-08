import { createRoot } from 'react-dom/client';
import '../../src/loader/cog.ts';
import '../../src/loader/model.ts';
import '../../src/loader/point-cloud.ts';
import { App } from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(<App />);
