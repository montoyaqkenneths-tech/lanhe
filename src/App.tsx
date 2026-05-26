/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  User, 
  ShoppingBag, 
  ShoppingCart, 
  ChevronRight, 
  Truck, 
  Clock, 
  ShieldCheck, 
  RefreshCcw, 
  Plus, 
  X,
  CreditCard,
  Gift,
  Calendar,
  Ticket,
  ChevronUp,
  Store,
  Apple,
  Beef,
  GlassWater,
  Package,
  Sparkles,
  Baby,
  Dog,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Type definitions for the app state
interface Toast {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  tag?: string;
  category: string;
}

// Category data
const CATEGORIES = [
  { name: '新鲜果蔬', icon: Apple, color: 'bg-green-50 text-green-500 hover:bg-green-100' },
  { name: '肉禽水产', icon: Beef, color: 'bg-red-50 text-red-500 hover:bg-red-100' },
  { name: '休闲零食', icon: Package, color: 'bg-orange-50 text-orange-500 hover:bg-orange-100' },
  { name: '酒水饮料', icon: GlassWater, color: 'bg-blue-50 text-blue-500 hover:bg-blue-100' },
  { name: '日用百货', icon: ShoppingBag, color: 'bg-purple-50 text-purple-500 hover:bg-purple-100' },
  { name: '母婴用品', icon: Baby, color: 'bg-pink-50 text-pink-500 hover:bg-pink-100' },
  { name: '家居清洁', icon: Sparkles, color: 'bg-cyan-50 text-cyan-500 hover:bg-cyan-100' },
  { name: '宠物生活', icon: Dog, color: 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100' },
];

// Product data
const RECOMMENDED_PRODUCTS: Product[] = [
  { id: 1, name: '智利车厘子JJJ级 500g', price: 59.90, image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=300&h=300&fit=crop', category: '水果' },
  { id: 2, name: '伊利纯牛奶 250ml*16盒', price: 49.90, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop', category: '饮品' },
  { id: 3, name: '乐事薯片经典原味 70g', price: 6.90, image: 'https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=300&h=300&fit=crop', category: '零食' },
  { id: 4, name: '蓝月亮深层洁净洗衣液 2kg', price: 39.90, image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=300&h=300&fit=crop', category: '清洁' },
  { id: 5, name: '维达超韧抽纸 3层100抽', price: 12.90, image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=300&h=300&fit=crop', category: '日用' },
];

const TODAY_SELECTION: Product[] = [
  { id: 6, name: '活冻白虾 500g', price: 28.90, image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=300&fit=crop', tag: '今日特惠', category: '水产' },
  { id: 7, name: '智利三文鱼切片 200g', price: 39.90, image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=300&h=300&fit=crop', category: '水产' },
  { id: 8, name: '云南蓝莓 125g', price: 15.90, image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=300&h=300&fit=crop', category: '水果' },
  { id: 9, name: '有机生菜 约500g', price: 3.90, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=300&fit=crop', tag: '有机', category: '蔬菜' },
  { id: 10, name: '可生食鸡蛋 10枚', price: 9.90, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop', category: '生鲜' },
];

const MASCOT_URL = 'https://cdn.phototourl.com/free/2026-05-18-1e93e9a7-c8ee-4b0b-88c1-0664dc1a68f8.png';

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isBadgeAnimating, setIsBadgeAnimating] = useState(false);

  // Handle scroll for header effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToast = (message: string, type: Toast['type'] = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const addToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCartCount(prev => prev + 1);
    setIsBadgeAnimating(true);
    addToast('已加入购物车', 'success');
    setTimeout(() => setIsBadgeAnimating(false), 300);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      addToast(`正在搜索: ${searchQuery}`, 'info');
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Toast System */}
      <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`pointer-events-auto px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-white text-sm font-medium ${
                toast.type === 'success' ? 'bg-green-500' : 
                toast.type === 'warning' ? 'bg-yellow-500' :
                toast.type === 'error' ? 'bg-red-500' : 'bg-brand-500'
              }`}
            >
              {toast.type === 'success' && <ShieldCheck className="w-4 h-4" />}
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'glass border-b border-blue-100 shadow-sm' : 'bg-white/80 backdrop-blur-md border-b border-blue-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => addToast('欢迎来到蓝河超市！', 'success')}>
              <div className="relative w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-brand-200 transition-transform group-hover:scale-105">
                <img 
                  src={MASCOT_URL} 
                  alt="蓝河吉祥物" 
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.nextElementSibling) {
                      (target.nextElementSibling as HTMLElement).style.display = 'block';
                    }
                  }}
                />
                <Store className="hidden w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-black text-brand-600 leading-none tracking-tight">蓝河超市 <span className="text-[10px] font-normal text-brand-400 block uppercase tracking-wider">BLUE HIPPO MART</span></h1>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-xl mx-4">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="搜索新鲜蔬菜、进口零食..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full h-10 px-5 rounded-full bg-brand-50 border-2 border-transparent focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100 transition-all outline-none text-sm placeholder:text-slate-400"
                />
                <button 
                  onClick={handleSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-500 hover:scale-110 active:scale-95 transition-transform"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <div 
                className="flex flex-col items-center gap-1 text-[10px] sm:text-xs text-slate-500 hover:text-brand-600 cursor-pointer group transition-colors"
                onClick={() => addToast('请先登录', 'info')}
              >
                <User className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
                <span className="hidden sm:inline">登录/注册</span>
              </div>
              
              <div 
                className="relative flex flex-col items-center gap-1 text-[10px] sm:text-xs text-slate-500 hover:text-brand-600 cursor-pointer group transition-colors"
                onClick={() => addToast('进入购物车', 'info')}
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <motion.div 
                      key={cartCount}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white font-bold"
                    >
                      {cartCount}
                    </motion.div>
                  )}
                </div>
                <span className="hidden sm:inline">购物车</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="bg-white border-t border-slate-100 overflow-x-auto scrollbar-hide">
          <div className="max-w-7xl mx-auto px-8 py-2">
            <div className="flex items-center gap-8 h-8 text-sm">
              <a href="#" className="text-brand-600 font-bold border-b-2 border-brand-600 pb-1 text-sm whitespace-nowrap">首页</a>
              {['生鲜果蔬', '肉禽水产', '零食饮料', '日用百货', '家居清洁'].map(item => (
                <a key={item} href="#" className="text-slate-600 hover:text-brand-500 text-sm transition-colors whitespace-nowrap" onClick={() => addToast(`页面跳转: ${item}`, 'info')}>{item}</a>
              ))}
              <a href="#" className="text-red-500 font-medium text-sm animate-pulse whitespace-nowrap" onClick={() => addToast('限时促销活动', 'info')}>限时促销</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-gradient-to-r from-brand-600 to-brand-400 rounded-[2rem] h-auto lg:h-[260px] relative overflow-hidden flex items-center px-12 shadow-xl shadow-brand-100">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 max-w-md z-10 py-12 lg:py-0 text-left"
          >
            <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur rounded-full text-white text-[10px] font-bold tracking-widest uppercase">Quality First</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">新鲜好物<br />快乐生活</h2>
            <p className="text-brand-50 opacity-90 text-sm">源头直采 · 极速达 · 品质保障</p>
            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-brand-600 px-8 py-3 rounded-full font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              立即选购
            </button>
          </motion.div>
          
          {/* Mascot in Hero */}
          <div className="absolute right-10 bottom-0 w-[240px] h-[220px] lg:w-[320px] lg:h-[300px] z-10 hidden sm:block">
            <img 
              src={MASCOT_URL} 
              alt="Blue Hippo" 
              className="w-full h-full object-contain animate-float"
              style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-[-50px] right-[100px] w-64 h-64 bg-brand-300/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-100px] right-[300px] w-48 h-48 bg-brand-200/20 rounded-full blur-2xl"></div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-12">
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-4 px-2">
          {CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="flex flex-col items-center gap-3 cursor-pointer group" 
              onClick={() => addToast(`分类: ${cat.name}`, 'success')}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm group-hover:rotate-12 ${cat.color.split(' ')[0]} ${cat.color.split(' ')[1]}`}>
                <cat.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <span className="text-xs font-bold text-slate-600">{cat.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Service Promise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-brand-50/80 to-blue-50/80 rounded-[2rem] p-8 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative border border-white">
          <div className="flex-shrink-0 relative">
            <motion.div 
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-24 h-24 lg:w-32 lg:h-32"
            >
              <img src={MASCOT_URL} alt="Mascot" className="w-full h-full object-contain filter drop-shadow-lg" style={{ transform: 'scaleX(-1)' }} referrerPolicy="no-referrer" />
            </motion.div>
            <div className="absolute -top-2 -right-2 bg-white rounded-xl shadow-sm p-1">
              <Sparkles className="w-4 h-4 text-brand-400" />
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[
              { title: '满99元免运费', sub: '全岛配送直达', icon: Truck },
              { title: '30分钟极速达', sub: '半小时送到家', icon: Clock },
              { title: '百分百正品', sub: '严选优质货源', icon: ShieldCheck },
              { title: '七天无理由', sub: '售后退换无忧', icon: RefreshCcw }
            ].map((p, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white shadow-sm cursor-pointer group"
                onClick={() => addToast(p.title, 'info')}
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-100 flex items-center justify-center flex-shrink-0 text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                  <p.icon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-slate-800 text-sm truncate">{p.title}</div>
                  <div className="text-[10px] text-slate-400 font-medium truncate uppercase tracking-wider">{p.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <h2 className="text-lg lg:text-xl font-bold flex items-center gap-2 text-slate-800">
              <span className="w-1.5 h-6 bg-brand-500 rounded-full"></span>
              为你推荐
            </h2>
          </div>
          <button className="text-xs font-bold text-slate-400 hover:text-brand-500 transition-colors flex items-center gap-1 group" onClick={() => addToast('查看更多推荐', 'info')}>
            查看更多 &gt;
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {RECOMMENDED_PRODUCTS.map((prod, i) => (
            <ProductCard key={prod.id} product={prod} index={i} onAdd={addToCart} onToast={addToast} />
          ))}
        </div>
      </section>

      {/* Membership Banner (Clean Minimalism Style) */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="h-20 lg:h-24 bg-slate-900 rounded-2xl flex items-center justify-between px-8 relative overflow-hidden group border border-slate-800">
          <div className="flex items-center gap-4 z-10">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-tr from-yellow-500 to-amber-200 rounded-xl flex items-center justify-center text-slate-900 shadow-glow">
              <Ticket className="w-6 h-6 lg:w-7 lg:h-7" strokeWidth={2.5} />
            </div>
            <div className="text-left">
              <p className="text-white font-black text-sm lg:text-base">加入蓝河超市PLUS会员</p>
              <p className="text-slate-400 text-[10px] lg:text-xs">享全年免运费 + 每周三88折专属优惠</p>
            </div>
          </div>
          <button 
            onClick={() => addToast('PLUS会员功能即将开放', 'success')}
            className="z-10 bg-amber-400 hover:bg-amber-300 text-slate-900 px-6 py-2.5 rounded-full font-black text-xs transition-colors shadow-lg shadow-amber-500/10 active:scale-95"
          >
            立即开通
          </button>
          <img 
            src={MASCOT_URL} 
            className="absolute -right-4 -bottom-10 w-32 h-32 opacity-20 rotate-12 group-hover:scale-110 group-hover:rotate-0 transition-all duration-700 pointer-events-none" 
            alt="Mascot"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Today's selection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <h2 className="text-lg lg:text-xl font-bold flex items-center gap-2 text-slate-800">
              <span className="w-1.5 h-6 bg-brand-500 rounded-full"></span>
              今日鲜选
            </h2>
            <div className="hidden sm:flex items-center gap-2 px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold rounded-full border border-red-100 uppercase tracking-tighter">
              Flash Deals
            </div>
          </div>
          <button className="text-xs font-bold text-slate-400 hover:text-brand-500 transition-colors flex items-center gap-1 group" onClick={() => addToast('查看更多特惠', 'info')}>
            查看更多 &gt;
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {TODAY_SELECTION.map((prod, i) => (
            <ProductCard key={prod.id} product={prod} index={i} onAdd={addToCart} onToast={addToast} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10">
                  <img src={MASCOT_URL} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="text-lg font-black text-brand-600">蓝河超市</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">BLUE HIPPO MART</div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                新鲜生活，每一天。为您提供最优质的全球生鲜好物，让快乐直达家门口。
              </p>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-colors cursor-pointer">
                    <Sparkles className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-black text-slate-800 mb-6 uppercase tracking-wider text-sm">帮助中心</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                {['购物指南', '支付方式', '配送说明', '常见问题'].map(item => (
                  <li key={item} className="hover:text-brand-500 transition-colors cursor-pointer flex items-center gap-2 group">
                    <div className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-brand-500 transition-colors"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black text-slate-800 mb-6 uppercase tracking-wider text-sm">关注我们</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                {['关于我们', '诚聘英才', '媒体报道', '法律声明'].map(item => (
                  <li key={item} className="hover:text-brand-500 transition-colors cursor-pointer flex items-center gap-2 group">
                    <div className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-brand-500 transition-colors"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black text-slate-800 mb-6 uppercase tracking-wider text-sm">下载APP</h4>
              <div className="flex items-center gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 group cursor-pointer hover:border-brand-200 hover:bg-brand-50 transition-all">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-300 group-hover:text-brand-400">
                  <div className="grid grid-cols-2 gap-1 p-3">
                    <div className="w-full h-full bg-current rounded-sm"></div>
                    <div className="w-full h-full bg-current rounded-sm"></div>
                    <div className="w-full h-full bg-current rounded-sm"></div>
                    <div className="w-full h-full bg-current rounded-sm"></div>
                  </div>
                </div>
                <div>
                  <div className="font-black text-slate-800 text-xs mb-1">扫描下载APP</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">NEW USER GIFT PV</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <p>© 2024 BLUE HIPPO MART. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-600 transition-colors">PRIVACY POLICY</a>
              <a href="#" className="hover:text-slate-600 transition-colors">TERMS OF SERVICE</a>
              <a href="#" className="hover:text-slate-600 transition-colors">COOKIES SETTINGS</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FAB - Back to top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-brand-500 hover:shadow-xl transition-all interactive-btn group"
          >
            <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// Product Card Sub-component
const ProductCard: React.FC<{ product: Product, index: number, onAdd: (e: React.MouseEvent) => void, onToast: (m: string, type?: Toast['type']) => void }> = ({ product, index, onAdd, onToast }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 5) * 0.05 }}
      className="interactive-card bg-white rounded-2xl p-3 cursor-pointer group border border-slate-100 hover:shadow-xl hover:shadow-brand-100/50" 
      onClick={() => onToast(`查看详情: ${product.name}`)}
    >
      <div className="aspect-square bg-slate-50 rounded-xl mb-3 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {product.tag && (
          <div className={`absolute top-2 left-2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ${product.tag === '今日特价' || product.tag === '今日特惠' ? 'bg-red-500' : 'bg-brand-500'}`}>
            {product.tag === '今日特价' ? '今日特惠' : product.tag}
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onAdd}
          className="absolute bottom-2 right-2 w-8 h-8 bg-brand-500 text-white rounded-lg flex items-center justify-center shadow-lg shadow-brand-100 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
        >
          <Plus className="w-5 h-5" strokeWidth={3} />
        </motion.button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1 line-clamp-1 group-hover:text-brand-600 transition-colors">{product.name}</h4>
        <p className="text-[10px] text-slate-400 mb-2 truncate uppercase tracking-widest">{product.category} · 新鲜直达</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xs font-bold text-red-500">￥</span>
            <span className="text-lg font-bold text-red-500 leading-none">{product.price.toFixed(1).split('.')[0]}</span>
            <span className="text-xs font-bold text-red-500">.{product.price.toFixed(2).split('.')[1]}</span>
          </div>
          <button className="w-7 h-7 bg-brand-50 text-brand-400 rounded-lg flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
