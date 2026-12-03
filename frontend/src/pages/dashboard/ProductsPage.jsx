import { useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, ImageOff, Package, Pencil, Plus, Search, ShoppingCart, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import { QueryError } from "../../components/common/QueryState";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import EmptyState from "../../components/ui/EmptyState";
import Skeleton from "../../components/ui/Skeleton";
import ProductFormModal from "./ProductFormModal";
import { useAuth } from "../../hooks/useAuth";
import { useDebounce } from "../../hooks/useDebounce";
import { productService } from "../../services/product.service";
import { cartService } from "../../services/cart.service";
import { getErrorMessage } from "../../lib/api";
import { queryKeys } from "../../lib/queryKeys";
import { formatCurrency } from "../../lib/format";

const PAGE_SIZE = 8;

function ProductCard({ product, isAdmin, onEdit, onDelete, onAdd, adding }) {
  const out = product.stock === 0;
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="aspect-[4/3] bg-mist-100">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-muted">
            <ImageOff className="size-8" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-bold text-navy-900">{product.name}</h3>
        <p className="mt-0.5 text-xs text-muted">{product.weight}</p>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{product.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-lg font-extrabold text-navy-900">{formatCurrency(product.price)}</p>
          <Badge tone={out ? "red" : product.stock <= 5 ? "orange" : "green"}>{out ? "Out of stock" : `${product.stock} in stock`}</Badge>
        </div>

        <div className="mt-4 flex gap-2">
          {isAdmin ? (
            <>
              <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit(product)}>
                <Pencil className="size-4" aria-hidden="true" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={() => onDelete(product)} aria-label={`Delete ${product.name}`}>
                <Trash2 className="size-4 text-red-600" aria-hidden="true" />
              </Button>
            </>
          ) : (
            <Button size="sm" className="w-full" disabled={out} loading={adding} onClick={() => onAdd(product)}>
              <ShoppingCart className="size-4" aria-hidden="true" />
              {out ? "Unavailable" : "Add to cart"}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function ProductsPage() {
  const { isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const q = useDebounce(search.trim());

  const params = { q, page, limit: PAGE_SIZE };
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useQuery({
    queryKey: queryKeys.products(params),
    queryFn: () => productService.list(params),
    placeholderData: keepPreviousData,
  });

  const addMutation = useMutation({
    mutationFn: (product) => cartService.add(product._id, 1),
    onSuccess: (_, product) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      toast.success(`${product.name} added to cart`);
    },
    onError: (err) => toast.error(getErrorMessage(err, "Could not add to cart")),
  });

  const deleteMutation = useMutation({
    mutationFn: (product) => productService.remove(product._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product deleted");
      setDeleting(null);
    },
    onError: (err) => toast.error(getErrorMessage(err, "Could not delete the product")),
  });

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (p) => {
    setEditing(p);
    setFormOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="Products"
        description={isAdmin ? "Add, edit and remove the products in your store." : "Browse the store and add products to your cart."}
        action={
          isAdmin && (
            <Button onClick={openAdd}>
              <Plus className="size-4" aria-hidden="true" />
              Add product
            </Button>
          )
        }
      />

      <div className="relative mb-6 max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search products"
          aria-label="Search products"
          className="h-11 w-full rounded-md border border-mist-300 bg-white pl-10 pr-3 text-[15px] focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/60"
        />
      </div>

      {isError ? (
        <QueryError error={error} onRetry={refetch} />
      ) : isPending ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      ) : data.products.length === 0 ? (
        <Card>
          <EmptyState
            icon={Package}
            title={q ? "No products match your search" : "No products yet"}
            text={q ? "Try a different word." : isAdmin ? "Add your first product to start selling." : "Please check back soon."}
            action={isAdmin && !q && <Button onClick={openAdd}>Add product</Button>}
          />
        </Card>
      ) : (
        <>
          <div className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-4 ${isPlaceholderData ? "opacity-60" : ""}`}>
            {data.products.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                isAdmin={isAdmin}
                onEdit={openEdit}
                onDelete={setDeleting}
                onAdd={(prod) => addMutation.mutate(prod)}
                adding={addMutation.isPending && addMutation.variables?._id === p._id}
              />
            ))}
          </div>

          {data.pages > 1 && (
            <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="size-4" aria-hidden="true" />
                Previous
              </Button>
              <span className="text-sm font-semibold text-muted">
                Page {data.page} of {data.pages}
              </span>
              <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setPage((p) => p + 1)}>
                Next
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </nav>
          )}
        </>
      )}

      {isAdmin && <ProductFormModal open={formOpen} onClose={() => setFormOpen(false)} product={editing} />}

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete this product?" className="max-w-md">
        <p className="text-sm text-muted">
          <strong className="text-ink">{deleting?.name}</strong> will be removed from the store. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleting(null)}>
            Keep product
          </Button>
          <Button variant="danger" loading={deleteMutation.isPending} onClick={() => deleteMutation.mutate(deleting)}>
            Delete product
          </Button>
        </div>
      </Modal>
    </div>
  );
}
