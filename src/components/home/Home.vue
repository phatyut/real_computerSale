<template>
    <div class="relative w-full h-auto pt-5 flex flex-col gap-6">
        <fastContact/>
        <Sly></Sly>
        <ShopByCategories></ShopByCategories>
        <!-- <Dealsview/> -->
        <TopSale/>
        <Review></Review>
        <teamsSupport></teamsSupport>
        <Footer/>
    </div>
</template>
<script>
import teamsSupport from './teamsSupport/TeamsSupport.vue';
// import Location from '../location/Location.vue';
import fastContact from './fastContact.vue';
import Review from './review/Review.vue';
import Sly from './Sly.vue';
import ShopByCategories from './shopByCategory/ShopByCategory.vue';
import Footer from '../footer/Footer.vue';
import Dealsview from './dealsview/Dealsview.vue';
import TopSale from './topSale/TopSale.vue';

export default{
    components:{Review, Sly, ShopByCategories,Footer,Dealsview ,TopSale,fastContact,teamsSupport}
}
</script>