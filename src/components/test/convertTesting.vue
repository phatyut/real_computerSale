<template>
    <div>testing {{ number }} --converting {{ testingconvert }}</div>
</template>
<script>
import {ref} from "vue"
export default{
    setup(){
        const number = ref(100.53);
        const testingconvert = Math.round(number.value);
        console.log(testingconvert)
        return {
            number,
            testingconvert

        }
    }
}
</script>