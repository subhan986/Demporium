


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { ProductsTable } from "./_components/products-table";
import { getProducts } from "@/app/actions";

export default async function AdminPage() {
  const products = await getProducts();
    return (
       <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                    <CardTitle>Products</CardTitle>
                    <CardDescription>A list of all the products in your store.</CardDescription>
                </div>
                <Button size="sm" asChild>
                    <Link href="/admin/products/new" className="gap-1">
                        <PlusCircle className="h-4 w-4" />
                        <span>Add Product</span>
                    </Link>
                </Button>
            </div>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
            {/* ProductsTable already has its own overflow wrapper; this keeps spacing tight on phones */}
             <ProductsTable products={products} />
        </CardContent>
       </Card>
    )
}
