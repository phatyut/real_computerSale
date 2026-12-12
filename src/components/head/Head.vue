<template>
<div class="px-2 fixed top-0 flex flex-col z-20 bg-white w-full ">

    <!-- <div class="z-50">{{ scrollY }}</div> -->

    <div class=" flex  items-center justify-between  z-20">
        <div>
            <img src="../../../public/img/microcomputer.png" alt="microcomputer" class="h-15">
        </div>

        <Menu></Menu>

        <div class="flex gap-10">
            <!-- <font-awesome-icon icon="fa-solid fa-house" /> -->

            <div class="flex items-center gap-1 *:hover:underline *:cursor-pointer  bg-white p-1 text-[13px] whitespace-nowrap dark:bg-gray-900">
                <router-link to="/signup">
                    <button class="rounded-full px-4 py-1.5 font-semibold text-green-700 hover:bg-green-50 transition dark:text-green-500 dark:hover:bg-gray-800">
                        Sign Up
                    </button>
                </router-link>
                <router-link to="/login">
                    <button class="rounded-full bg-green-600 px-4 py-1.5 font-bold text-white hover:bg-green-700 transition dark:bg-green-500 dark:text-gray-900">
                        Sign In
                    </button>
                </router-link>
            </div>

            <div class="flex justify-between gap-2 items-center ">
                <div class="hover:bg-green-100 relative p-1 rounded-full text-center w-9 h-9 flex justify-center items-center">
                    <div class="absolute top-0 right-0.5">
                        <status />
                    </div>
                    <font-awesome-icon icon="fa-solid fa-bell" class="text-green-700 text-[18px]" />

                </div>
                <button @click="">
                    <div class="hover:bg-green-100 p-1 rounded-full relative text-center w-9 h-9 flex justify-center items-center">
                        <div class="absolute -top-2.5 right-0">
                            <span class="font-bold text-[13px] text-red-500">{{ 1 }}</span>
                        </div>
                        <font-awesome-icon icon="fa-solid fa-cart-shopping" class="text-green-700 text-[17px]" />
                    </div>
                </button>
                <button @click="toAccount">
                    <div class="hover:bg-green-100 p-1 rounded-full text-center w-9 h-9">

                        <font-awesome-icon icon="fa-solid fa-user" class="text-green-700 text-[18px]" />
                    </div>
                </button>
            </div>
        </div>

    </div>
    <div class="fixed top-13 right-2.5  w-80 h-auto bg-sky-100 shadow-2xl  rounded-md" v-if="account.viewaccount">
        <Account></Account>
    </div>
    <div class="absolute top-0 right-10 w-75 h-full bg-white shadow-2xl z-30 rounded-l-2xl" v-if="StoreCard.showCard">
        <StoreCards></StoreCards>
    </div>
</div>
</template>

<script>
import {
    account,
    StoreCard
} from '../../sharing/Sharing.js';
import Account from './account/Account.vue';
import StoreCards from './StoreCards/StoreCards.vue';

// style
import status from '../animationStyle/status.vue';
// import {useScrollEffects} from "../about/handleAboutpage/scrollY.js"

export default {
    components: {
        Account,
        StoreCards,
        status
    },
    setup() {
        const toAccount = () => {
            account.viewaccount = !account.viewaccount
        }

        //  const { scrollY } = useScrollEffects()
        return {
            account,
            StoreCard,
            // function call
            toAccount,

            // scrollY
        }
    }
}
</script>
