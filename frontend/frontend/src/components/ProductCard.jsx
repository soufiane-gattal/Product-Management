import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BASE_URL = "http://localhost:5000";

export default function ProductCard({ product, onEdit, onDelete }) {
  if (!product) return null;

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="p-4 space-y-3">
        {/* Image */}
        <div className="h-40 w-full overflow-hidden rounded-md bg-muted">
          <img
            src={
              product.image
                ? product.image.startsWith("http")
                  ? product.image
                  : `${BASE_URL}${product.image}`
                : "/default-product.png"
            }
            alt={product.name}
            className="h-full w-full object-cover rounded-lg bg-zinc-200 dark:bg-zinc-800"
            loading="lazy"
          />
        </div>

        {/* Info */}
        <div>
          <h3 className="font-semibold text-lg">{product.name ?? "Unnamed product"}</h3>
          <p className="text-sm text-muted-foreground">
            Price: ${product.price ?? 0} | Qty: {product.quantity ?? 0}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onEdit?.(product)}>
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={() => onDelete?.(product._id)}>
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
