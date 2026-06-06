import React, { useState } from 'react';
import { Shield, FileText, QrCode, CheckCircle, Download, Eye, ClipboardCheck, Database, Leaf } from 'lucide-react';
import { Button } from '../components/common/Button';

interface TestReport {
  id: string;
  product: string;
  type: 'third-party' | 'self';
  reportNo: string;
  date: string;
  items: string[];
  result: 'passed' | 'failed';
  pdfUrl: string;
}

interface TraceStep {
  step: string;
  time: string;
  description: string;
  location: string;
}

const Quality: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'system' | 'report' | 'trace'>('system');
  const [selectedReport, setSelectedReport] = useState<TestReport | null>(null);
  const [traceProduct, setTraceProduct] = useState<string>('');

  const testReports: TestReport[] = [
    {
      id: '1',
      product: '文山三七（20头）',
      type: 'third-party',
      reportNo: 'BY2024051501',
      date: '2024-05-15',
      items: ['三七皂苷Rg1', '三七皂苷Rb1', '农药残留', '重金属'],
      result: 'passed',
      pdfUrl: '#',
    },
    {
      id: '2',
      product: '昭通天麻（一级）',
      type: 'third-party',
      reportNo: 'BY2024051002',
      date: '2024-05-10',
      items: ['天麻素', '农药残留', '重金属', '水分'],
      result: 'passed',
      pdfUrl: '#',
    },
    {
      id: '3',
      product: '川贝母（松贝）',
      type: 'third-party',
      reportNo: 'BY2024050503',
      date: '2024-05-05',
      items: ['总生物碱', '农药残留', '重金属'],
      result: 'passed',
      pdfUrl: '#',
    },
    {
      id: '4',
      product: '金银花（一等）',
      type: 'self',
      reportNo: 'NJ2024050101',
      date: '2024-05-01',
      items: ['绿原酸', '木犀草苷', '农药残留'],
      result: 'passed',
      pdfUrl: '#',
    },
  ];

  const qualitySteps = [
    {
      icon: <Database className="w-8 h-8" />,
      title: '种子筛选',
      description: '精选优质种子，从源头把控品质',
      details: [
        '来源可追溯的优质种子供应商',
        '严格的种子质量检验',
        '发芽率、纯度、净度检测',
      ],
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: '种植管理',
      description: 'GAP标准化种植，全过程质量控制',
      details: [
        '标准化种植操作规程(SOP)',
        '田间档案全程记录',
        '定期生长监测',
      ],
    },
    {
      icon: <ClipboardCheck className="w-8 h-8" />,
      title: '采收加工',
      description: '科学采收，规范加工',
      details: [
        '最佳采收期判定',
        '规范化的干燥、仓储流程',
        '防止二次污染',
      ],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: '成品检测',
      description: '严格检测，确保品质',
      details: [
        '企业自检 + 第三方检测',
        '全项指标检测',
        '留样备查',
      ],
    },
  ];

  const traceSteps: TraceStep[] = [
    {
      step: '种子来源',
      time: '2023-01-15',
      description: '从文山本地优质种子供应商采购',
      location: '文山种子市场',
    },
    {
      step: '播种',
      time: '2023-02-01',
      description: '按照GAP标准进行整地、播种',
      location: '云南文山种植基地',
    },
    {
      step: '田间管理',
      time: '2023-02-01 - 2023-10-31',
      description: '浇水、施肥、病虫害防治',
      location: '云南文山种植基地',
    },
    {
      step: '采收',
      time: '2023-11-01',
      description: '适时采收，保证品质',
      location: '云南文山种植基地',
    },
    {
      step: '加工干燥',
      time: '2023-11-05',
      description: '清洗、干燥、分级',
      location: '文山加工中心',
    },
    {
      step: '质量检测',
      time: '2023-11-10',
      description: '第三方机构全项检测',
      location: '云南省药检所',
    },
    {
      step: '包装入库',
      time: '2023-11-15',
      description: '分级包装，低温仓储',
      location: '文山仓储中心',
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">质量管控</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            严格把控，品质至上 - 从田间到终端，全程质量可追溯
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8 border-b">
            <button
              onClick={() => setActiveTab('system')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'system'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                管控体系
              </span>
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'report'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                检测报告
              </span>
            </button>
            <button
              onClick={() => setActiveTab('trace')}
              className={`py-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'trace'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                溯源系统
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="py-12">
        {/* 管控体系 */}
        {activeTab === 'system' && (
          <section className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">质量管控体系</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                我们建立了完善的质量管控体系，从种子筛选到成品检测，全流程标准化管理，确保产品品质
              </p>
            </div>

            {/* 管控流程图 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">全流程质量管控</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {qualitySteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="bg-primary/5 rounded-xl p-6 text-center hover:bg-primary/10 transition-colors">
                      <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        {step.icon}
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                      <ul className="text-left text-xs text-gray-600 space-y-1">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-1">
                            <CheckCircle className="w-3 h-3 text-primary flex-shrink-0 mt-0.5" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {idx < qualitySteps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                        <div className="w-6 h-0.5 bg-primary" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 认证资质 */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">认证与标准</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { name: 'GAP认证', desc: '良好农业规范认证' },
                  { name: '有机认证', desc: '有机产品认证' },
                  { name: 'GMP认证', desc: '药品生产质量管理规范' },
                  { name: 'ISO认证', desc: 'ISO9001质量管理体系' },
                ].map((cert, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-10 h-10 text-primary" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{cert.name}</h4>
                    <p className="text-gray-600 text-sm">{cert.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 质量承诺 */}
            <div className="mt-12 bg-primary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">质量承诺</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: '🎯', title: '零污染', desc: '全程无农药残留' },
                  { icon: '✅', title: '全检测', desc: '每批产品全项检测' },
                  { icon: '📋', title: '可追溯', desc: '全程质量可追溯' },
                ].map((item, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-white/80">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 检测报告 */}
        {activeTab === 'report' && (
          <section className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">检测报告查询</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                公开透明，质量可查 - 所有产品均经过严格检测，确保品质安全
              </p>
            </div>

            <div className="grid gap-6">
              {testReports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{report.product}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span>报告编号：{report.reportNo}</span>
                          <span>检测日期：{report.date}</span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            report.type === 'third-party'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {report.type === 'third-party' ? '第三方检测' : '企业自检'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-4 py-2 rounded-full font-semibold ${
                        report.result === 'passed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {report.result === 'passed' ? '✓ 合格' : '✗ 不合格'}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedReport(report)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        查看
                      </Button>
                      <Button size="sm" onClick={() => window.open(report.pdfUrl, '_blank')}>
                        <Download className="w-4 h-4 mr-1" />
                        下载
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm text-gray-600">检测项目：</span>
                      {report.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 报告详情弹窗 */}
            {selectedReport && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                  <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">检测报告详情</h3>
                    <button
                      onClick={() => setSelectedReport(null)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ×
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-gray-600">产品名称</label>
                          <p className="font-semibold text-gray-900">{selectedReport.product}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">报告编号</label>
                          <p className="font-semibold text-gray-900">{selectedReport.reportNo}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">检测日期</label>
                          <p className="font-semibold text-gray-900">{selectedReport.date}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">检测类型</label>
                          <p className="font-semibold text-gray-900">
                            {selectedReport.type === 'third-party' ? '第三方检测' : '企业自检'}
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-2 block">检测项目</label>
                        <div className="flex flex-wrap gap-2">
                          {selectedReport.items.map((item, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-2 block">检测结果</label>
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                          selectedReport.result === 'passed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-semibold">
                            {selectedReport.result === 'passed' ? '全部合格' : '不合格'}
                          </span>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">检测说明</h4>
                        <p className="text-gray-600 text-sm">
                          本报告由{selectedReport.type === 'third-party' ? '第三方检测机构' : '企业实验室'}
                          出具，所有检测项目均符合国家标准要求。
                        </p>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button className="flex-1" onClick={() => window.open(selectedReport.pdfUrl, '_blank')}>
                          <Download className="w-4 h-4 mr-2" />
                          下载PDF报告
                        </Button>
                        <Button variant="outline" onClick={() => setSelectedReport(null)}>
                          关闭
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* 溯源系统 */}
        {activeTab === 'trace' && (
          <section className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">产品溯源查询</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                扫描产品包装上的溯源二维码，即可查看产品从种植到成品的全流程信息
              </p>
            </div>

            {/* 溯源查询 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
              <h3 className="text-xl font-bold text-gray-900 mb-4">输入溯源码查询</h3>
              <div className="flex gap-4">
                <input
                  type="text"
                  value={traceProduct}
                  onChange={(e) => setTraceProduct(e.target.value)}
                  placeholder="请输入溯源码（例如：SY20240315001）"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <Button>查询</Button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                溯源码位于产品包装侧面，由"SY"开头
              </p>
            </div>

            {/* 溯源信息展示 */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b">
                <div className="w-20 h-20 bg-primary text-white rounded-xl flex items-center justify-center">
                  <QrCode className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">文山三七（20头）</h3>
                  <p className="text-gray-600">溯源码：SY20240315001</p>
                </div>
              </div>

              {/* 溯源时间线 */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20" />

                <div className="space-y-8">
                  {traceSteps.map((step, idx) => (
                    <div key={idx} className="relative flex gap-4">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 z-10">
                        {idx + 1}
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-900">{step.step}</h4>
                          <span className="text-sm text-gray-500">{step.time}</span>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{step.description}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <span className="text-primary">📍</span> {step.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 产品信息 */}
              <div className="mt-8 pt-6 border-t">
                <h3 className="text-xl font-bold text-gray-900 mb-4">产品信息</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm text-gray-600">产品名称</label>
                    <p className="font-semibold text-gray-900">文山三七（20头）</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm text-gray-600">规 格</label>
                    <p className="font-semibold text-gray-900">20头/500g</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm text-gray-600">产 地</label>
                    <p className="font-semibold text-gray-900">云南文山</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm text-gray-600">检测报告</label>
                    <p className="font-semibold text-primary">BY2024031501</p>
                  </div>
                </div>
              </div>

              {/* 溯源优势 */}
              <div className="mt-8 bg-primary/5 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">溯源系统优势</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>全程记录，信息透明</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>扫码即查，方便快捷</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>质量保障，放心购买</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Quality;
