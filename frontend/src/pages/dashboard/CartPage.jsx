import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import { QueryError } from "../../components/common/QueryState";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Alert from "../../components/ui/Alert";
import EmptyState from "../../components/ui/EmptyState";
import Skeleton from "../../components/ui/Skeleton";
import { cartService } from "../../services/cart.service";
import { orderService } from "../../services/order.service";
import { checkoutSchema } from "../../validations/shop.schema";
import { getErrorMessage } from "../../lib/api";
import { queryKeys } from "../../lib/queryKeys";
import { formatCurrency } from "../../lib/format";

function CartItem({ item, onQuantity, onRemove, busy }) {
  const { product, quantity } = item;
  return (
    <li className="flex gap-4 py-4">
      <img src={product.image} alt={product.name} className="size-20 shrink-0 rounded-md object-cover" />
      <div className="min-w-0 flex-1">
        <p className="font-bold text-navy-900">{product.name}</p>
        <p className="text-xs text-muted">
          {product.weight} &middot; {formatCurrency(product.price)} each
        </p>

        <div className="mt-3 flex items-center gap-3">
          <div className="inline-flex items-center rounded-md border border-mist-300">
            <button
              type="button"
              disabled={busy || quantity <= 1}
              onClick={() => onQuantity(product._id, quantity - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="grid size-9 place-items-center text-navy-900 hover:bg-mist-100 disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm font-bold" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              disabled={busy || quantity >= product.stock}
              onClick={() => onQuantity(product._id, quantity + 1)}
              aria-label={`Increase quantity of ${product.name}`}
              className="grid size-9 place-items-center text-navy-900 hover:bg-mist-100 disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => onRemove(product._id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline disabled:opacity-50"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
      <p className="font-extrabold text-navy-900">{formatCurrency(product.price * quantity)}</p>
    </li>
  );
}

export default function CartPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: cart, isPending, isError, error, refetch } = useQuery({ queryKey: queryKeys.cart, queryFn: cartService.get });

  const setCart = (next) => queryClient.setQueryData(queryKeys.cart, next);

  const quantityMutation = useMutation({
    mutationFn: ({ id, quantity }) => cartService.setQuantity(id, quantity),
    onSuccess: setCart,
    onError: (err) => toast.error(getErrorMessage(err, "Could not update quantity")),
  });
  const removeMutation = useMutation({
    mutationFn: cartService.remove,
    onSuccess: setCart,
    onError: (err) => toast.error(getErrorMessage(err, "Could not remove the item")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { fullName: "", phone: "", address: "", city: "" },
  });

  const orderMutation = useMutation({
    mutationFn: orderService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Order placed. Thank you!");
      navigate("/dashboard/orders");
    },
  });

  if (isError) return <QueryError error={error} onRetry={refetch} />;
  if (isPending) return <Skeleton className="h-96" />;

  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  if (cart.length === 0) {
    return (
      <div>
        <PageHeader title="Your cart" />
        <Card>
          <EmptyState
            icon={ShoppingCart}
            title="Your cart is empty"
            text="Add a few products and they will show up here."
            action={<Button to="/dashboard/products">Browse products</Button>}
          />
        </Card>
      </div>
    );
  }

  const busy = quantityMutation.isPending || removeMutation.isPending;

  return (
    <div>
      <PageHeader title="Your cart" description="Check your items, then enter your delivery details." />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="p-5">
          <ul className="divide-y divide-mist-200">
            {cart.map((item) => (
              <CartItem
                key={item.product._id}
                item={item}
                busy={busy}
                onQuantity={(id, quantity) => quantityMutation.mutate({ id, quantity })}
                onRemove={(id) => removeMutation.mutate(id)}
              />
            ))}
          </ul>
        </Card>

        <Card className="h-fit p-5">
          <h2 className="text-lg font-bold text-navy-900">Delivery details</h2>

          <form onSubmit={handleSubmit((v) => orderMutation.mutate(v))} noValidate className="mt-4 space-y-4">
            {orderMutation.isError && <Alert>{getErrorMessage(orderMutation.error, "Could not place your order.")}</Alert>}

            <Input label="Full name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
            <Input label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
            <Input label="Address" autoComplete="street-address" error={errors.address?.message} {...register("address")} />
            <Input label="City" autoComplete="address-level2" error={errors.city?.message} {...register("city")} />

            <dl className="space-y-2 border-t border-mist-200 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-semibold">{formatCurrency(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-semibold">Free</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Payment</dt>
                <dd className="font-semibold">Cash on delivery</dd>
              </div>
              <div className="flex justify-between border-t border-mist-200 pt-3 text-base">
                <dt className="font-bold text-navy-900">Total</dt>
                <dd className="font-extrabold text-navy-900">{formatCurrency(subtotal)}</dd>
              </div>
            </dl>

            <Button type="submit" size="lg" className="w-full" loading={orderMutation.isPending}>
              {orderMutation.isPending ? "Placing order" : "Place order"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
