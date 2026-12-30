import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ReceiptText, RotateCcw, Trash2 } from 'lucide-react';
import { BILLDOT_DISCOUNTS, BILLDOT_PRODUCTS } from '../../../data/demoData';
import {
  addLineItem,
  calculateInvoiceTotals,
  removeLineItem,
  updateLineQty,
} from '../../../utils/billdotMath';
import { formatINRFromPaise } from '../../../utils/ui';

const INITIAL_CART = [
  { id: 'tea', name: 'Filter Coffee', pricePaise: 6000, qty: 2 },
  { id: 'sandwich', name: 'Grilled Sandwich', pricePaise: 12500, qty: 1 },
];

export default function BillDotPosDemo() {
  const [items, setItems] = useState(INITIAL_CART);
  const [discountId, setDiscountId] = useState('none');
  const [showReceipt, setShowReceipt] = useState(false);

  const selectedDiscount =
    BILLDOT_DISCOUNTS.find((d) => d.id === discountId) ?? BILLDOT_DISCOUNTS[0];

  const totals = useMemo(
    () =>
      calculateInvoiceTotals(items, {
        discountPercent: selectedDiscount.percent,
        taxPercent: 5,
      }),
    [items, selectedDiscount.percent]
  );

  const handleAdd = (product) => {
    setItems((prev) => addLineItem(prev, product));
  };

  const handleQty = (productId, delta) => {
    setItems((prev) => updateLineQty(prev, productId, delta));
  };

  const handleRemove = (productId) => {
    setItems((prev) => removeLineItem(prev, productId));
  };

  const handleReset = () => {
    setItems(INITIAL_CART);
    setDiscountId('none');
    setShowReceipt(false);
  };

  return (
    <div className="preview-frame overflow-hidden" aria-label="Interactive retail billing demo">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
        <div>
          <p className="text-[14px] font-medium text-ink">Retail counter billing</p>
          <p className="text-[12px] text-ink-muted">
            Interactive demo · Integer paise math · Illustrative 5% GST
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowReceipt((prev) => !prev)}
            disabled={items.length === 0}
            className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-line px-3 text-[12px] font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ReceiptText className="h-3.5 w-3.5" />
            {showReceipt ? 'Back to bill' : 'Preview receipt'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset billing demo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-line text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Product Picker */}
        <div className="border-b border-line p-4 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0">
          <p className="mb-3 text-[12px] font-medium text-ink-muted">Tap a product to add</p>
          <div className="grid grid-cols-2 gap-2">
            {BILLDOT_PRODUCTS.map((product) => {
              const inCart = items.find((i) => i.id === product.id);
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleAdd(product)}
                  className="group flex min-h-[70px] flex-col justify-between rounded-[10px] border border-line bg-surface/50 p-3 text-left transition-all hover:border-line-strong hover:bg-surface active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[13px] font-medium leading-snug text-ink">
                      {product.name}
                    </span>
                    {inCart && (
                      <span className="shrink-0 rounded-[6px] bg-accent-subtle px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-accent">
                        ×{inCart.qty}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px]">
                    <span className="text-ink-muted">{product.category}</span>
                    <span className="font-mono tabular-nums text-ink-secondary group-hover:text-ink">
                      {formatINRFromPaise(product.pricePaise, { showDecimals: false })}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Invoice OR Thermal Receipt Preview */}
        <div className="flex flex-col justify-between bg-surface/35 p-4 sm:p-5 lg:col-span-6">
          <AnimatePresence mode="wait">
            {showReceipt ? (
              <motion.div
                key="receipt"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="mx-auto w-full max-w-[300px] rounded-[10px] border border-line bg-elevated p-4 font-mono text-[12px] text-ink"
              >
                <div className="border-b border-dashed border-line-strong pb-2.5 text-center">
                  <p className="font-sans text-[13px] font-semibold">Sample Counter</p>
                  <p className="text-[11px] text-ink-muted">Demo receipt · Not a real invoice</p>
                  <p className="mt-1 text-[11px] text-ink-muted">BILL #DEMO-014</p>
                </div>

                <div className="space-y-1.5 border-b border-dashed border-line-strong py-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2">
                      <span className="truncate">
                        {item.qty}× {item.name}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {formatINRFromPaise(item.pricePaise * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1 pt-3 text-[11px] text-ink-secondary">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINRFromPaise(totals.subtotalPaise)}</span>
                  </div>
                  {totals.discountPaise > 0 && (
                    <div className="flex justify-between">
                      <span>Discount ({totals.discountPercent}%)</span>
                      <span className="tabular-nums">-{formatINRFromPaise(totals.discountPaise)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>CGST (2.5%)</span>
                    <span className="tabular-nums">{formatINRFromPaise(totals.cgstPaise)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST (2.5%)</span>
                    <span className="tabular-nums">{formatINRFromPaise(totals.sgstPaise)}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-dashed border-line-strong pt-2 text-[13px] font-semibold text-ink">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINRFromPaise(totals.totalPaise)}</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="invoice"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[12px] font-medium text-ink-muted">
                      Current bill ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})
                    </p>
                    <div className="flex items-center gap-1" role="group" aria-label="Sample discount">
                      {BILLDOT_DISCOUNTS.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDiscountId(d.id)}
                          className={`rounded-[6px] px-2 py-1 text-[11px] font-medium transition-colors ${
                            discountId === d.id
                              ? 'bg-accent text-accent-ink'
                              : 'text-ink-muted hover:bg-elevated hover:text-ink'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {items.length === 0 ? (
                    <p className="rounded-[10px] border border-dashed border-line py-10 text-center text-[13px] text-ink-muted">
                      Add an item from the left to build a bill.
                    </p>
                  ) : (
                    <ul className="divide-y divide-line">
                      {items.map((item) => (
                        <li key={item.id} className="flex items-center justify-between gap-2 py-2.5">
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-medium text-ink">{item.name}</p>
                            <p className="font-mono text-[11px] tabular-nums text-ink-muted">
                              {formatINRFromPaise(item.pricePaise)} each
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line bg-elevated text-ink-secondary hover:border-line-strong hover:text-ink"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center font-mono text-[12px] font-medium tabular-nums text-ink">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line bg-elevated text-ink-secondary hover:border-line-strong hover:text-ink"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="ml-0.5 inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-ink-muted transition-colors hover:bg-elevated hover:text-ink"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Live Totals */}
                <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-[13px]">
                  <div className="flex justify-between text-ink-secondary">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatINRFromPaise(totals.subtotalPaise)}
                    </span>
                  </div>
                  {totals.discountPaise > 0 && (
                    <div className="flex justify-between text-accent">
                      <span>Sample discount ({totals.discountPercent}%)</span>
                      <span className="font-mono tabular-nums">
                        -{formatINRFromPaise(totals.discountPaise)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-muted">
                    <span>Illustrative GST (5% split)</span>
                    <span className="font-mono tabular-nums">
                      {formatINRFromPaise(totals.taxPaise)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-2.5 text-[15px] font-medium text-ink">
                    <span>Total</span>
                    <span
                      className="font-mono text-[18px] font-medium tabular-nums text-ink"
                      aria-live="polite"
                    >
                      {formatINRFromPaise(totals.totalPaise)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
