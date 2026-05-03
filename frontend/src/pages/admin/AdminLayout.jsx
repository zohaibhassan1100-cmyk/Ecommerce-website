import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, Tag, LogOut, Menu, X, Mail, MessageSquare, Globe, Clock, Settings, Bell, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/Layout/Brand/logo-colored.png';
import API from '../../utils/api';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadMsg, setUnreadMsg] = useState(0);

  useEffect(() => {
    API.get('/messages/unread-count').then(({data})=>setUnreadMsg(data.count)).catch(()=>{});
    const interval = setInterval(() => {
      API.get('/messages/unread-count').then(({data})=>setUnreadMsg(data.count)).catch(()=>{});
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { to:'/admin', icon:LayoutDashboard, label:'Dashboard', exact:true },
    { to:'/admin/products', icon:Package, label:'Products' },
    { to:'/admin/orders', icon:ShoppingBag, label:'Orders' },
    { to:'/admin/users', icon:Users, label:'Users' },
    { to:'/admin/suppliers', icon:Store, label:'Suppliers' },
    { to:'/admin/categories', icon:Tag, label:'Categories' },
    { to:'/admin/deals', icon:Clock, label:'Deals & Offers' },
    { to:'/admin/newsletter', icon:Mail, label:'Newsletter' },
    { to:'/admin/inquiries', icon:MessageSquare, label:'Inquiries' },
    { to:'/admin/messages', icon:Bell, label:'Messages', badge: unreadMsg },
    { to:'/admin/regions', icon:Globe, label:'Regions' },
    { to:'/admin/settings', icon:Settings, label:'Settings' },
  ];

  const isActive = (to, exact) => exact ? location.pathname===to : location.pathname.startsWith(to);
  const handleLogout = () => { logout(); navigate('/'); };
  const currentLabel = navItems.find(n=>isActive(n.to,n.exact))?.label||'Admin';

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-60 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ${sidebarOpen?'translate-x-0':'-translate-x-full lg:translate-x-0'}`}>
        <div className="p-4 border-b border-gray-700 flex items-center justify-between flex-shrink-0">
          <img src={logo} alt="Logo" className="h-8 brightness-0 invert"/>
          <button className="lg:hidden text-gray-400 hover:text-white" onClick={()=>setSidebarOpen(false)}><X className="w-5 h-5"/></button>
        </div>
        <div className="px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Admin Panel</div>
        <nav className="px-2 flex-1 overflow-y-auto pb-2">
          {navItems.map(({to,icon:Icon,label,exact,badge})=>(
            <Link key={to} to={to} onClick={()=>setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-colors text-sm font-medium ${isActive(to,exact)?'bg-blue-600 text-white':'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <Icon className="w-4 h-4 flex-shrink-0"/>
              <span className="flex-1">{label}</span>
              {badge>0 && <span className="bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold flex-shrink-0">{badge>9?'9+':badge}</span>}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-700 flex-shrink-0">
          <div className="px-2 py-1 mb-2">
            <p className="font-medium text-gray-300 text-sm truncate">{user?.name}</p>
            <p className="text-gray-500 text-xs truncate">{user?.email}</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-gray-800 w-full transition-colors">
            <LogOut className="w-4 h-4"/> Logout
          </button>
        </div>
      </aside>
      {sidebarOpen && <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={()=>setSidebarOpen(false)}/>}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 flex-shrink-0">
          <button className="lg:hidden text-gray-600" onClick={()=>setSidebarOpen(true)}><Menu className="w-5 h-5"/></button>
          <h1 className="font-semibold text-gray-800 text-sm">{currentLabel}</h1>
          {unreadMsg>0 && <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium">{unreadMsg} unread</span>}
          <div className="ml-auto"><Link to="/" className="text-sm text-blue-500 hover:text-blue-700 transition-colors">← Back to Store</Link></div>
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6"><Outlet/></main>
      </div>
    </div>
  );
};
export default AdminLayout;
