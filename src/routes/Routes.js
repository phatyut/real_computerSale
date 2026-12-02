import {createRouter,createWebHistory}  from "vue-router";
import Homepage from "../components/home/Home.vue";
import Shop from "../components/shop/Shop.vue";
import Cart from "../components/shop/Cart/Cart.vue";
import Deals from "../components/deals/Deals.vue";
import Support from "../components/support/Support.vue";
import Contact from "../components/contact/Contact.vue";
import About from "../components/about/About.vue";
import signup from "../components/register/signup.vue";
import Login from "../components/register/login.vue";
import Location from "../components/location/Location.vue";

import ManageAccoun from "../components/head/account/ManageAccoun.vue";

// testing
import Testpage from "../components/test/Testpage.vue";
import registerTobuy from "../components/register/registerTobuy.vue";
import convertTesting from "../components/test/convertTesting.vue";

const routes =[
    {path:"/",redirect:"/shop"},
    {path:"/home",component:Homepage},
    {path:"/shop",component:Shop},
    {path:"/cart",component:Cart},
    {path:"/deals",component:Deals},
    {path:"/support",component:Support},
    {path:"/contact",component:Contact},
    {path:"/about",component:About},

    {path:"/signup",component:signup},
    {path:"/login",component:Login},
    {path:"/account",component:ManageAccoun},
    {path:"/location",component:Location},


    {path:"/info",component:registerTobuy},


// testing

    {path:"/test",component:Testpage},
    {path:"/convertTesting",component:convertTesting},
]

const router = createRouter({
    history:createWebHistory(),
    routes
})



export default router