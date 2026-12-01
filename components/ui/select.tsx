import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "cn"

function Select<Value, Multiple extends boolean | undefined = false>({
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectTrigger({
  className,
  children,
  ...props
}: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "group/select-trigger flex h-9 items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-white pr-4 pl-3.5 text-xs font-medium text-slate-800 shadow-2xs transition-all duration-150 outline-none select-none hover:border-slate-300 focus-visible:border-[#B23838] focus-visible:ring-3 focus-visible:ring-[#B23838]/15 data-[popup-open]:border-[#B23838] data-[popup-open]:ring-3 data-[popup-open]:ring-[#B23838]/15 disabled:pointer-events-none disabled:opacity-50 dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-100 dark:hover:border-slate-600 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        data-slot="select-icon"
        className="flex h-4 w-4 shrink-0 items-center justify-center text-slate-400 transition-transform duration-200 group-data-[popup-open]/select-trigger:rotate-180 group-data-[popup-open]/select-trigger:text-[#B23838] dark:text-slate-400 dark:group-data-[popup-open]/select-trigger:text-[#DC5F5F]"
      >
        <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("truncate text-right", className)}
      {...props}
    />
  )
}

function SelectContent({
  className,
  children,
  align = "start",
  side = "bottom",
  sideOffset = 6,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          dir="rtl"
          className={cn(
            "z-50 min-w-(--anchor-width) max-h-64 origin-(--transform-origin) overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-1.5 text-slate-800 shadow-[0_14px_34px_rgba(15,23,42,0.12)] outline-none duration-150 data-[side=bottom]:slide-in-from-top-1.5 data-[side=top]:slide-in-from-bottom-1.5 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 dark:border-slate-700/80 dark:bg-[#1D212F] dark:text-slate-100 dark:shadow-[0_16px_38px_rgba(0,0,0,0.45)]",
            className
          )}
          {...props}
        >
          <SelectPrimitive.List data-slot="select-list" className="flex flex-col gap-0.5 outline-none">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-right text-xs font-medium text-slate-700 transition-colors outline-none select-none data-[highlighted]:bg-[#B23838]/10 data-[highlighted]:text-[#B23838] data-[selected]:bg-[#B23838]/8 data-[selected]:font-semibold data-[selected]:text-[#B23838] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:text-slate-200 dark:data-[highlighted]:bg-[#B23838]/20 dark:data-[highlighted]:text-[#F28B8B] dark:data-[selected]:bg-[#B23838]/15 dark:data-[selected]:text-[#F28B8B]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="flex h-4 w-4 shrink-0 items-center justify-center text-[#B23838] dark:text-[#F28B8B]">
        <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
