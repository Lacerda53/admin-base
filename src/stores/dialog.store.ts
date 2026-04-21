import { create } from "zustand";

type DialogStore = {
  addressDialog: boolean;
  setAddressDialog: (value: boolean) => void;
  bagDialog: boolean;
  setBagDialog: (value: boolean) => void;
};

export const useDialogStore = create<DialogStore>((set) => ({
  addressDialog: false,
  setAddressDialog: (addressDialog) => {
    set(() => ({ addressDialog }));
  },
  bagDialog: false,
  setBagDialog: (bagDialog) => {
    set(() => ({ bagDialog }));
  },
}));
