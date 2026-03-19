<template> 
    <!--<article class="w-[200px]">
        <h1>{{product?.name }}</h1>
        <p> R$ {{product?.price }}</p>
        <button @click="addItem(product)">Adicionar</button>
    </article>
    -->

    <Card :style="{width: '100%', minWidth: '200px', maxWidth: '220px'}">
        <template #header>
            <img :src="'https://picsum.photos/200'" class="w-full object-cover">
        </template>

        <template #title>
            <h1>{{product?.name }}</h1>
        </template>

        <template #content>
            <p> R$ {{product?.price }}</p>
        </template>

        <template #footer>
            <div class="flex flex-row-reverse">
                <Button @click="addItem(product)">Adicionar</Button>

            </div>
        </template>
    </Card>
</template>


<script lang="ts">
import { Product } from '@/model/product.model';
import { Card } from 'primevue';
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