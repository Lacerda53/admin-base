"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

type DataTableRowActionsProps = {
  onClickView?: () => void;
  onClickEdit?: () => void;
  onClickDelete?: () => void;
};

export function DataTableRowActions({
  onClickView,
  onClickEdit,
  onClickDelete,
}: DataTableRowActionsProps) {
  if (!onClickView && !onClickEdit && !onClickDelete) return null;

  return (
    <div className="flex w-full justify-end items-center pr-5">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
          >
            <HiOutlineDotsHorizontal className="h-4 w-4" />
            <span className="sr-only">Abrir menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          {onClickView && (
            <>
              <DropdownMenuItem onClick={onClickView}>Ver</DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          {onClickEdit && (
            <DropdownMenuItem onClick={onClickEdit}>Editar</DropdownMenuItem>
          )}
          {onClickDelete && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onClickDelete}>
                Deletar
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
