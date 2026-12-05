"use client"

import { useState, useCallback } from "react"
import {
  products as staticProducts,
  categories as staticCategories,
  galleryItems as staticGalleryItems,
  siteSettings as staticSiteSettings,
} from "@/lib/data"
import { Product, Category, GalleryItem } from "@/lib/types"

interface InquiryFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  productId?: string
  productName?: string
}

export function useProducts(options: {
  category?: string
  featured?: boolean
  limit?: number
  fallback?: Product[]
} = {}) {
  let list = staticProducts
  if (options.category && options.category !== "all") {
    list = list.filter((p) => p.category === options.category)
  }
  if (options.featured) {
    list = list.filter((p) => p.isFeatured)
  }
  if (options.limit) {
    list = list.slice(0, options.limit)
  }
  const [products] = useState<Product[]>(list.length > 0 ? list : (options.fallback || []))

  return { products, loading: false, error: null, refetch: async () => {} }
}

export function useCategories(fallback?: Category[]) {
  const [categories] = useState<Category[]>(
    staticCategories.length > 0 ? staticCategories : (fallback || [])
  )

  return { categories, loading: false, refetch: async () => {} }
}

export function useGallery(category?: string, fallback?: GalleryItem[]) {
  const list =
    category && category !== "all"
      ? staticGalleryItems.filter((item) => item.category === category)
      : staticGalleryItems
  const [items] = useState<GalleryItem[]>(list.length > 0 ? list : (fallback || []))

  return { items, loading: false, refetch: async () => {} }
}

export function useSettings(fallback?: Record<string, any>) {
  const [settings] = useState<Record<string, any>>(
    (staticSiteSettings as Record<string, any>) || fallback || {}
  )

  return { settings, loading: false, refetch: async () => {} }
}

export function useSubmitInquiry() {
  const [loading, setLoading] = useState(false)
  const [error] = useState<string | null>(null)

  const submitInquiry = useCallback(async (_data: InquiryFormData) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 400))
    setLoading(false)
    return { success: true }
  }, [])

  return { submitInquiry, loading, error }
}
