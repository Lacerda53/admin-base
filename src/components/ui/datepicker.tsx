"use client";

import * as React from "react";
import { addDays, format } from "date-fns";
import { DateRange } from "react-day-picker";
import { useRouter, useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarBlank } from "@phosphor-icons/react";
import { ptBR } from "date-fns/locale";

export function DatePickerWithRange({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const from = searchParams.get("from");
  const to = searchParams.get("to");

  const getFirstDayOfMonth = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  };

  const getLastDayOfMonth = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() + 1, 0);
  };

  const [date, setDate] = React.useState<DateRange | undefined>({
    from: from ? new Date(from) : getFirstDayOfMonth(),
    to: to ? new Date(to) : getLastDayOfMonth(),
  });

  React.useEffect(() => {
    if (!from && !to) {
      const params = new URLSearchParams();
      params.set("from", getFirstDayOfMonth().toISOString());
      params.set("to", getLastDayOfMonth().toISOString());
      router.push(`?${params.toString()}`);
    }
  }, [from, router, to]);

  const onSelect = (range: DateRange | undefined) => {
    setDate(range);

    const params = new URLSearchParams();
    if (range?.from) {
      params.set("from", range.from.toISOString());
      if (range.to) {
        params.set("to", range.to.toISOString());
      }
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarBlank className="mr-2" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "dd 'de' MMM 'de' y", { locale: ptBR })} -{" "}
                  {format(date.to, "dd 'de' MMM 'de' y", { locale: ptBR })}
                </>
              ) : (
                format(date.from, "dd 'de' MMM 'de' y", { locale: ptBR })
              )
            ) : (
              <span>Selecione uma data</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            locale={ptBR}
            defaultMonth={date?.from}
            selected={date}
            onSelect={onSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
