import { useActionState, useEffect, useRef } from "react";
import { X, Loader2, Package, Tag, DollarSign, Image as ImageIcon, Star, Layers, Percent, Box } from "lucide-react";
import toast from "react-hot-toast";
import { ProductDetails } from "@/models/Product";

interface UpdateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductDetails;
  onUpdateSuccess: (updatedProduct: ProductDetails) => void;
}

interface FormState {
  success: boolean | null;
  message: string | null;
  updatedProduct?: ProductDetails | null;
}

const initialState: FormState = {
  success: null,
  message: null,
  updatedProduct: null,
};

async function updateProductAction(
  productId: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const title = formData.get("title") as string;
  const price = parseFloat(formData.get("price") as string);
  const description = formData.get("description") as string;
  const thumbnail = formData.get("thumbnail") as string;
  const category = formData.get("category") as string;
  const rating = parseFloat(formData.get("rating") as string);
  const brand = formData.get("brand") as string;
  const stock = formData.get("stock") as string;
  const discountPercentage = formData.get("discountPercentage") as string;

  if (!title || isNaN(price) || !description || !thumbnail || !category || isNaN(rating)) {
    return {
      success: false,
      message: "Please fill in all required fields with valid values.",
    };
  }

  try {
    const res = await fetch(`/api/products/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        price,
        description,
        thumbnail,
        category,
        rating,
        brand: brand || undefined,
        stock: stock ? parseInt(stock) : undefined,
        discountPercentage: discountPercentage ? parseFloat(discountPercentage) : undefined,
      }),
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Failed to update product.",
      };
    }

    return {
      success: true,
      message: "Product updated successfully!",
      updatedProduct: json.data,
    };
  } catch (error) {
    console.error("Error updating product:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export default function UpdateProductModal({
  isOpen,
  onClose,
  product,
  onUpdateSuccess,
}: UpdateProductModalProps) {
  const boundAction = updateProductAction.bind(null, product._id);
  const [state, formAction, isPending] = useActionState(boundAction, initialState);

  const lastStateRef = useRef(state);

  // React to form action results
  useEffect(() => {
    if (state !== lastStateRef.current) {
      lastStateRef.current = state;

      if (state.success === true) {
        toast.success(state.message || "Product updated successfully!");
        if (state.updatedProduct) {
          onUpdateSuccess(state.updatedProduct);
        }
        onClose();
      } else if (state.success === false) {
        toast.error(state.message || "Failed to update product.");
      }
    }
  }, [state, onUpdateSuccess, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-zinc-950/40 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-surface-card border border-surface-border rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh] transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-text-primary">Update Product</h2>
            <p className="text-sm text-text-muted">Edit the fields below to update the catalog item</p>
          </div>
        </div>

        {/* Using key={product._id} resets the defaultValues when the product changes */}
        <form action={formAction} key={product._id} className="space-y-6">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" /> Product Title *
            </label>
            <input
              type="text"
              name="title"
              required
              defaultValue={product.title}
              placeholder="e.g. Premium Wireless Earbuds"
              className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            />
          </div>

          {/* Grid layout for numeric fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5" /> Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                name="price"
                required
                min="0"
                defaultValue={product.price}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>

            {/* Rating */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500" /> Rating (0 - 5) *
              </label>
              <input
                type="number"
                step="0.1"
                name="rating"
                required
                min="0"
                max="5"
                defaultValue={product.rating}
                placeholder="4.5"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          {/* Category & Thumbnail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Category *
              </label>
              <input
                type="text"
                name="category"
                required
                defaultValue={product.category}
                placeholder="e.g. electronics"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5" /> Thumbnail URL *
              </label>
              <input
                type="url"
                name="thumbnail"
                required
                defaultValue={product.thumbnail}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
              Product Description *
            </label>
            <textarea
              name="description"
              required
              rows={3}
              defaultValue={product.description}
              placeholder="Write a compelling description of the product features..."
              className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm resize-none"
            />
          </div>

          <div className="h-px bg-surface-border my-6" />
          <h3 className="text-sm font-black text-text-primary flex items-center gap-2">
            <span>Optional Details</span>
            <span className="text-xs font-normal text-text-muted">(Optional)</span>
          </h3>

          {/* Grid layout for optional fields */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                Brand
              </label>
              <input
                type="text"
                name="brand"
                defaultValue={product.brand || ""}
                placeholder="e.g. Sony"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5" /> Stock
              </label>
              <input
                type="number"
                name="stock"
                defaultValue={product.stock !== undefined ? String(product.stock) : ""}
                min="0"
                placeholder="e.g. 50"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5" /> Discount %
              </label>
              <input
                type="number"
                step="0.01"
                name="discountPercentage"
                defaultValue={product.discountPercentage !== undefined ? String(product.discountPercentage) : ""}
                min="0"
                max="100"
                placeholder="e.g. 10.5"
                className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="flex-1 py-3.5 px-4 text-center text-sm font-bold text-text-secondary bg-surface-muted hover:bg-surface-hover rounded-xl transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 py-3.5 px-4 text-center text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 rounded-xl transition-all duration-200 shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
