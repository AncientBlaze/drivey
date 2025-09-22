import { create } from 'zustand'

export const useVehicleStore = create((set)=>({
    VehicleId : null,
    setVehicleId : (id) => set({VehicleId : id}),
    addVehicle : async () => 
}));