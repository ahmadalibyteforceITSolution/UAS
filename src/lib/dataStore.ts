import { connectToDatabase } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { OrderModel, type OrderRecord, type OrderStatus } from "@/models/Order";
import {
  LeadModel,
  type LeadCartItem,
  type LeadRecord,
  type LeadStatus,
} from "@/models/Lead";
import {
  SlideModel,
  DEFAULT_SLIDES,
  type SlideRecord,
} from "@/models/Slide";
import {
  StoreSettingsModel,
  DEFAULT_STORE_SETTINGS,
  type StoreSettingsRecord,
} from "@/models/StoreSettings";
import { SEED_PRODUCTS, type ProductItem } from "@/lib/seedData";

// Global in-memory fallback store when MONGODB_URI is not configured yet.
declare global {
  // eslint-disable-next-line no-var
  var demoProductsStore: ProductItem[] | undefined;
  // eslint-disable-next-line no-var
  var demoOrdersStore: OrderRecord[] | undefined;
  // eslint-disable-next-line no-var
  var demoLeadsStore: LeadRecord[] | undefined;
  // eslint-disable-next-line no-var
  var demoSlidesStore: SlideRecord[] | undefined;
  // eslint-disable-next-line no-var
  var demoSettingsStore: StoreSettingsRecord | undefined;
}

function getDemoSettings(): StoreSettingsRecord {
  if (!global.demoSettingsStore) {
    global.demoSettingsStore = { ...DEFAULT_STORE_SETTINGS };
  }
  return global.demoSettingsStore;
}

function getDemoSlides(): SlideRecord[] {
  if (!global.demoSlidesStore) {
    global.demoSlidesStore = structuredClone(DEFAULT_SLIDES);
  }
  return global.demoSlidesStore;
}

function getDemoProducts(): ProductItem[] {
  if (!global.demoProductsStore) {
    global.demoProductsStore = structuredClone(SEED_PRODUCTS);
  }
  return global.demoProductsStore;
}

