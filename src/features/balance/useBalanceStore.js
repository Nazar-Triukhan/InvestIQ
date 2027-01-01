import { create } from "zustand";
import {  getUserBalance, updateUserBalance} from "../../api/api";

export const useBalance = create(set => ({
    initialBalance: 0, 
    isLoading: false,
    error: null, 
    

    fetchBalance: async (uid) => {
        set({isLoading: true, error: null})
        try {
        const sum = await getUserBalance(uid)
        set({initialBalance: sum})
        } catch (error) {
            set({error: error.message})
            console.log(error)
        } finally {
            set({isLoading: false})
        }

    }, 

    updateBalance: async (uid, balance) => {
        set({isLoading: true, error: null})
        try {
             await updateUserBalance(uid, balance)
        set({
            initialBalance: balance
        })
        } catch (error) {
            set({error: error.message})
            console.log(error)
        } finally {
            set({isLoading: false})
        }
       
    }
}))

