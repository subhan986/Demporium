"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Menu, Package, FolderKanban, Building, Video, Image as ImageIcon, FileText } from "lucide-react";

export default function AdminMobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-[280px]">
        <div className="h-14 flex items-center px-4 border-b">
          <span className="font-headline font-semibold">Demporium Admin</span>
        </div>
        <nav className="grid items-start text-sm font-medium">
          <SheetClose asChild>
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <Package className="h-4 w-4" />
              Products
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/admin/categories" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <FolderKanban className="h-4 w-4" />
              Categories
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/admin/brands" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <Building className="h-4 w-4" />
              Brands
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/admin/pr" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <Video className="h-4 w-4" />
              PR
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/admin/media" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <ImageIcon className="h-4 w-4" />
              Media
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/admin/content" className="flex items-center gap-3 px-4 py-3 hover:bg-muted">
              <FileText className="h-4 w-4" />
              Site Content
            </Link>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
