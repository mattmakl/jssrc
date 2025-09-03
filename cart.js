if(window.location.pathname==="/cart/php"){
    const res = await fetch("/api/storefront/cart", {
      credentials: "include"
    });
    const carts = await res.json();
    if (!carts.length) return;
    const cartId = carts[0].id;
        console.log('cart ', cartId}
