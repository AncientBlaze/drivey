// store/VehicleRegistrationStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AxiosInstance } from "../../utils/AxiosInstance";

const useVehicleRegistrationStore = create(
  persist(
    (set, get) => ({
      // --------------------------
      // Vehicle State
      // --------------------------
      vehicleId: null,
      vehicleForm: {},

      updateVehicleField: (key, value) =>
        set((state) => {
          const updatedForm = { ...state.vehicleForm, [key]: value };
          return {
            vehicleForm: updatedForm,
            registrationData: { ...state.registrationData, vehicle: updatedForm },
          };
        }),

      clearVehicleForm: () =>
        set((state) => ({
          vehicleForm: {},
          registrationData: { ...state.registrationData, vehicle: null },
        })),

      setVehicleId: (id) => set({ vehicleId: id }),
      clearVehicleId: () => set({ vehicleId: null }),

      submitVehicle: async () => {
        const { vehicleForm } = get();
        const formData = new FormData();

        try {
            if (!vehicleForm || Object.keys(vehicleForm).length === 0) {
                throw new Error('Vehicle form data is missing');
            }

            // Handle file and non-file fields differently
            Object.entries(vehicleForm).forEach(([key, value]) => {
                if (value instanceof File) {
                    formData.append(key, value);
                } else if (value instanceof Date) {
                    formData.append(key, value.toISOString());
                } else if (value !== null && value !== undefined) {
                    formData.append(key, value);
                }
            });

            const res = await AxiosInstance.post("/vehicle/registerVehicle", formData);
            
            if (!res.data?.id) {
                throw new Error('Invalid response: Missing vehicle ID');
            }

            set({ vehicleId: res.data.id });
            return res.data;
        } catch (error) {
            console.error("Vehicle submission error:", error);
            throw {
                message: error.message || 'Failed to submit vehicle registration',
                details: error.data || {}
            };
        }
      },

      // --------------------------
      // Personal Info State
      // --------------------------
      personalData: null,
      userId: null,
      updatePersonalData: (data) =>
        set((state) => ({
          personalData: data,
          registrationData: { ...state.registrationData, personal: data },
        })),
        
      setUserId: (id) => set({ userId: id }),
      // --------------------------
      // Registration State
      // --------------------------
      registrationData: {
        vehicle: null,
        personal: null,
        payment: null,
      },

      updateRegistrationData: (step, data) =>
        set((state) => ({
          registrationData: { ...state.registrationData, [step]: data },
        })),

      clearRegistration: () =>
        set({
          vehicleId: null,
          vehicleForm: {},
          personalData: null,
          registrationData: { vehicle: null, personal: null, payment: null },
        }),

      // --------------------------
      // Debug Helper
      // --------------------------
      logAllData: () => {
        const { vehicleId, vehicleForm, personalData, registrationData } = get();
        console.log("Vehicle ID:", vehicleId);
        console.log("Vehicle Form:", vehicleForm);
        console.log("Personal Data:", personalData);
        console.log("Registration Data:", registrationData);
      },
    }),
    {
      name: "vehicle-registration-store",
      getStorage: () => localStorage,
    }
  )
);

export default useVehicleRegistrationStore;
