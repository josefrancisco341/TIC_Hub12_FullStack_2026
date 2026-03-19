<script lang="ts">
import { Product } from './model/product.model';  
import { Category } from './model/category.model';
import ProductCard from './components/card/ProductCard.vue';
import { Cart } from './model/cart.model';
export default {
  data() {
    return {
      cart: new Cart(),
      products: [
        new Product(1, "Playstation 5", 2999.99, "addressIMG", new Category(1, `Electronics`), 0.5),
        new Product(2, "Xbox Series X", 4999.99, "addressIMG", new Category(1, `Electronics`), 0.5)
      ]
    }
  },

  methods: {
    addItem(product: Product) {
      this.cart.addItem(product, 1);
    },
    removerItem(product: Product){
      this.cart.removerItem(product);
    },
    excludeItem(product: Product) {
      this.cart.excludeItem(product);
    }
  },
  components: {
    ProductCard
  },
}
</script>

<template>
  <main>
    <section class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 w-full">
      <div v-for="product in products" :key="product.id">
      <ProductCard :product="product" @onClick="addItem"/>
    </div>
    </section>
  </main>
  
  <div v-if="cart.listProduct.length > 0">
    <h1>Carrinho</h1>
    <ul>
      <li v-for="item in cart.listProduct" :key="item.product.id">
        {{ item.product.name }} x {{ item.quantity }}
        <Button @click="removerItem(item.product)">Remover Produto</Button>
        <Button @click="excludeItem(item.product)">Remover Todos</Button>
        - Subttotal: R$ {{ (item.product.price * item.quantity).toFixed(2) }}
      </li>
    </ul>
    <p>Total de Itens: <strong>{{ cart.getTotalItens() }}</strong></p>
    <p>Preço Final: R$ <strong>{{ cart.getFinalPrice().toFixed(2) }}</strong></p>
  </div>
  <Button :label="'Primevue'"/>
</template>


