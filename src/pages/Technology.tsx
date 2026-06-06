import React, { useState } from 'react';
import { BookOpen, MessageCircle, GraduationCap, Play, Calendar, Users, CheckCircle, ArrowRight, MapPin } from 'lucide-react';
import { Button } from '../components/common/Button';

interface TechArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  image: string;
  views: number;
  date: string;
}

interface Training {
  id: string;
  title: string;
  type: 'online' | 'offline';
  date: string;
  location: string;
  participants: number;
  maxParticipants: number;
  description: string;
  registered: number;
}

const Technology: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tech' | 'consult' | 'training'>('tech');
  const [consultForm, setConsultForm] = useState({
    name: '',
    phone: '',
    email: '',
    question: '',
    category: '',
  });
  const [trainingForm, setTrainingForm] = useState({
    name: '',
    phone: '',
    email: '',
    trainingId: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const techArticles: TechArticle[] = [
    {
      id: '1',
      title: '三七规范化种植技术要点',
      category: '品种选择',
      summary: '详细介绍三七的选地、整地、播种、田间管理等关键技术要点。',
      content: '三七为五加科人参属多年生草本植物，是我国传统名贵中药材...',
      image: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&h=400&fit=crop',
      views: 1256,
      date: '2024-05-15',
    },
    {
      id: '2',
      title: '天麻室内种植技术指南',
      category: '育苗技术',
      summary: '掌握天麻室内种植的温度、湿度、光照等环境控制关键技术。',
      content: '天麻为兰科天麻属多年生草本植物，其干燥块茎入药...',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&h=400&fit=crop',
      views: 892,
      date: '2024-05-10',
    },
    {
      id: '3',
      title: '中药材病虫害防治策略',
      category: '病虫害防治',
      summary: '综合运用农业防治、物理防治、生物防治和化学防治措施。',
      content: '中药材病虫害防治应坚持"预防为主，综合防治"的原则...',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&h=400&fit=crop',
      views: 1543,
      date: '2024-05-08',
    },
    {
      id: '4',
      title: '金银花采收与加工技术',
      category: '采收加工',
      summary: '科学掌握金银花的最佳采收时期和加工方法，保证药材品质。',
      content: '金银花为忍冬科忍冬属植物，其花蕾入药...',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=400&fit=crop',
      views: 768,
      date: '2024-05-05',
    },
  ];

  const trainings: Training[] = [
    {
      id: '1',
      title: '三七GAP标准化种植技术培训班',
      type: 'offline',
      date: '2024-06-15',
      location: '云南省文山州文山市',
      participants: 50,
      maxParticipants: 100,
      description: '系统学习三七GAP标准化种植技术，包括选地、播种、田间管理、病虫害防治等。',
      registered: 67,
    },
    {
      id: '2',
      title: '中药材质量控制与检测技术网络培训',
      type: 'online',
      date: '2024-06-20',
      location: '在线直播',
      participants: 200,
      maxParticipants: 500,
      description: '学习中药材质量检测技术，掌握常用检测方法和设备操作。',
      registered: 189,
    },
    {
      id: '3',
      title: '川贝母规范化种植技术现场培训',
      type: 'offline',
      date: '2024-07-01',
      location: '四川省阿坝州',
      participants: 30,
      maxParticipants: 50,
      description: '前往川贝母种植基地实地学习，掌握规范化种植关键技术。',
      registered: 28,
    },
  ];

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleTrainingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">种植技术</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            科学种植，品质保障 - 为您提供专业的中药材种植技术指导
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8 border-b">
            <button
              onClick={() => setActiveTab('tech')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'tech'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                技术科普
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
                技术咨询
              </span>
            </button>
            <button
              onClick={() => setActiveTab('training')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'training'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                技术培训
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="py-12">
        {/* 技术科普 */}
        {activeTab === 'tech' && (
          <section className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">技术科普文章</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                涵盖品种选择、育苗技术、田间管理、病虫害防治、采收加工等全方位技术知识
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {techArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative h-64">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
                      {article.category}
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="bg-white text-primary px-6 py-3 rounded-full font-semibold flex items-center gap-2">
                        <Play className="w-5 h-5" />
                        查看详情
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{article.summary}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.date}</span>
                      <span>{article.views} 次阅读</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 视频专区 */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Play className="w-8 h-8 text-primary" />
                技术视频专区
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: '三七播种技术演示', duration: '15:32' },
                  { title: '天麻室内种植教程', duration: '22:15' },
                  { title: '病虫害识别与防治', duration: '18:45' },
                ].map((video, idx) => (
                  <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative h-40 bg-gray-200">
                      <img
                        src={`https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=400&h=300&fit=crop`}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                          <Play className="w-8 h-8 text-primary ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900">{video.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 技术咨询 */}
        {activeTab === 'consult' && (
          <section className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">技术咨询</h2>
                <p className="text-gray-600">
                  如果您在种植过程中遇到任何问题，请填写以下表单，我们的专业技术人员将尽快为您解答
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
                      咨询类别 <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={consultForm.category}
                      onChange={(e) => setConsultForm({ ...consultForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">请选择咨询类别</option>
                      <option value="variety">品种选择</option>
                      <option value="seedling">育苗技术</option>
                      <option value="management">田间管理</option>
                      <option value="pest">病虫害防治</option>
                      <option value="harvest">采收加工</option>
                      <option value="other">其他问题</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    咨询内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={consultForm.question}
                    onChange={(e) => setConsultForm({ ...consultForm, question: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="请详细描述您遇到的问题..."
                  />
                </div>

                <Button type="submit" className="w-full md:w-auto">
                  提交咨询 <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>

              <div className="mt-12 pt-8 border-t">
                <h3 className="text-xl font-bold text-gray-900 mb-4">常见问题</h3>
                <div className="space-y-4">
                  {[
                    { q: '三七适合在什么季节播种？', a: '三七一般在10-11月播种较为适宜，此时气候条件有利于种子萌发。' },
                    { q: '天麻种植需要哪些环境条件？', a: '天麻喜欢凉爽湿润的环境，适宜温度15-28℃，湿度60-80%。' },
                    { q: '如何预防中药材病虫害？', a: '应坚持预防为主，加强田间管理，合理轮作，及时清除病株。' },
                  ].map((faq, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary mb-2">Q: {faq.q}</h4>
                      <p className="text-gray-600 text-sm">A: {faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 技术培训 */}
        {activeTab === 'training' && (
          <section className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">技术培训课程</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                专业的技术培训课程，帮助您提升种植技术水平
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {trainings.map((training) => (
                <div
                  key={training.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="bg-primary text-white px-4 py-2 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm">
                      {training.type === 'online' ? (
                        <>
                          <Play className="w-4 h-4" />
                          在线培训
                        </>
                      ) : (
                        <>
                          <Users className="w-4 h-4" />
                          现场培训
                        </>
                      )}
                    </span>
                    <span className="flex items-center gap-1 text-sm">
                      <Calendar className="w-4 h-4" />
                      {training.date}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{training.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{training.description}</p>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {training.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        已报名 {training.registered}/{training.maxParticipants} 人
                      </p>
                    </div>
                    <div className="mb-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${(training.registered / training.maxParticipants) * 100}%` }}
                        />
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      disabled={training.registered >= training.maxParticipants}
                      onClick={() => {
                        setTrainingForm({ ...trainingForm, trainingId: training.id });
                        setActiveTab('consult');
                      }}
                    >
                      {training.registered >= training.maxParticipants ? '已报满' : '立即报名'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* 培训优势 */}
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-8 text-center">培训优势</h3>
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { icon: '👨‍🏫', title: '专家授课', desc: '资深中药学专家亲自指导' },
                  { icon: '📚', title: '理论实践', desc: '课堂理论+基地实践相结合' },
                  { icon: '📜', title: '证书认证', desc: '培训合格颁发结业证书' },
                  { icon: '🤝', title: '长期支持', desc: '培训后持续提供技术支持' },
                ].map((item, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-white/80 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Technology;
