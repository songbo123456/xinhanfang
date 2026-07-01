import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  MapPin,
  FileText,
  GraduationCap,
  MessageCircle,
  Shield,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
  TrendingUp,
  Eye,
  MessageSquare,
  Calendar,
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    products: 0,
    bases: 0,
    news: 0,
    consultations: 0,
    trainings: 0,
  });

  useEffect(() => {
    // 检查登录状态
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      navigate('/admin-login');
      return;
    }

    // 加载统计数据
    loadStats();
  }, [navigate]);

  const loadStats = () => {
    try {
      const products = JSON.parse(localStorage.getItem('adminProducts') || 'null') ||
                      JSON.parse(localStorage.getItem('mockProducts') || '[]');
      const bases = JSON.parse(localStorage.getItem('adminBases') || 'null') ||
                   JSON.parse(localStorage.getItem('mockBases') || '[]');
      const news = JSON.parse(localStorage.getItem('adminNews') || 'null') ||
                  JSON.parse(localStorage.getItem('mockNews') || '[]');
      const consultations = JSON.parse(localStorage.getItem('adminConsultations') || '[]');
      const trainings = JSON.parse(localStorage.getItem('adminTrainings') || '[]');

      setStats({
        products: products.length,
        bases: bases.length,
        news: news.length,
        consultations: consultations.length,
        trainings: trainings.length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminUsername');
    navigate('/admin-login');
  };

  const menuItems = [
    { id: 'dashboard', label: '控制台', icon: LayoutDashboard },
    { id: 'products', label: '产品管理', icon: Package },
    { id: 'bases', label: '基地管理', icon: MapPin },
    { id: 'news', label: '新闻管理', icon: FileText },
    { id: 'technology', label: '技术文章', icon: GraduationCap },
    { id: 'trainings', label: '培训课程', icon: Calendar },
    { id: 'consultations', label: '咨询管理', icon: MessageCircle },
    { id: 'quality', label: '检测报告', icon: Shield },
  ];

  const menuComponents = {
    dashboard: <Dashboard stats={stats} />,
    products: <ProductsManager onUpdate={loadStats} />,
    bases: <BasesManager onUpdate={loadStats} />,
    news: <NewsManager onUpdate={loadStats} />,
    technology: <TechnologyManager onUpdate={loadStats} />,
    trainings: <TrainingsManager onUpdate={loadStats} />,
    consultations: <ConsultationsManager />,
    quality: <QualityManager onUpdate={loadStats} />,
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-green-800 to-green-600 text-white transition-all duration-300 flex-shrink-0`}>
        <div className="p-4 border-b border-green-700">
          <div className="flex items-center justify-between">
            {sidebarOpen && <h1 className="text-xl font-bold">后台管理</h1>}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-green-700 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === item.id
                    ? 'bg-white text-green-800 font-semibold'
                    : 'hover:bg-green-700'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                ← 返回官网
              </button>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-600 text-sm">
                欢迎，{localStorage.getItem('adminUsername') || '管理员'}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm"
              >
                <LogOut className="w-4 h-4" />
                退出
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {menuComponents[activeMenu as keyof typeof menuComponents]}
        </main>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard: React.FC<{ stats: any }> = ({ stats }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">控制台概览</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.products}</h3>
          <p className="text-gray-600 text-sm">产品数量</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.bases}</h3>
          <p className="text-gray-600 text-sm">种植基地</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.news}</h3>
          <p className="text-gray-600 text-sm">新闻资讯</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-orange-600" />
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.consultations}</h3>
          <p className="text-gray-600 text-sm">待处理咨询</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">快速操作</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <Package className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">添加产品</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <MapPin className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">添加基地</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">发布新闻</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <GraduationCap className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">添加培训</p>
          </button>
        </div>
      </div>
    </div>
  );
};

// Products Manager Component
const ProductsManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '1',
    image: '',
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    try {
      const stored = localStorage.getItem('adminProducts');
      const mock = JSON.parse(localStorage.getItem('mockProducts') || '[]');
      setProducts(stored ? JSON.parse(stored) : mock);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleSave = () => {
    const newProduct = {
      id: editingProduct?.id || Date.now().toString(),
      ...formData,
      price: parseFloat(formData.price) || 0,
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
    };

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map(p => p.id === editingProduct.id ? newProduct : p);
    } else {
      updatedProducts = [...products, newProduct];
    }

    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
    setShowForm(false);
    setEditingProduct(null);
    setFormData({ name: '', description: '', price: '', categoryId: '1', image: '' });
    onUpdate();
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个产品吗？')) {
      const updated = products.filter(p => p.id !== id);
      localStorage.setItem('adminProducts', JSON.stringify(updated));
      setProducts(updated);
      onUpdate();
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price?.toString() || '',
      categoryId: product.categoryId || '1',
      image: product.images?.[0] || '',
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">产品管理</h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingProduct(null);
            setFormData({ name: '', description: '', price: '', categoryId: '1', image: '' });
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
        >
          + 添加产品
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">{editingProduct ? '编辑产品' : '添加产品'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">产品名称</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="请输入产品名称"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">价格</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="请输入价格"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">产品图片URL</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="请输入图片URL"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">产品描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="请输入产品描述"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium"
            >
              保存
            </button>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingProduct(null);
              }}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium"
            >
              取消
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">产品名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">价格</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">描述</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                <td className="px-6 py-4 text-gray-600">¥{product.price}</td>
                <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{product.description}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Bases Manager Component
const BasesManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [bases, setBases] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBase, setEditingBase] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: '',
    area: '',
  });

  useEffect(() => {
    loadBases();
  }, []);

  const loadBases = () => {
    try {
      const stored = localStorage.getItem('adminBases');
      const mock = JSON.parse(localStorage.getItem('mockBases') || '[]');
      setBases(stored ? JSON.parse(stored) : mock);
    } catch (error) {
      console.error('Error loading bases:', error);
    }
  };

  const handleSave = () => {
    const newBase = {
      id: editingBase?.id || Date.now().toString(),
      ...formData,
      area: parseInt(formData.area) || 0,
    };

    let updatedBases;
    if (editingBase) {
      updatedBases = bases.map(b => b.id === editingBase.id ? newBase : b);
    } else {
      updatedBases = [...bases, newBase];
    }

    localStorage.setItem('adminBases', JSON.stringify(updatedBases));
    setBases(updatedBases);
    setShowForm(false);
    setEditingBase(null);
    onUpdate();
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个基地吗？')) {
      const updated = bases.filter(b => b.id !== id);
      localStorage.setItem('adminBases', JSON.stringify(updated));
      setBases(updated);
      onUpdate();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">种植基地管理</h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingBase(null);
            setFormData({ name: '', location: '', description: '', area: '' });
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
        >
          + 添加基地
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">{editingBase ? '编辑基地' : '添加基地'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">基地名称</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="请输入基地名称"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">地理位置</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="请输入地理位置"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">占地面积（亩）</label>
              <input
                type="number"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="请输入占地面积"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">基地描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="请输入基地描述"
            />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">
              保存
            </button>
            <button onClick={() => { setShowForm(false); setEditingBase(null); }} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium">
              取消
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">基地名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">位置</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">面积</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bases.map((base) => (
              <tr key={base.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{base.name}</td>
                <td className="px-6 py-4 text-gray-600">{base.location}</td>
                <td className="px-6 py-4 text-gray-600">{base.area} 亩</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => { setEditingBase(base); setFormData(base); setShowForm(true); }} className="text-blue-600 hover:text-blue-800 font-medium text-sm">编辑</button>
                  <button onClick={() => handleDelete(base.id)} className="text-red-600 hover:text-red-800 font-medium text-sm">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// News Manager Component
const NewsManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [news, setNews] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = () => {
    try {
      const stored = localStorage.getItem('adminNews');
      const mock = JSON.parse(localStorage.getItem('mockNews') || '[]');
      setNews(stored ? JSON.parse(stored) : mock);
    } catch (error) {
      console.error('Error loading news:', error);
    }
  };

  const handleSave = () => {
    const newNews = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      views: 0,
    };
    const updated = [newNews, ...news];
    localStorage.setItem('adminNews', JSON.stringify(updated));
    setNews(updated);
    setShowForm(false);
    setFormData({ title: '', content: '' });
    onUpdate();
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条新闻吗？')) {
      const updated = news.filter(n => n.id !== id);
      localStorage.setItem('adminNews', JSON.stringify(updated));
      setNews(updated);
      onUpdate();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">新闻资讯管理</h2>
        <button onClick={() => { setShowForm(true); setFormData({ title: '', content: '' }); }} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
          + 添加新闻
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">添加新闻</h3>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入新闻标题" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">内容</label>
            <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={6} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入新闻内容" />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">保存</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium">取消</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">标题</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">浏览量</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">发布时间</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {news.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                <td className="px-6 py-4 text-gray-600">{item.views}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(item.createdAt).toLocaleDateString('zh-CN')}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-800 font-medium text-sm">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Technology Manager Component
const TechnologyManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [articles, setArticles] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', category: '', summary: '', content: '' });

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = () => {
    try {
      const stored = localStorage.getItem('adminTechnology');
      const mock = [
        { id: '1', title: '吴茱萸规范化种植技术要点', category: '品种选择', summary: '详细介绍吴茱萸的选地、整地、播种、田间管理等关键技术要点。' },
        { id: '2', title: '蔓荆子种植技术指南', category: '育苗技术', summary: '掌握蔓荆子种植的温度、湿度、光照等环境控制关键技术。' },
      ];
      setArticles(stored ? JSON.parse(stored) : mock);
    } catch (error) {
      console.error('Error loading articles:', error);
    }
  };

  const handleSave = () => {
    const newArticle = { id: Date.now().toString(), ...formData, views: 0, date: new Date().toISOString().split('T')[0] };
    const updated = [...articles, newArticle];
    localStorage.setItem('adminTechnology', JSON.stringify(updated));
    setArticles(updated);
    setShowForm(false);
    setFormData({ title: '', category: '', summary: '', content: '' });
    onUpdate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">技术文章管理</h2>
        <button onClick={() => { setShowForm(true); setFormData({ title: '', category: '', summary: '', content: '' }); }} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
          + 添加文章
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">添加技术文章</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">文章标题</label>
              <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入文章标题" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
              <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500">
                <option value="">请选择分类</option>
                <option value="品种选择">品种选择</option>
                <option value="育苗技术">育苗技术</option>
                <option value="田间管理">田间管理</option>
                <option value="病虫害防治">病虫害防治</option>
                <option value="采收加工">采收加工</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">摘要</label>
            <textarea value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入文章摘要" />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">保存</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium">取消</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">标题</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">分类</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">浏览量</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {articles.map((article) => (
              <tr key={article.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{article.title}</td>
                <td className="px-6 py-4 text-gray-600">{article.category}</td>
                <td className="px-6 py-4 text-gray-600">{article.views}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-red-600 hover:text-red-800 font-medium text-sm">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Trainings Manager Component
const TrainingsManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [trainings, setTrainings] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', type: 'offline', date: '', location: '', description: '', maxParticipants: '' });

  useEffect(() => {
    loadTrainings();
  }, []);

  const loadTrainings = () => {
    try {
      const stored = localStorage.getItem('adminTrainings');
      setTrainings(stored ? JSON.parse(stored) : []);
    } catch (error) {
      console.error('Error loading trainings:', error);
    }
  };

  const handleSave = () => {
    const newTraining = { id: Date.now().toString(), ...formData, registered: 0 };
    const updated = [...trainings, newTraining];
    localStorage.setItem('adminTrainings', JSON.stringify(updated));
    setTrainings(updated);
    setShowForm(false);
    onUpdate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">培训课程管理</h2>
        <button onClick={() => { setShowForm(true); setFormData({ title: '', type: 'offline', date: '', location: '', description: '', maxParticipants: '' }); }} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
          + 添加培训
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">添加培训课程</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">课程名称</label>
              <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入课程名称" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">培训类型</label>
              <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500">
                <option value="offline">现场培训</option>
                <option value="online">在线培训</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">培训日期</label>
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">培训地点</label>
              <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入培训地点" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">最大人数</label>
              <input type="number" value={formData.maxParticipants} onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入最大人数" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">课程描述</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入课程描述" />
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">保存</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium">取消</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">课程名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">已报名/最大</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {trainings.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">暂无培训课程</td>
              </tr>
            ) : (
              trainings.map((training) => (
                <tr key={training.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{training.title}</td>
                  <td className="px-6 py-4 text-gray-600">{training.type === 'online' ? '在线' : '现场'}</td>
                  <td className="px-6 py-4 text-gray-600">{training.date}</td>
                  <td className="px-6 py-4 text-gray-600">{training.registered}/{training.maxParticipants}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-red-600 hover:text-red-800 font-medium text-sm">删除</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Consultations Manager Component
const ConsultationsManager: React.FC = () => {
  const [consultations, setConsultations] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('adminConsultations');
    setConsultations(stored ? JSON.parse(stored) : []);
  }, []);

  const handleMarkAsRead = (id: string) => {
    const updated = consultations.map(c => c.id === id ? { ...c, read: true } : c);
    localStorage.setItem('adminConsultations', JSON.stringify(updated));
    setConsultations(updated);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">咨询管理</h2>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">咨询类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">姓名</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">联系方式</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">内容</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {consultations.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">暂无咨询记录</td>
              </tr>
            ) : (
              consultations.map((consultation) => (
                <tr key={consultation.id} className={`hover:bg-gray-50 ${consultation.read ? '' : 'bg-blue-50'}`}>
                  <td className="px-6 py-4 text-gray-900">{consultation.type}</td>
                  <td className="px-6 py-4 text-gray-900">{consultation.name}</td>
                  <td className="px-6 py-4 text-gray-600">{consultation.phone}</td>
                  <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{consultation.message}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${consultation.read ? 'bg-gray-100 text-gray-600' : 'bg-blue-100 text-blue-800'}`}>
                      {consultation.read ? '已处理' : '待处理'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {!consultation.read && (
                      <button onClick={() => handleMarkAsRead(consultation.id)} className="text-blue-600 hover:text-blue-800 font-medium text-sm">标记已读</button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Quality Manager Component
const QualityManager: React.FC<{ onUpdate: () => void }> = ({ onUpdate }) => {
  const [reports, setReports] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ product: '', type: 'third-party', items: '', result: 'passed' });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    try {
      const stored = localStorage.getItem('adminQuality');
      const mock = [
        { id: '1', product: '文山三七（20头）', type: 'third-party', items: ['三七皂苷Rg1', '农药残留'], result: 'passed', reportNo: 'BY2024051501', date: '2024-05-15' },
      ];
      setReports(stored ? JSON.parse(stored) : mock);
    } catch (error) {
      console.error('Error loading reports:', error);
    }
  };

  const handleSave = () => {
    const newReport = { id: Date.now().toString(), ...formData, items: formData.items.split(','), reportNo: `BY${Date.now()}`, date: new Date().toISOString().split('T')[0] };
    const updated = [...reports, newReport];
    localStorage.setItem('adminQuality', JSON.stringify(updated));
    setReports(updated);
    setShowForm(false);
    onUpdate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">检测报告管理</h2>
        <button onClick={() => { setShowForm(true); setFormData({ product: '', type: 'third-party', items: '', result: 'passed' }); }} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
          + 添加报告
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">添加检测报告</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">产品名称</label>
              <input type="text" value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="请输入产品名称" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">检测类型</label>
              <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500">
                <option value="third-party">第三方检测</option>
                <option value="self">企业自检</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">检测项目（逗号分隔）</label>
              <input type="text" value={formData.items} onChange={(e) => setFormData({ ...formData, items: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="如：三七皂苷,农药残留" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">检测结果</label>
              <select value={formData.result} onChange={(e) => setFormData({ ...formData, result: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500">
                <option value="passed">合格</option>
                <option value="failed">不合格</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium">保存</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-medium">取消</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">产品</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">报告编号</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">检测日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">结果</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reports.map((report) => (
              <tr key={report.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{report.product}</td>
                <td className="px-6 py-4 text-gray-600">{report.type === 'third-party' ? '第三方' : '自检'}</td>
                <td className="px-6 py-4 text-gray-600">{report.reportNo}</td>
                <td className="px-6 py-4 text-gray-600">{report.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${report.result === 'passed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {report.result === 'passed' ? '合格' : '不合格'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-red-600 hover:text-red-800 font-medium text-sm">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
