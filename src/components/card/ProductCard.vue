<template> 
    <article>
        <h1>{{product?.name }}</h1>
        <p> R$ {{product?.price }}</p>
        <button @click="addItem(product)">Adicionar</button>
    </article>
</template>


<script lang="ts">
import { Product } from '@/model/product.model';
import { defineComponent, type PropType } from 'vue';

export default defineComponent({
    props: {
        product: {
            type: Object as PropType<Product>,
                required: true
        },
    },
    emits: ['onClick'],
    methods: {
        addItem(product: Product) {
            this.$emit("onClick", product);
        }
    }
})
</script>