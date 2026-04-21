"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FunctionComponent, useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { CardSummaryProps } from "./types";
import { cn } from "@/lib/utils";

export const CardSummary: FunctionComponent<CardSummaryProps> = ({
  title,
  footer,
  value,
}) => {
  const [show, setShow] = useState(false);

  return (
    <Card className="relative">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div
          className="cursor-pointer"
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? <LuEye /> : <LuEyeOff />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-full">
          <div className={cn("text-2xl font-bold", !show && "blur-md")}>
            {value}
          </div>
          {/* <div className="absolute bottom-4 right-4">
            <p className="text-xs text-muted-foreground capitalize">{footer}</p>
          </div> */}
        </div>
      </CardContent>
    </Card>
  );
};
