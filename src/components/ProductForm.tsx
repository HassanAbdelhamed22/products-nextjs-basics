import { useActionState } from "react";
import {
  Plus,
  Loader2,
  Package,
  Tag,
  DollarSign,
  Image as ImageIcon,
  Star,
  Layers,
  Percent,
  Box,
} from "lucide-react";
import toast from "react-hot-toast";

interface FormState {
  success: boolean | null;
  message: string | null;
}

const initialState: FormState = {
  success: null,
  message: null,
};

async function addProductAction(
  prevState: FormState,
  formData: FormData,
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

  // Validation
  if (
    !title ||
    isNaN(price) ||
    !description ||
    !thumbnail ||
    !category ||
    isNaN(rating)
  ) {
    return {
      success: false,
      message: "Please fill in all required fields with valid values.",
    };
  }

  try {
    const res = await fetch("/api/products", {
      method: "POST",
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
        discountPercentage: discountPercentage
          ? parseFloat(discountPercentage)
          : undefined,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Failed to save the product.");
      return {
        success: false,
        message: data.message || "Failed to save the product.",
      };
    }

    toast.success(data.message || "Product added successfully!");
    return {
      success: true,
      message: "Product added successfully!",
    };
  } catch (error) {
    console.error("Error creating product:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export default function ProductForm() {
  const [state, formAction, isPending] = useActionState(
    addProductAction,
    initialState,
  );

  return (
    <div className="max-w-2xl mx-auto bg-surface-card border border-surface-border rounded-3xl p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
          <Package className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-text-primary">
            Add New Product
          </h2>
          <p className="text-sm text-text-muted">
            Insert a new item into the store catalog
          </p>
        </div>
      </div>

      <form
        action={formAction}
        key={state.success ? "success-reset" : "form-active"}
        className="space-y-6"
      >
        {state.message && (
          <div
            className={`p-4 rounded-xl text-sm font-semibold border ${
              state.success
                ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-800/30"
                : "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-200/50 dark:border-red-800/30"
            }`}
          >
            {state.message}
          </div>
        )}

        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" /> Product Title *
          </label>
          <input
            type="text"
            name="title"
            required
            placeholder="e.g. Premium Wireless Earbuds"
            className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
          />
        </div>

        {/* Grid layout for short numeric fields */}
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
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
            Product Description *
          </label>
          <textarea
            name="description"
            required
            rows={3}
            placeholder="Write a compelling description of the product features..."
            className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm resize-none"
          />
        </div>

        {/* Optional Collapsible Details Section Header */}
        <div className="h-px bg-surface-border my-6" />
        <h3 className="text-sm font-black text-text-primary flex items-center gap-2">
          <span>Optional Details</span>
          <span className="text-xs font-normal text-text-muted">
            (Optional)
          </span>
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
              min="0"
              max="100"
              placeholder="e.g. 10.5"
              className="w-full px-4 py-3 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full mt-2 py-3.5 px-4 text-center text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 rounded-xl transition-all duration-200 shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 cursor-pointer"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving Product...</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
