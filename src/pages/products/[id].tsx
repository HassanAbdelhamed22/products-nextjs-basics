import { useRouter } from "next/router";
import Link from "next/link";
import { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, Star, Edit2, Trash2 } from "lucide-react";
import Image from "next/image";
import { ProductDetails } from "@/models/product";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import UpdateProductModal from "@/components/UpdateProductModal";
import ConfirmDeleteModal from "@/components/ConfirmDeleteModal";
import { useSession } from "next-auth/react";

interface ProductProps {
  product: ProductDetails | null;
}

export default function Product({ product: initialProduct }: ProductProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setProduct(initialProduct);
  }, [initialProduct]);

  if (!product || product._id === undefined) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <p className="text-red-500 font-semibold text-lg">Product not found</p>
        <Link
          href="/products"
          className="mt-4 inline-flex text-indigo-600 font-medium hover:underline"
        >
          Back to products catalog
        </Link>
      </div>
    );
  }

  const originalPrice = product.discountPercentage
    ? product.price / (1 - product.discountPercentage / 100)
    : product.price;

  async function handleDelete() {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/products/${product?._id}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (!res.ok) {
        toast.error(json.message || "Failed to delete product.");
        return;
      }

      toast.success("Product deleted successfully!");
      router.push("/products");
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred.");
    } finally {
      setIsDeleting(false);
      setIsDeleteOpen(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex flex-col gap-6">
      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
          Back to products
        </Link>
      </div>

      <div className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
        <div className="md:w-1/2 aspect-square md:aspect-auto bg-surface-muted border-b md:border-b-0 md:border-r border-surface-border overflow-hidden relative min-h-75">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discountPercentage && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-md shadow-sm">
              -{Math.round(product.discountPercentage)}% OFF
            </span>
          )}
        </div>

        <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                {product.brand || product.category}
              </span>

              <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating.toFixed(1)} / 5.0</span>
              </div>
            </div>

            <h1 className="text-3xl font-extrabold text-text-primary capitalize">
              {product.title}
            </h1>

            <p className="text-sm text-text-secondary leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-2xl font-black text-text-primary">
                ${product.price.toFixed(2)}
              </span>
              {product.discountPercentage && (
                <span className="text-sm text-text-muted line-through">
                  ${originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <div className="h-px bg-surface-border w-full" />

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center text-xs text-text-muted">
              <span>
                Status:{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  In Stock
                </span>
              </span>
              <span>
                Availability:{" "}
                <span className="font-semibold text-text-primary">
                  {product.stock || 20} items left
                </span>
              </span>
            </div>

            <button className="w-full py-3.5 px-4 text-center text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all duration-200 shadow-md shadow-indigo-500/10 cursor-pointer">
              Add to Shopping Cart
            </button>

            {session && (
              <div className="flex gap-3 mt-1">
                <button
                  onClick={() => setIsUpdateOpen(true)}
                  className="flex-1 py-3 px-4 text-center text-sm font-semibold text-text-secondary bg-surface-muted hover:bg-surface-hover rounded-xl transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Details</span>
                </button>
                <button
                  onClick={() => setIsDeleteOpen(true)}
                  className="flex-1 py-3 px-4 text-center text-sm font-semibold text-white bg-red-600 hover:bg-red-500 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-red-500/5"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {isUpdateOpen && (
        <UpdateProductModal
          isOpen={isUpdateOpen}
          onClose={() => setIsUpdateOpen(false)}
          product={product}
          onUpdateSuccess={(updatedProd) => setProduct(updatedProd)}
        />
      )}

      {isDeleteOpen && (
        <ConfirmDeleteModal
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          onConfirm={handleDelete}
          isDeleting={isDeleting}
          productTitle={product.title}
        />
      )}
    </div>
  );
}

// Dynamic SSG
export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const paths: [] = [];

    return {
      paths,
      fallback: "blocking",
    };
  } catch (error) {
    console.error("Error generating static paths:", error);
    return {
      paths: [],
      fallback: "blocking",
    };
  }
};

// ISR
export const getStaticProps: GetStaticProps<ProductProps> = async ({
  params,
}) => {
  try {
    const id = params?.id;
    const res = await fetch(`http://localhost:3000/api/products/${id}`);

    if (!res.ok) {
      return {
        props: { product: null },
      };
    }

    const json = await res.json();
    const product: ProductDetails = json.data || null;

    return {
      props: {
        product,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error("Error fetching product inside getStaticProps:", error);
    return {
      props: {
        product: null,
      },
    };
  }
};