function getDemoOrders(): OrderRecord[] {
  if (!global.demoOrdersStore) {
    global.demoOrdersStore = [
      {
        _id: "ord-demo-1001",
        orderNumber: "MM-2026-1001",
        customerName: "Rajesh Sharma",
        phone: "+91 98201 44512",
        email: "rajesh@example.com",
        city: "Mumbai",
        address: "Flat 402, Palm Grove Residency, Andheri West, Mumbai",
        paymentMethod: "COD",
        status: "Dispatched",
        items: [
          {
            productId: "prod-knee-pro",
            slug: "nmes-knee-massager-myomed",
            name: "NMES KNEE MASSAGER – MYOMED™",
            image: "/images/knee-massager.svg",
            price: 2499,
            quantity: 1,
          },
        ],
        subtotal: 2499,
        shippingFee: 0,
        discount: 0,
        total: 2499,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        _id: "ord-demo-1002",
        orderNumber: "MM-2026-1002",
        customerName: "Neha Kulkarni",
        phone: "+91 98765 22310",
        email: "neha@example.com",
        city: "Pune",
        address: "B-12, Green Park Society, Baner Road, Pune",
        paymentMethod: "COD",
        status: "Pending",
        items: [
          {
            productId: "prod-eye-zen",
            slug: "eye-massager",
            name: "Eye Massager",
            image: "/images/eye-massager.svg",
            price: 2799,
            quantity: 1,
          },
        ],
        subtotal: 2799,
        shippingFee: 0,
        discount: 0,
        total: 2799,
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
    ];
  }
  return global.demoOrdersStore;
}

function getDemoLeads(): LeadRecord[] {
  if (!global.demoLeadsStore) {
    global.demoLeadsStore = [
      {
        _id: "lead-demo-1",
        phone: "+91 98765 43210",
        status: "New Lead",
        items: [
          {
            productId: "prod-knee-pro",
            slug: "nmes-knee-massager-myomed",
            name: "NMES KNEE MASSAGER – MYOMED™",
            image: "/images/knee-massager.svg",
            price: 2499,
            quantity: 1,
          },
        ],
        subtotal: 2499,
        source: "Add to Cart Checkout",
        createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
      },
      {
        _id: "lead-demo-2",
        phone: "+91 91234 56789",
        status: "Contacted",
        items: [
          {
            productId: "prod-ankle-pro",
            slug: "ankle-relief-pro",
            name: "Ankle Relief Pro",
            image: "/images/ankle-massager.svg",
            price: 2500,
            quantity: 1,
          },
        ],
        subtotal: 2500,
        source: "Add to Cart Checkout",
        createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      },
    ];
  }
  return global.demoLeadsStore;
}

function serializeLead(doc: unknown): LeadRecord {
  const record = doc as Record<string, unknown>;
  const createdAt = record.createdAt
    ? new Date(record.createdAt as string | Date).toISOString()
    : new Date().toISOString();
  const updatedAt = record.updatedAt
    ? new Date(record.updatedAt as string | Date).toISOString()
    : createdAt;
  return {
    ...(record as unknown as LeadRecord),
    _id: String(record._id),
    createdAt,
    updatedAt,
  };
}

function serializeProduct(doc: unknown): ProductItem {
  const record = doc as Record<string, unknown>;
  return {
    ...(record as unknown as ProductItem),
    _id: String(record._id),
  };
}

function serializeOrder(doc: unknown): OrderRecord {
  const record = doc as Record<string, unknown>;
  const createdAt = record.createdAt
    ? new Date(record.createdAt as string | Date).toISOString()
    : new Date().toISOString();
  return {
    ...(record as unknown as OrderRecord),
    _id: String(record._id),
    createdAt,
  };
}

export async function listProducts(filters?: {
  category?: string;
  featured?: boolean;
  query?: string;
}): Promise<{ products: ProductItem[]; source: "mongodb" | "demo" }> {
  const db = await connectToDatabase();

  if (db) {
    const mongoQuery: Record<string, unknown> = {};
    if (filters?.category && filters.category !== "All") {
      mongoQuery.category = filters.category;
    }
    if (filters?.featured) {
      mongoQuery.featured = true;
    }
    if (filters?.query) {
      const regex = new RegExp(filters.query, "i");
      mongoQuery.$or = [
        { name: regex },
        { subtitle: regex },
        { shortDescription: regex },
        { category: regex },
      ];
    }

    const docs = await ProductModel.find(mongoQuery).sort({ createdAt: -1 }).lean();
    if (docs.length === 0 && !filters?.category && !filters?.query) {
      // Auto-seed empty MongoDB on first read for smooth onboarding
      const toInsert = SEED_PRODUCTS.map(({ _id: _omit, ...rest }) => rest);
      const inserted = await ProductModel.insertMany(toInsert);
      return {
        products: inserted.map((d) => serializeProduct(d.toObject())),
        source: "mongodb",
      };
    }

    return {
      products: docs.map((d) => serializeProduct(d as unknown as Record<string, unknown>)),
      source: "mongodb",
    };
  }

  let items = [...getDemoProducts()];
  if (filters?.category && filters.category !== "All") {
    items = items.filter((p) => p.category === filters.category);
  }
  if (filters?.featured) {
    items = items.filter((p) => p.featured);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return { products: items, source: "demo" };
}

export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await ProductModel.findOne({ slug }).lean();
    if (doc) return serializeProduct(doc as unknown as Record<string, unknown>);
  }
  return getDemoProducts().find((p) => p.slug === slug) ?? null;
}

export async function createProduct(
  payload: Omit<ProductItem, "_id">
): Promise<{ product: ProductItem; source: "mongodb" | "demo" }> {
  const db = await connectToDatabase();
  if (db) {
    const created = await ProductModel.create(payload);
    return {
      product: serializeProduct(created.toObject()),
      source: "mongodb",
    };
  }

  const newProduct: ProductItem = {
    ...payload,
    _id: `prod-${Date.now()}`,
  };
  getDemoProducts().unshift(newProduct);
  return { product: newProduct, source: "demo" };
}

