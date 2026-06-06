import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Input, Textarea } from '../components/common/Input';
import { useAppStore } from '../store';

const Contact: React.FC = () => {
  const { addConsultation } = useAppStore();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    content: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addConsultation({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      content: formData.content,
      type: 'cooperation',
    });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', content: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-24">
      {/* 页面标题 */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=400&fit=crop"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">联系我们</h1>
          <p className="text-white/80 text-center mt-4 max-w-2xl mx-auto">
            我们期待与您的合作
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* 联系信息 */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">联系方式</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">公司地址</h3>
                    <p className="text-gray-600">江西省樟树市临江镇、刘公庙镇</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">联系电话</h3>
                    <p className="text-gray-600">18270573449</p>
                    <p className="text-gray-600">0871-12345678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">电子邮箱</h3>
                    <p className="text-gray-600">3686455360@qq.com</p>
                    <p className="text-gray-600">3686455360@qq.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">工作时间</h3>
                    <p className="text-gray-600">周一至周五：8:00 - 18:00</p>
                    <p className="text-gray-600">周六：9:00 - 16:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 联系表单 */}
            <div>
              <div className="bg-secondary rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">在线留言</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">提交成功！</h3>
                    <p className="text-gray-600">我们会尽快与您联系</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                      label="您的姓名"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="请输入您的姓名"
                    />
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <Input
                        label="联系电话"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="请输入您的电话"
                      />
                      <Input
                        label="电子邮箱"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="请输入您的邮箱"
                      />
                    </div>
                    
                    <Textarea
                      label="留言内容"
                      name="content"
                      value={formData.content}
                      onChange={handleChange}
                      required
                      placeholder="请输入您想咨询的内容..."
                    />
                    
                    <Button type="submit" size="lg" className="w-full">
                      <Send className="w-5 h-5 mr-2" />
                      提交留言
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
