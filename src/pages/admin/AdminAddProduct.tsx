import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Save, X, Plus } from 'lucide-react';
import { Product } from '../../types';

const CATEGORIES_MAP: Record<string, string[]> = {
  living: ['Seating', 'Tables', 'Storage', 'Lighting', 'Decor'],
  bedroom: ['Beds', 'Nightstands', 'Dressers', 'Bedding', 'Lighting'],
  kitchen: ['Dining Tables', 'Seating', 'Storage', 'Cookware', 'Tabletop'],
  office: ['Desks', 'Chairs', 'Storage', 'Lighting', 'Accessories']
};

export function AdminAddProduct() {
  const navigate = useNavigate();
  // We can just use an internal state for form since we're mostly mocking it right now
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    subCategory: '',
    description: '',
  });

  const [sizes, setSizes] = useState<string[]>(['Standard', 'Large', 'Oversized']);
  const [colors, setColors] = useState<{name: string, code: string}[]>([
    { name: 'Matte Black', code: '#18181b' },
    { name: 'Raw Concrete', code: '#d4d4d8' },
    { name: 'Warm Stone', code: '#78716c' }
  ]);
  const [sizeInput, setSizeInput] = useState('');
  const [colorNameInput, setColorNameInput] = useState('');
  const [colorCodeInput, setColorCodeInput] = useState('#000000');
  
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      // Import ApiClient inside or at top level. Let's make sure it's imported at top.
      const payload = {
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        subcategory: formData.subCategory,
        description: formData.description,
        sizes: sizes,
        colors: colors,
        images: images.length > 0 ? images.map(url => ({ url })) : []
      };
      
      const { ApiClient } = await import('../../api/apiClient');
      await ApiClient.createProduct(payload);
      
      console.log('Product added');
      navigate('/admin/products');
    } catch (err: any) {
      console.error('Failed to add product:', err);
      setError(err.message || 'Failed to add product');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'category') {
      setFormData(prev => ({ ...prev, category: value, subCategory: '' }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddSize = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (sizeInput.trim() && !sizes.includes(sizeInput.trim())) {
        setSizes([...sizes, sizeInput.trim()]);
      }
      setSizeInput('');
    }
  };

  const handleAddColor = () => {
    if (colorNameInput.trim() && !colors.find(c => c.name === colorNameInput.trim())) {
      setColors([...colors, { name: colorNameInput.trim(), code: colorCodeInput }]);
      setColorNameInput('');
      setColorCodeInput('#000000');
    }
  };

  const removeSize = (sizeToRemove: string) => {
    setSizes(sizes.filter(s => s !== sizeToRemove));
  };

  const removeColor = (colorNameToRemove: string) => {
    setColors(colors.filter(c => c.name !== colorNameToRemove));
  };

  const handleAddImage = () => {
    if (imageUrlInput.trim() && !images.includes(imageUrlInput.trim())) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const removeImage = (imgToRemove: string) => {
    setImages(images.filter(i => i !== imgToRemove));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/products')}
            className="p-2 text-zinc-400 hover:text-black dark:hover:text-white transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-1">Add Product</h1>
            <p className="text-sm font-bold tracking-widest text-zinc-500 uppercase">Create a new item</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/admin/products')}
            className="px-6 py-3 rounded-full text-xs font-black tracking-widest uppercase text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </header>
      
      {error && (
        <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-xl font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">General Information</h2>
            
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Product Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g. Minimalist Ceramic Vase"
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe your product..."
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white resize-none"
                required
              />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Pricing & Inventory</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Price ($)</label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">SKU / Stock</label>
                <input 
                  type="text" 
                  placeholder="Stock Quantity"
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-8">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-2">Variants</h2>
            
            {/* Sizes */}
            <div className="space-y-4">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Sizes</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {sizes.map(size => (
                  <div key={size} className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-lg text-sm text-zinc-900 dark:text-white">
                    <span>{size}</span>
                    <button 
                      type="button" 
                      onClick={() => removeSize(size)}
                      className="text-zinc-400 hover:text-red-500 transition-colors ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <input 
                type="text" 
                value={sizeInput}
                onChange={(e) => setSizeInput(e.target.value)}
                onKeyDown={handleAddSize}
                placeholder="Type a size and press Enter (e.g., Standard, Large)"
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
              />
            </div>

            <hr className="border-zinc-200 dark:border-zinc-800" />

            {/* Colors/Finishes */}
            <div className="space-y-4">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Colors / Finishes</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {colors.map(color => (
                  <div key={color.name} className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-lg text-sm text-zinc-900 dark:text-white">
                    <span 
                      className="w-3 h-3 rounded-full border border-black/10 dark:border-white/10" 
                      style={{ backgroundColor: color.code }}
                    />
                    <span>{color.name}</span>
                    <button 
                      type="button" 
                      onClick={() => removeColor(color.name)}
                      className="text-zinc-400 hover:text-red-500 transition-colors ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={colorCodeInput}
                  onChange={(e) => setColorCodeInput(e.target.value)}
                  className="w-12 h-12 shrink-0 rounded-xl cursor-pointer border-0 bg-transparent p-0"
                />
                <input 
                  type="text" 
                  value={colorNameInput}
                  onChange={(e) => setColorNameInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddColor(); } }}
                  placeholder="Color name (e.g., Matte Black)"
                  className="flex-1 min-w-0 px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                />
                <button 
                  type="button"
                  onClick={handleAddColor}
                  className="shrink-0 p-3 bg-black dark:bg-white text-white dark:text-black rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Organization</h2>
            
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                required
              >
                <option value="" disabled className="bg-white dark:bg-zinc-900">Select Category</option>
                <option value="living" className="bg-white dark:bg-zinc-900">Living</option>
                <option value="bedroom" className="bg-white dark:bg-zinc-900">Bedroom</option>
                <option value="kitchen" className="bg-white dark:bg-zinc-900">Kitchen</option>
                <option value="office" className="bg-white dark:bg-zinc-900">Office</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Subcategory</label>
              <select 
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                disabled={!formData.category}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                required
              >
                <option value="" disabled className="bg-white dark:bg-zinc-900">
                  {formData.category ? 'Select Subcategory' : 'Select a category first'}
                </option>
                {formData.category && CATEGORIES_MAP[formData.category]?.map(sub => (
                  <option key={sub} value={sub.toLowerCase()} className="bg-white dark:bg-zinc-900">
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Media (Multiple Images)</h2>
            
            <div className="space-y-4">
              <label className="text-xs font-bold tracking-widest uppercase text-zinc-500 block">Add Image URL</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="url" 
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddImage(); } }}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 min-w-0 px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                />
                <button 
                  type="button"
                  onClick={handleAddImage}
                  className="w-full sm:w-auto shrink-0 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap"
                >
                  Add
                </button>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden group">
                      <img 
                        src={img} 
                        alt={`Product view ${idx + 1}`} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                      {idx === 0 && (
                        <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded">
                          Primary
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          type="button" 
                          onClick={() => removeImage(img)}
                          className="p-2 bg-white rounded-full text-red-600 hover:scale-110 transition-transform shadow-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {images.length === 0 && (
                <div className="aspect-square w-full rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center p-6 text-center bg-zinc-50/50 dark:bg-zinc-950/50">
                  <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3">
                    <Upload className="w-5 h-5 text-zinc-400" />
                  </div>
                  <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400">No images added</p>
                  <p className="text-[10px] text-zinc-400 mt-1 uppercase tracking-widest">Add URLs above</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
