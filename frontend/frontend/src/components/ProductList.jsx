import ProductCard from "./ProductCard";
import { Inbox } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function ProductList({ products = [], onEdit, onDelete }) {
  if (!products.length) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox />
          </EmptyMedia>
          <EmptyTitle>No Products found</EmptyTitle>
          <EmptyDescription>
            You haven't added any products yet. Get started by creating your first product.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
