import React, { useState } from 'react';
import { Handshake, MessageCircle, Calendar, MapPin, Phone, Mail, CheckCircle, ArrowRight, Users, Package, Wrench, Store } from 'lucide-react';
import { Button } from '../components/common/Button';

interface CooperationMode {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  process: string[];
}

interface Consultation {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  type: string;
  message: string;
}

interface Visit {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  baseId: string;
  visitDate: string;
  visitCount: number;
  purpose: string;
  message: string;
}

const Cooperation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mode' | 'consult' | 'visit'>('mode');
  const [consultForm, setConsultForm] = useState<Consultation>({
    name: '',
    phone: '',
    email: '',
    company: '',
    type: '',
    message: '',
  });
  const [visitForm, setVisitForm] = useState<Visit>({
    name: '',
    phone: '',
    email: '',
    company: '',
    baseId: '',
    visitDate: '',
    visitCount: 1,
    purpose: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const cooperationModes: CooperationMode[] = [
    {
      id: '1',
      icon: <Package className="w-12 h-12" />,
      title: '订单种植',
      description: '根据客户需求签订种植订单，我们按照标准化的GAP种植规范进行生产，确保产品品质和供货稳定。',
      benefits: [
        '保障销售渠道，降低市场风险',
        '提前锁定价格，规避价格波动',
        '全程质量可追溯',
        '专业技术团队支持',
      ],
      process: ['需求对接 → 签订合同 → 支付定金 → 种植生产 → 按时交付'],
    },
    {
      id: '2',
      icon: <Store className="w-12 h-12" />,
      title: '种苗供应',
      description: '提供优质的道地中药材种苗，包括三七、天麻、川贝母、金银花等品种，支持全国发货。',
      benefits: [
        '精选优质种苗，成活率高',
        '提供种植技术指导',
        '全程跟踪服务',
        '优良品种，产量有保障',
      ],
      process: ['品种选择 → 确认数量 → 签订合同 → 种苗培育 → 交付验收'],
    },
    {
      id: '3',
      icon: <Wrench className="w-12 h-12" />,
      title: '技术合作',
      description: '提供中药材种植技术输出，包括基地规划、技术培训、病虫害防治等一站式技术服务。',
      benefits: [
        '专业技术团队驻场指导',
        '标准化种植流程输出',
        '病虫害防治方案',
        '采收加工技术支持',
      ],
      process: ['需求调研 → 方案设计 → 签订合同 → 技术实施 → 效果评估'],
    },
    {
      id: '4',
      icon: <Users className="w-12 h-12" />,
      title: '加盟合作',
      description: '欢迎有志于中药材种植事业的朋友加盟，我们提供品牌、种苗、技术、市场等全方位支持。',
      benefits: [
        '使用"新汉方中药材种植"品牌',
        '优质种苗供应',
        '专业技术培训',
        '统一市场推广',
      ],
      process: ['申请加盟 → 资质审核 → 签订合同 → 培训学习 → 开业运营'],
    },
  ];

  const bases = [
    { id: '1', name: '江西樟树种植基地', location: '江西省樟树市临江镇' },
    { id: '2', name: '江西刘公庙种植基地', location: '江西省樟树市刘公庙镇' },
  ];

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setConsultForm({
        name: '',
        phone: '',
        email: '',
        company: '',
        type: '',
        message: '',
      });
    }, 3000);
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setVisitForm({
        name: '',
        phone: '',
        email: '',
        company: '',
        baseId: '',
        visitDate: '',
        visitCount: 1,
        purpose: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">合作洽谈</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            诚信合作，共赢未来 - 多种合作模式，灵活应对不同客户需求
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8 border-b">
            <button
              onClick={() => setActiveTab('mode')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'mode'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <Handshake className="w-5 h-5" />
                合作模式
              </span>
            </button>
            <button
              onClick={() => setActiveTab('consult')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'consult'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                在线咨询
              </span>
            </button>
            <button
              onClick={() => setActiveTab('visit')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'visit'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                预约考察
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="py-12">
        {/* 合作模式 */}
        {activeTab === 'mode' && (
          <section className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">合作模式介绍</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们提供多种灵活的合作模式，满足不同客户的需求，期待与您建立长期稳定的合作关系
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {cooperationModes.map((mode) => (
                <div
                  key={mode.id}
                  className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                      {mode.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{mode.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{mode.description}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      合作优势
                    </h4>
                    <ul className="space-y-2">
                      {mode.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                          <span className="text-primary mt-1">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-bold text-gray-900 mb-2 text-sm">合作流程</h4>
                    <p className="text-gray-600 text-sm">{mode.process}</p>
                  </div>

                  <Button
                    className="w-full mt-6"
                    onClick={() => {
                      setConsultForm({ ...consultForm, type: mode.id });
                      setActiveTab('consult');
                    }}
                  >
                    立即咨询 <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              ))}
            </div>

            {/* 合作案例 */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">合作伙伴</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {['云南白药集团', '同仁堂药业', '康美药业', '九州药业'].map((partner, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">{partner}</h4>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 在线咨询 */}
        {activeTab === 'consult' && (
          <section className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">在线咨询</h2>
                <p className="text-gray-600">
                  如果您对我们的产品或合作模式感兴趣，请填写以下表单，我们的专业人员将尽快与您联系
                </p>
              </div>

              {submitted && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <span className="text-green-800">提交成功！我们将在24小时内回复您</span>
                </div>
              )}

              <form onSubmit={handleConsultSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={consultForm.name}
                      onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      联系电话 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={consultForm.phone}
                      onChange={(e) => setConsultForm({ ...consultForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的电话号码"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电子邮箱
                    </label>
                    <input
                      type="email"
                      value={consultForm.email}
                      onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的邮箱"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      公司/单位名称
                    </label>
                    <input
                      type="text"
                      value={consultForm.company}
                      onChange={(e) => setConsultForm({ ...consultForm, company: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入公司名称"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    咨询类型 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={consultForm.type}
                    onChange={(e) => setConsultForm({ ...consultForm, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">请选择咨询类型</option>
                    <option value="1">订单种植</option>
                    <option value="2">种苗供应</option>
                    <option value="3">技术合作</option>
                    <option value="4">加盟合作</option>
                    <option value="other">其他咨询</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    咨询内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={consultForm.message}
                    onChange={(e) => setConsultForm({ ...consultForm, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="请详细描述您的需求，如产品类型、采购数量、合作意向等..."
                  />
                </div>

                <Button type="submit" className="w-full md:w-auto">
                  提交咨询 <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>

              <div className="mt-12 pt-8 border-t">
                <h3 className="text-xl font-bold text-gray-900 mb-4">联系方式</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">联系电话</h4>
                      <p className="text-gray-600">18270573449</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">电子邮箱</h4>
                      <p className="text-gray-600">3686455360@qq.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">公司地址</h4>
                      <p className="text-gray-600">江西省樟树市临江镇、刘公庙镇</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 预约考察 */}
        {activeTab === 'visit' && (
          <section className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">预约基地考察</h2>
                <p className="text-gray-600">
                  欢迎前来我们的种植基地实地考察，了解我们的种植环境和技术实力
                </p>
              </div>

              {submitted && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <span className="text-green-800">预约成功！我们将在24小时内与您确认考察时间</span>
                </div>
              )}

              <form onSubmit={handleVisitSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={visitForm.name}
                      onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      联系电话 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={visitForm.phone}
                      onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的电话号码"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电子邮箱
                    </label>
                    <input
                      type="email"
                      value={visitForm.email}
                      onChange={(e) => setVisitForm({ ...visitForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入您的邮箱"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      公司/单位名称
                    </label>
                    <input
                      type="text"
                      value={visitForm.company}
                      onChange={(e) => setVisitForm({ ...visitForm, company: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="请输入公司名称"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      考察基地 <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={visitForm.baseId}
                      onChange={(e) => setVisitForm({ ...visitForm, baseId: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">请选择考察基地</option>
                      {bases.map((base) => (
                        <option key={base.id} value={base.id}>
                          {base.name} - {base.location}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      计划考察日期 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={visitForm.visitDate}
                      onChange={(e) => setVisitForm({ ...visitForm, visitDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    考察人数 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={visitForm.visitCount}
                    onChange={(e) => setVisitForm({ ...visitForm, visitCount: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value={1}>1人</option>
                    <option value={2}>2人</option>
                    <option value={3}>3人</option>
                    <option value={4}>4人</option>
                    <option value={5}>5人及以上</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    考察目的 <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={visitForm.purpose}
                    onChange={(e) => setVisitForm({ ...visitForm, purpose: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">请选择考察目的</option>
                    <option value="product">产品采购考察</option>
                    <option value="cooperation">合作洽谈考察</option>
                    <option value="technology">技术学习考察</option>
                    <option value="investment">投资加盟考察</option>
                    <option value="other">其他目的</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    其他说明
                  </label>
                  <textarea
                    rows={4}
                    value={visitForm.message}
                    onChange={(e) => setVisitForm({ ...visitForm, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="请说明您的具体需求或问题，我们会提前做好准备..."
                  />
                </div>

                <Button type="submit" className="w-full md:w-auto">
                  提交预约 <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>

              <div className="mt-12 pt-8 border-t">
                <h3 className="text-xl font-bold text-gray-900 mb-4">考察须知</h3>
                <ul className="space-y-3 text-gray-600 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">1.</span>
                    请至少提前3个工作日预约，以便我们做好接待准备
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">2.</span>
                    考察期间，我们将安排专人接待并提供讲解服务
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">3.</span>
                    请携带有效身份证件，以便门卫登记
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">4.</span>
                    建议穿着舒适的户外服装和鞋子，方便参观田间
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Cooperation;
