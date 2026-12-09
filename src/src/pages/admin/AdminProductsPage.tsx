import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ProductVisual } from '../../components/common/ProductVisual';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';
import { PRODUCT_CATEGORIES } from '../../data/seedData';
import { Product, ProductVisualType } from '../../types/portal';

const VISUAL_PRESETS: Array<{
  label: string;
  visualType: ProductVisualType;
  imageUrl?: string;
}> = [
  {
    label: 'Cloud Compute Module (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_cloud_server_1796636006608.jpg',
  },
  {
    label: 'Analytics Display (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_analytics_display_1796636009228.jpg',
  },
  {
    label: 'Security Passkey (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_security_key_1796636008933.jpg',
  },
  {
    label: 'Workspace Audio Headset (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_audio_headset_1796636008637.jpg',
  },
  {
    label: 'Workstation Keyboard Kit (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_smart_desk_1796636008426.jpg',
  },
  {
    label: 'Mesh Network Gateway (Photo)',
    visualType: 'image',
    imageUrl: '/src/assets/images/product_network_router_1796636009567.jpg',
  },
  { label: 'Encrypted Vault (Illustration)', visualType: 'svg-vault' },
  { label: 'Workflow Automation (Illustration)', visualType: 'svg-workflow' },
  { label: 'Security Shield (Illustration)', visualType: 'svg-shield' },
  { label: 'API Gateway (Illustration)', visualType: 'svg-gateway' },
  { label: 'Onboarding Service (Illustration)', visualType: 'svg-concierge' },
  { label: 'Compliance Audit (Illustration)', visualType: 'svg-audit' },
];

export function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct, getProductSummary } =
    usePortal();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>(PRODUCT_CATEGORIES[0]);
  const [type, setType] = useState<'Product' | 'Service'>('Product');
  const [priceLabel, setPriceLabel] = useState('');
  const [description, setDescription] = useState('');
  const [presetIndex, setPresetIndex] = useState(0);
  const [formError, setFormError] = useState('');

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setCategory(PRODUCT_CATEGORIES[0]);
    setType('Product');
    setPriceLabel('');
    setDescription('');
    setPresetIndex(6);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategory(product.category);
    setType(product.type);
    setPriceLabel(product.priceLabel);
    setDescription(product.description);
    const idx = VISUAL_PRESETS.findIndex(
      (p) =>
        p.visualType === product.visualType &&
        (p.visualType !== 'image' || p.imageUrl === product.imageUrl)
    );
    setPresetIndex(idx >= 0 ? idx : 6);
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setFormError('Product or service name must be at least 3 characters.');
      return;
    }
    if (!priceLabel.trim()) {
      setFormError('Please provide a price or plan label (e.g., "$99 / mo").');
      return;
    }
    if (description.trim().length < 15) {
      setFormError('Description must be at least 15 characters.');
      return;
    }

    const preset = VISUAL_PRESETS[presetIndex] ?? VISUAL_PRESETS[6];
    const payload: Omit<Product, 'id' | 'createdAt'> = {
      name: name.trim(),
      category,
      type,
      priceLabel: priceLabel.trim(),
      description: description.trim(),
      visualType: preset.visualType,
      imageUrl: preset.imageUrl,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Product & Service Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, update, or remove products and services available for customer review.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
        >
          <Plus size={16} />
          <span>Add Product / Service</span>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const summary = getProductSummary(product.id);
          return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <ProductVisual product={product} className="aspect-4/3 w-full" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {product.category} · {product.type}
                  </span>
                  <span className="font-mono text-slate-700">{product.priceLabel}</span>
                </div>

                <h2 className="mt-1.5 text-base font-semibold text-slate-900">
                  {product.name}
                </h2>
                <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <StarRatingDisplay rating={summary.averageRating} showNumeric />
                  <span className="text-xs text-slate-500 tabular-nums">
                    {summary.approvedCount} approved · {summary.totalCount} total
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(product)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-semibold text-slate-900">
                {editingProduct ? 'Edit Catalog Item' : 'Add New Product or Service'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {formError && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {formError}
              </p>
            )}

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="prod-name"
                  className="block text-sm font-medium text-slate-800"
                >
                  Name
                </label>
                <input
                  id="prod-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Enterprise Insights Suite"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="prod-category"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prod-type"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Offering Type
                  </label>
                  <select
                    id="prod-type"
                    value={type}
                    onChange={(e) => setType(e.target.value as 'Product' | 'Service')}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Product">Product</option>
                    <option value="Service">Service</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="prod-price"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Price / Plan Label
                  </label>
                  <input
                    id="prod-price"
                    type="text"
                    value={priceLabel}
                    onChange={(e) => setPriceLabel(e.target.value)}
                    placeholder="$99 / mo"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-visual"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Card Visual
                  </label>
                  <select
                    id="prod-visual"
                    value={presetIndex}
                    onChange={(e) => setPresetIndex(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    {VISUAL_PRESETS.map((preset, idx) => (
                      <option key={preset.label} value={idx}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="prod-desc"
                  className="block text-sm font-medium text-slate-800"
                >
                  Description
                </label>
                <textarea
                  id="prod-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the key capabilities and target use case..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  {editingProduct ? 'Save Changes' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product or Service"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.name}"? All reviews associated with this catalog item will also be removed.`
            : ''
        }
        confirmLabel="Delete Item"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteProduct(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
