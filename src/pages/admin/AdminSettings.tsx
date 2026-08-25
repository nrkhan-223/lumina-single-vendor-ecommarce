import React, { useState } from 'react';
import { Save, Image as ImageIcon, Layout, Tag, Plus, X } from 'lucide-react';
import { useSettingsStore } from '../../stores/settingsStore';
import { CategoryItem, BannerItem } from '../../types';

export function AdminSettings() {
  const { categories: initialCategories, banners: initialBanners } = useSettingsStore();

  const [categories, setCategories] = useState<CategoryItem[]>(initialCategories);
  const [banners, setBanners] = useState<BannerItem[]>(initialBanners);
  const [newCatName, setNewCatName] = useState('');
  const [newSubcatInputs, setNewSubcatInputs] = useState<Record<string, string>>({});

  const addCategory = () => {
    if (!newCatName.trim()) return;
    const newCat: CategoryItem = {
      id: newCatName.toLowerCase().replace(/\s+/g, '-'),
      name: newCatName.trim(),
      subcategories: []
    };
    setCategories(prev => [...prev, newCat]);
    setNewCatName('');
  };

  const removeCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const addSubcategory = (catId: string) => {
    const input = newSubcatInputs[catId];
    if (!input || !input.trim()) return;
    setCategories(prev => prev.map(c => {
      if (c.id === catId && !c.subcategories.includes(input.trim())) {
        return { ...c, subcategories: [...c.subcategories, input.trim()] };
      }
      return c;
    }));
    setNewSubcatInputs(prev => ({ ...prev, [catId]: '' }));
  };

  const removeSubcategory = (catId: string, sub: string) => {
    setCategories(prev => prev.map(c => {
      if (c.id === catId) {
        return { ...c, subcategories: c.subcategories.filter(s => s !== sub) };
      }
      return c;
    }));
  };

  const updateBannerField = (bannerId: string, field: string, value: string) => {
    setBanners(prev => prev.map(b => {
      if (b.id === bannerId) {
        return { ...b, [field]: value };
      }
      return b;
    }));
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-1">Store Settings</h1>
          <p className="text-sm font-bold tracking-widest text-zinc-500 uppercase">Manage store configuration and content</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shrink-0"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* Categories Section */}
        <section className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
              <Tag className="w-5 h-5 text-zinc-900 dark:text-white" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Categories & Subcategories</h2>
              <p className="text-xs text-zinc-500 mt-1">Manage your product taxonomy</p>
            </div>
          </div>
          
          <div className="p-6 sm:p-8 space-y-8">
            {/* Add New Category */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') addCategory(); }}
                placeholder="New Category Name (e.g. Bathroom)"
                className="flex-1 min-w-0 px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
              />
              <button 
                onClick={addCategory}
                className="px-6 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-white transition-colors whitespace-nowrap"
              >
                Add Category
              </button>
            </div>

            {/* Existing Categories */}
            <div className="space-y-6">
              {categories.map(category => (
                <div key={category.id} className="bg-zinc-50 dark:bg-zinc-950/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="text-sm font-black tracking-widest uppercase text-zinc-900 dark:text-white">
                      {category.name}
                    </h3>
                    <button 
                      onClick={() => removeCategory(category.id)}
                      className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors uppercase tracking-widest"
                    >
                      Delete
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.map(sub => (
                        <div key={sub} className="flex items-center gap-2 bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white">
                          <span>{sub}</span>
                          <button 
                            onClick={() => removeSubcategory(category.id, sub)}
                            className="text-zinc-400 hover:text-red-500 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex gap-2 max-w-sm">
                      <input 
                        type="text" 
                        value={newSubcatInputs[category.id] || ''}
                        onChange={(e) => setNewSubcatInputs(prev => ({ ...prev, [category.id]: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === 'Enter') addSubcategory(category.id); }}
                        placeholder="Add subcategory..."
                        className="flex-1 min-w-0 px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                      />
                      <button 
                        onClick={() => addSubcategory(category.id)}
                        className="p-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Banners Section */}
        <section className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
              <Layout className="w-5 h-5 text-zinc-900 dark:text-white" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Home Page Banners</h2>
              <p className="text-xs text-zinc-500 mt-1">Manage hero and showcase imagery</p>
            </div>
          </div>
          
          <div className="p-6 sm:p-8 space-y-8">
            {banners.map(banner => (
              <div key={banner.id} className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-zinc-50 dark:bg-zinc-950/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                {/* Image Preview */}
                <div className="lg:col-span-1">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 group">
                    {banner.imageUrl ? (
                      <img 
                        src={banner.imageUrl} 
                        alt={banner.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-zinc-400" />
                      </div>
                    )}
                    <div className="absolute top-2 left-2 px-2 py-1 bg-black/80 backdrop-blur-md rounded text-[10px] font-black tracking-widest uppercase text-white">
                      {banner.type}
                    </div>
                  </div>
                </div>
                
                {/* Banner Form */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Eyebrow Title</label>
                      <input 
                        type="text" 
                        value={banner.title}
                        onChange={(e) => updateBannerField(banner.id, 'title', e.target.value)}
                        placeholder="e.g. The Fall Collection"
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Heading</label>
                      <input 
                        type="text" 
                        value={banner.heading}
                        onChange={(e) => updateBannerField(banner.id, 'heading', e.target.value)}
                        placeholder="e.g. Form & Function"
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                      />
                    </div>
                  </div>
                  
                  {banner.type === 'hero' && (
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Description</label>
                      <textarea 
                        value={banner.description || ''}
                        onChange={(e) => updateBannerField(banner.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white resize-none"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Image URL</label>
                      <input 
                        type="url" 
                        value={banner.imageUrl}
                        onChange={(e) => updateBannerField(banner.id, 'imageUrl', e.target.value)}
                        placeholder="https://..."
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Link Target</label>
                      <input 
                        type="text" 
                        value={banner.linkUrl}
                        onChange={(e) => updateBannerField(banner.id, 'linkUrl', e.target.value)}
                        placeholder="/category/all"
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