export async function deleteProductById(id: string): Promise<boolean> {
  const db = await connectToDatabase();
  if (db) {
    const res = await ProductModel.findByIdAndDelete(id);
    return Boolean(res);
  }
  const store = getDemoProducts();
  const idx = store.findIndex((p) => p._id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}

export async function updateProductById(
  id: string,
  payload: Partial<Omit<ProductItem, "_id">>
): Promise<ProductItem | null> {
  const db = await connectToDatabase();
  if (db) {
    const updated = await ProductModel.findByIdAndUpdate(id, payload, {
      new: true,
    }).lean();
    return updated
      ? serializeProduct(updated as unknown as Record<string, unknown>)
      : null;
  }
  const store = getDemoProducts();
  const idx = store.findIndex((p) => p._id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...payload };
  return store[idx];
}

export async function seedProductsToMongo(): Promise<{
  count: number;
  source: "mongodb" | "demo";
}> {
  const db = await connectToDatabase();
  if (!db) {
    global.demoProductsStore = structuredClone(SEED_PRODUCTS);
    return { count: SEED_PRODUCTS.length, source: "demo" };
  }

  let count = 0;
  for (const item of SEED_PRODUCTS) {
    const { _id: _omit, ...rest } = item;
    await ProductModel.updateOne(
      { slug: rest.slug },
      { $setOnInsert: rest },
      { upsert: true }
    );
    count += 1;
  }
  return { count, source: "mongodb" };
}

export async function listOrders(): Promise<{
  orders: OrderRecord[];
  source: "mongodb" | "demo";
}> {
  const db = await connectToDatabase();
  if (db) {
    const docs = await OrderModel.find().sort({ createdAt: -1 }).lean();
    return {
      orders: docs.map((d) => serializeOrder(d as unknown as Record<string, unknown>)),
      source: "mongodb",
    };
  }

  return { orders: [...getDemoOrders()], source: "demo" };
}

export async function createOrder(
  payload: Omit<OrderRecord, "_id" | "orderNumber" | "status" | "createdAt">
): Promise<{ order: OrderRecord; source: "mongodb" | "demo" }> {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `VM-2026-${randomDigits}`;

  const db = await connectToDatabase();
  if (db) {
    const created = await OrderModel.create({
      ...payload,
      orderNumber,
      status: "Pending",
    });
    // Mark latest matching phone lead as Converted if it exists
    await LeadModel.findOneAndUpdate(
      { phone: payload.phone, status: { $in: ["New Lead", "Contacted"] } },
      { status: "Converted", orderNumber },
      { sort: { createdAt: -1 } }
    );
    return {
      order: serializeOrder(created.toObject()),
      source: "mongodb",
    };
  }

  const record: OrderRecord = {
    ...payload,
    _id: `ord-${Date.now()}`,
    orderNumber,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  getDemoOrders().unshift(record);
  const matchingLead = getDemoLeads().find(
    (l) =>
      l.phone.replace(/\D/g, "") === payload.phone.replace(/\D/g, "") &&
      (l.status === "New Lead" || l.status === "Contacted")
  );
  if (matchingLead) {
    matchingLead.status = "Converted";
    matchingLead.orderNumber = orderNumber;
    matchingLead.updatedAt = new Date().toISOString();
  }
  return { order: record, source: "demo" };
}

export async function listLeads(): Promise<{
  leads: LeadRecord[];
  source: "mongodb" | "demo";
}> {
  const db = await connectToDatabase();
  if (db) {
    const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
    return {
      leads: docs.map((d) =>
        serializeLead(d as unknown as Record<string, unknown>)
      ),
      source: "mongodb",
    };
  }

  return { leads: [...getDemoLeads()], source: "demo" };
}

export async function createLead(payload: {
  phone: string;
  items: LeadCartItem[];
  subtotal: number;
  source?: string;
}): Promise<{ lead: LeadRecord; source: "mongodb" | "demo" }> {
  const normalizedDigits = payload.phone.replace(/\D/g, "");
  const thirtyMinsAgo = new Date(Date.now() - 30 * 60 * 1000);
  const db = await connectToDatabase();

  if (db) {
    // Deduplicate recent active lead from the same phone number (e.g. auto-save + Next click)
    const recent = await LeadModel.findOne({
      phone: payload.phone,
      status: "New Lead",
      createdAt: { $gte: thirtyMinsAgo },
    }).sort({ createdAt: -1 });

    if (recent) {
      recent.items = payload.items;
      recent.subtotal = payload.subtotal;
      if (payload.source) recent.source = payload.source;
      await recent.save();
      return {
        lead: serializeLead(recent.toObject()),
        source: "mongodb",
      };
    }

    const created = await LeadModel.create({
      phone: payload.phone,
      items: payload.items,
      subtotal: payload.subtotal,
      source: payload.source || "Add to Cart Checkout",
      status: "New Lead",
    });
    return {
      lead: serializeLead(created.toObject()),
      source: "mongodb",
    };
  }

  const now = new Date().toISOString();
  const existing = getDemoLeads().find(
    (l) =>
      l.status === "New Lead" &&
      l.phone.replace(/\D/g, "") === normalizedDigits &&
      new Date(l.createdAt).getTime() >= thirtyMinsAgo.getTime()
  );

  if (existing) {
    existing.phone = payload.phone;
    existing.items = payload.items;
    existing.subtotal = payload.subtotal;
    if (payload.source) existing.source = payload.source;
    existing.updatedAt = now;
    return { lead: existing, source: "demo" };
  }

  const record: LeadRecord = {
    _id: `lead-${Date.now()}`,
    phone: payload.phone,
    status: "New Lead",
    items: payload.items,
    subtotal: payload.subtotal,
    source: payload.source || "Add to Cart Checkout",
    createdAt: now,
    updatedAt: now,
  };
  getDemoLeads().unshift(record);
  return { lead: record, source: "demo" };
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
  orderNumber?: string
): Promise<LeadRecord | null> {
  const db = await connectToDatabase();
  if (db) {
    const update: Record<string, unknown> = { status };
    if (orderNumber) update.orderNumber = orderNumber;
    const updated = await LeadModel.findByIdAndUpdate(id, update, {
      new: true,
    }).lean();
    return updated
      ? serializeLead(updated as unknown as Record<string, unknown>)
      : null;
  }

  const found = getDemoLeads().find((l) => l._id === id);
  if (!found) return null;
  found.status = status;
  if (orderNumber) found.orderNumber = orderNumber;
  found.updatedAt = new Date().toISOString();
  return found;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<OrderRecord | null> {
  const db = await connectToDatabase();
  if (db) {
    const updated = await OrderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();
    return updated
      ? serializeOrder(updated as unknown as Record<string, unknown>)
      : null;
  }

  const found = getDemoOrders().find((o) => o._id === id);
  if (!found) return null;
  found.status = status;
  return found;
}

export async function findOrdersByQuery(query: string): Promise<OrderRecord[]> {
  const cleaned = query.trim();
  if (!cleaned) return [];

  const db = await connectToDatabase();
  if (db) {
    const regex = new RegExp(cleaned.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const docs = await OrderModel.find({
      $or: [{ orderNumber: regex }, { phone: regex }],
    })
      .sort({ createdAt: -1 })
      .lean();
    return docs.map((d) => serializeOrder(d as unknown as Record<string, unknown>));
  }

  const lower = cleaned.toLowerCase();
  return getDemoOrders().filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(lower) ||
      o.phone.toLowerCase().includes(lower)
  );
}

function serializeSlide(doc: unknown): SlideRecord {
  const record = doc as Record<string, unknown>;
  return {
    ...(record as unknown as SlideRecord),
    _id: String(record._id),
  };
}

export async function listSlides(onlyActive = false): Promise<{
  slides: SlideRecord[];
  source: "mongodb" | "demo";
}> {
  const db = await connectToDatabase();
  if (db) {
    const existingCount = await SlideModel.countDocuments();
    if (existingCount === 0) {
      const toInsert = DEFAULT_SLIDES.map(({ _id: _omit, ...rest }) => rest);
      await SlideModel.insertMany(toInsert);
    }
    const filter = onlyActive ? { active: true } : {};
    const docs = await SlideModel.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return {
      slides: docs.map((d) =>
        serializeSlide(d as unknown as Record<string, unknown>)
      ),
      source: "mongodb",
    };
  }

  let items = [...getDemoSlides()].sort((a, b) => a.order - b.order);
  if (onlyActive) {
    items = items.filter((s) => s.active);
  }
  return { slides: items, source: "demo" };
}

export async function createSlide(
  payload: Omit<SlideRecord, "_id">
): Promise<{ slide: SlideRecord; source: "mongodb" | "demo" }> {
  const db = await connectToDatabase();
  if (db) {
    const created = await SlideModel.create(payload);
    return {
      slide: serializeSlide(created.toObject()),
      source: "mongodb",
    };
  }

  const record: SlideRecord = {
    ...payload,
    _id: `slide-${Date.now()}`,
  };
  getDemoSlides().push(record);
  return { slide: record, source: "demo" };
}

export async function updateSlideById(
  id: string,
  payload: Partial<Omit<SlideRecord, "_id">>
): Promise<SlideRecord | null> {
  const db = await connectToDatabase();
  if (db) {
    const updated = await SlideModel.findByIdAndUpdate(id, payload, {
      new: true,
    }).lean();
    return updated
      ? serializeSlide(updated as unknown as Record<string, unknown>)
      : null;
  }

  const store = getDemoSlides();
  const idx = store.findIndex((s) => s._id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...payload };
  return store[idx];
}

export async function deleteSlideById(id: string): Promise<boolean> {
  const db = await connectToDatabase();
  if (db) {
    const res = await SlideModel.findByIdAndDelete(id);
    return Boolean(res);
  }

  const store = getDemoSlides();
  const idx = store.findIndex((s) => s._id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}

// ---------- STORE SETTINGS (META PIXEL & TRACKING) ----------
function serializeSettings(doc: Record<string, unknown>): StoreSettingsRecord {
  return {
    metaPixelId: String(doc.metaPixelId ?? ""),
    metaPixelEnabled: Boolean(doc.metaPixelEnabled),
    googleAnalyticsId: String(doc.googleAnalyticsId ?? ""),
    whatsappNumber: String(
      doc.whatsappNumber ?? DEFAULT_STORE_SETTINGS.whatsappNumber
    ),
    updatedAt: doc.updatedAt
      ? new Date(String(doc.updatedAt)).toISOString()
      : new Date().toISOString(),
  };
}

export async function getStoreSettings(): Promise<{
  settings: StoreSettingsRecord;
  source: "mongodb" | "demo";
}> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await StoreSettingsModel.findOne({ key: "primary" }).lean();
    if (!doc) {
      return { settings: { ...DEFAULT_STORE_SETTINGS }, source: "mongodb" };
    }
    return {
      settings: serializeSettings(doc as unknown as Record<string, unknown>),
      source: "mongodb",
    };
  }

  return { settings: { ...getDemoSettings() }, source: "demo" };
}

export async function updateStoreSettings(
  updates: Partial<Omit<StoreSettingsRecord, "updatedAt">>
): Promise<{ settings: StoreSettingsRecord; source: "mongodb" | "demo" }> {
  const sanitized = {
    ...(updates.metaPixelId !== undefined
      ? { metaPixelId: String(updates.metaPixelId).trim() }
      : {}),
    ...(updates.metaPixelEnabled !== undefined
      ? { metaPixelEnabled: Boolean(updates.metaPixelEnabled) }
      : {}),
    ...(updates.googleAnalyticsId !== undefined
      ? { googleAnalyticsId: String(updates.googleAnalyticsId).trim() }
      : {}),
    ...(updates.whatsappNumber !== undefined
      ? { whatsappNumber: String(updates.whatsappNumber).trim() }
      : {}),
  };

  const db = await connectToDatabase();
  if (db) {
    const doc = await StoreSettingsModel.findOneAndUpdate(
      { key: "primary" },
      { $set: sanitized, $setOnInsert: { key: "primary" } },
      { new: true, upsert: true }
    ).lean();
    return {
      settings: serializeSettings(doc as unknown as Record<string, unknown>),
      source: "mongodb",
    };
  }

  const current = getDemoSettings();
  const next: StoreSettingsRecord = {
    ...current,
    ...sanitized,
    updatedAt: new Date().toISOString(),
  };
  global.demoSettingsStore = next;
  return { settings: next, source: "demo" };
}
