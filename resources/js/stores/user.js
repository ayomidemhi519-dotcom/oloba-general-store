import { defineStore } from "pinia";
import { ref } from "vue";
import  api  from "../services/api.js";

export const useUserStore = defineStore("user", () => {
    const user = ref(null);

    const setUser = (userData) => {
        user.value = userData;
    };

    const clearUser = () => {
        user.value = null;
    };

    const getUser = () => {
        api.get('/auth_user')
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.error('Error fetching user:', error);
                clearUser();
            });
    };

    return {
        user,
        setUser,
        clearUser,
        getUser,
    };
});