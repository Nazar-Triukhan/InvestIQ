import { create } from "zustand";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword , signOut, onAuthStateChanged} from "firebase/auth";
import { auth } from "../../firebase/firebase";

export const useAuthStore = create((set) => ({
    uid: null, 
    email: '', 
    isLoading: false,
    error: null, 
    isInitializing: true,

    register: async (email, password) => {
        set({ isLoading: true, error: null })
        try{
            const data = await createUserWithEmailAndPassword(auth, email, password)
            console.log(data)
            set({
                uid: data.user.uid,
                email: data.user.email
            })
        } catch (error) {
            set({error: error.message})
            console.log(error.message)
        }
        set({isLoading: false})
    }, 

    login: async (email, password) => {
            set({ isLoading: true, error: null })
        try {
            const data = await signInWithEmailAndPassword(auth, email, password)
            console.log(data)
            set({
                uid: data.user.uid,
                email: data.user.email
            })
        } catch (error) {
            set({error: error.message})
            console.log(error.message)
        }
         set({isLoading: false})
    }, 

    logout: async () => {
        set({ isLoading: true, error: null })

        try {
            await signOut(auth)
            set({
                uid: null, 
                email: '', 
            })
        } catch (error) {
             set({error: error.message})
            console.log(error.message)
        }
          set({isLoading: false})
    }, 
    initAuth: () => {
        return onAuthStateChanged(auth, (user) => {
            if(user !== null) {
                set({
                    uid: user.uid, 
                    email: user.email
                })
            } else {
                set({
                    uid: null, 
                    email: ''
                })
            }
            set({ isInitializing: false })
        })
    }
}))