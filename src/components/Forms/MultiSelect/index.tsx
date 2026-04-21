"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

import { LuCheck, LuX, LuChevronsUpDown } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { InputProps } from "./types";
import { FieldValues } from "react-hook-form";
import { Label } from "@/components/ui/label";

const MultiSelect = React.forwardRef<HTMLDivElement, InputProps<FieldValues>>(
  (
    {
      options,
      selected = [],
      placeholder,
      onChange,
      name,
      id,
      label,
      className,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);

    const handleUnselect = (item: string) => {
      onChange?.(selected!.filter((itemSelected) => itemSelected !== item));
    };

    return (
      <Popover open={open} onOpenChange={setOpen} {...props}>
        {label && <Label htmlFor={name}>{label}</Label>}
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={`w-full bg-white justify-between relative ${
              selected.length > 1 ? "h-full" : "h-10"
            }`}
            onClick={() => setOpen(!open)}
          >
            <div className="flex gap-1 flex-wrap">
              {!selected.length && (
                <div className="text-muted-foreground">{placeholder}</div>
              )}
              {selected.map((item) => (
                <Badge
                  variant="default"
                  key={item}
                  className="mr-1 mb-1"
                  onClick={() => handleUnselect(item)}
                >
                  {options.find((option) => option.value === item)?.label}
                  <span
                    className="ml-1 ring-offset-background rounded-full outline-none"
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handleUnselect(item);
                      }
                    }}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                    }}
                    onClick={() => handleUnselect(item)}
                  >
                    <LuX className="h-3 w-3 text-white hover:text-foreground" />
                  </span>
                </Badge>
              ))}
            </div>
            <LuChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 relative">
          <Command className={className}>
            <CommandInput id={name} name={name} placeholder="Busca..." />
            <CommandEmpty>Nenhum item encontrado.</CommandEmpty>
            <CommandGroup className="max-h-64 overflow-auto">
              {options.map((option) => (
                <CommandItem
                  ref={ref}
                  id={name}
                  key={option.value}
                  value={option.value}
                  onSelect={() => {
                    onChange?.(
                      selected.includes(option.value)
                        ? selected.filter((item) => item !== option.value)
                        : [...selected, option.value]
                    );
                    setOpen(false);
                  }}
                >
                  <LuCheck
                    className={cn(
                      "mr-2 h-4 w-4",
                      selected.includes(option.value)
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    );
  }
);

MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
